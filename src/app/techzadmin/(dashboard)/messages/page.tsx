import Link from "next/link";
import type { Message } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { Card, PageHeader } from "../../_components/ui";
import { DeleteButton } from "../../_components/DeleteButton";
import { deleteMessage, setMessageRead } from "../../actions";

export const dynamic = "force-dynamic";

const PER_PAGE = 30;

const received = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Dubai",
});

async function load(page: number) {
  try {
    const [rows, total] = await Promise.all([
      prisma.message.findMany({
        orderBy: [{ createdAt: "desc" }, { id: "desc" }],
        skip: (page - 1) * PER_PAGE,
        take: PER_PAGE,
      }),
      prisma.message.count(),
    ]);
    return { rows, total };
  } catch (err) {
    console.error("[messages] Couldn't load:", err);
    return null;
  }
}

export default async function Messages({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  await requireSignIn();
  const asked = Number((await searchParams).page);
  const page = Number.isInteger(asked) && asked > 0 && asked < 1e6 ? asked : 1;
  const data = await load(page);
  const pages = data ? Math.ceil(data.total / PER_PAGE) : 0;

  return (
    <div>
      <PageHeader
        title="Messages"
        subtitle="Sent from the contact form on your site. Newest first, Dubai time."
      />
      {!data ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
          Couldn&apos;t load messages. If this is the first time, run{" "}
          <code>prisma/messages-migration.sql</code> in Supabase, then refresh
          this page.
        </div>
      ) : data.rows.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-muted">
          {data.total === 0 ? (
            "No messages yet."
          ) : (
            <Link href="/techzadmin/messages" className="text-accent">
              Back to the newest messages
            </Link>
          )}
        </div>
      ) : (
        <ul className="space-y-3">
          {data.rows.map((m) => (
            <li key={m.id}>
              <MessageCard m={m} />
            </li>
          ))}
        </ul>
      )}

      {pages > 1 && page <= pages && (
        <nav
          aria-label="Pages"
          className="mt-6 flex items-center justify-between text-sm"
        >
          {page > 1 ? (
            <Link href={`?page=${page - 1}`} className="btn btn-ghost text-sm">
              Newer
            </Link>
          ) : (
            <span />
          )}
          <span className="text-muted">
            Page {page} of {pages}
          </span>
          {page < pages ? (
            <Link href={`?page=${page + 1}`} className="btn btn-ghost text-sm">
              Older
            </Link>
          ) : (
            <span />
          )}
        </nav>
      )}
    </div>
  );
}

function MessageCard({ m }: { m: Message }) {
  const details = [m.company, m.budget && `Budget: ${m.budget}`].filter(
    Boolean,
  );
  const mailto = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent("Your message to TechAgents")}`;
  return (
    <Card className={m.read ? "" : "border-l-4 border-l-accent!"}>
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <div className="min-w-0 [overflow-wrap:anywhere]">
          <h2 className="font-semibold">
            {m.name}
            {!m.read && (
              <span className="ml-2 rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-white">
                New
              </span>
            )}
          </h2>
          <p className="text-sm text-muted">{m.email}</p>
        </div>
        <time
          dateTime={m.createdAt.toISOString()}
          className="text-xs text-muted"
        >
          {received.format(m.createdAt)}
        </time>
      </div>
      {details.length > 0 && (
        <p className="mt-2 text-sm text-muted [overflow-wrap:anywhere]">
          {details.join(" · ")}
        </p>
      )}
      <p
        className={`mt-3 whitespace-pre-wrap text-sm leading-relaxed [overflow-wrap:anywhere] ${m.message ? "" : "text-muted"}`}
      >
        {m.message || "No message written."}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-3">
        <a href={mailto} className="text-sm font-semibold text-accent">
          Reply by email
        </a>
        <form action={setMessageRead}>
          <input type="hidden" name="id" value={m.id} />
          <input type="hidden" name="read" value={String(!m.read)} />
          <button
            type="submit"
            className="text-sm font-medium text-muted hover:text-accent"
          >
            {m.read ? "Mark as unread" : "Mark as read"}
          </button>
        </form>
        <span className="ml-auto">
          <DeleteButton
            id={m.id}
            action={deleteMessage}
            name={`Message from ${m.name}`}
          />
        </span>
      </div>
    </Card>
  );
}

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { countUnread } from "@/lib/messages";
import { requireSignIn } from "@/lib/session";
import { PageHeader } from "../_components/ui";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  await requireSignIn();
  const [unread, projects, services, posts, drafts, testimonials, resources, expertise] =
    await Promise.all([
      countUnread(),
      prisma.project.count(),
      prisma.service.count(),
      prisma.post.count({ where: { published: true } }),
      prisma.post.count({ where: { published: false } }),
      prisma.testimonial.count(),
      prisma.resource.count(),
      prisma.expertiseGroup.count(),
    ]);

  const cards = [
    { label: "Projects", value: projects, href: "/techzadmin/projects" },
    { label: "Services", value: services, href: "/techzadmin/services" },
    {
      label: "Blog posts",
      value: posts,
      note: drafts ? `${drafts} ${drafts === 1 ? "draft" : "drafts"}` : "",
      href: "/techzadmin/blog",
    },
    {
      label: "Testimonials",
      value: testimonials,
      note: testimonials ? "" : "Hidden until you add one",
      href: "/techzadmin/testimonials",
    },
    {
      label: "Catalogs & brochures",
      value: resources,
      note: resources ? "" : "Hidden until you add one",
      href: "/techzadmin/resources",
    },
    { label: "Expertise lists", value: expertise, href: "/techzadmin/expertise" },
  ];

  const quick = [
    { label: "Write blog post", href: "/techzadmin/blog/new" },
    { label: "Add project", href: "/techzadmin/projects/new" },
    { label: "Add service", href: "/techzadmin/services/new" },
    { label: "Edit site settings", href: "/techzadmin/settings" },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Everything visitors see on your site, in one place."
      />

      {unread === null ? (
        <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          Contact messages can&apos;t be read right now. If they never have been,
          run <code>prisma/messages-migration.sql</code> in Supabase.
        </div>
      ) : (
        <Link
          href="/techzadmin/messages"
          className={`mb-4 flex items-center justify-between gap-4 rounded-xl border p-5 transition-colors ${
            unread
              ? "border-accent bg-accent text-white hover:bg-accent-dim"
              : "border-border bg-white hover:border-accent"
          }`}
        >
          <span className="font-semibold">
            {unread
              ? `${unread} new ${unread === 1 ? "message" : "messages"} from your contact form`
              : "No new messages"}
          </span>
          <span className="shrink-0 text-sm font-semibold underline underline-offset-4">
            {unread ? "Read" : "See all"}
          </span>
        </Link>
      )}

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              className="block h-full rounded-xl border border-border bg-white p-5 transition-colors hover:border-accent"
            >
              <span className="block text-3xl font-semibold text-accent">
                {c.value}
              </span>
              <span className="mt-1 block text-sm font-medium">{c.label}</span>
              {c.note && <span className="mt-0.5 block text-xs text-muted">{c.note}</span>}
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mb-3 mt-8 font-semibold">Quick links</h2>
      <div className="flex flex-wrap gap-2">
        {quick.map((q) => (
          <Link key={q.href} href={q.href} className="btn btn-ghost">
            {q.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

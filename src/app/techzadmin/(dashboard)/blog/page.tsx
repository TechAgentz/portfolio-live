import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/format";
import { requireSignIn } from "@/lib/session";
import { PageHeader, Thumb } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deletePost } from "../../actions";

export const dynamic = "force-dynamic";

export default async function BlogList() {
  await requireSignIn();
  const rows = await prisma.post.findMany({
    orderBy: [{ order: "asc" }, { date: "desc" }],
  });
  return (
    <div>
      <PageHeader
        title="Blog"
        subtitle="Drafts are hidden from visitors until you tick Published."
        action={
          <Link href="/techzadmin/blog/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <AdminList empty={rows.length === 0}>
        {rows.map((p) => (
          <AdminRow
            key={p.id}
            id={p.id}
            title={p.title}
            badge={p.published ? undefined : "Draft"}
            viewHref={p.published ? `/blog/${p.slug}` : undefined}
            meta={`${p.category} · ${formatDate(p.date.toISOString())}`}
            editHref={`/techzadmin/blog/${p.id}`}
            deleteAction={deletePost}
            thumb={<Thumb src={p.cover} wide />}
          />
        ))}
      </AdminList>
    </div>
  );
}

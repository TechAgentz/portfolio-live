import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, Thumb } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteProject } from "../../actions";

export const dynamic = "force-dynamic";

export default async function ProjectsList() {
  await requireSignIn();
  const rows = await prisma.project.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle="Your work on the homepage. The first four are shown large, the rest in a list below."
        action={
          <Link href="/techzadmin/projects/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <AdminList
        empty={rows.length === 0}
        emptyNote="Until then, your site shows the projects it was built with."
      >
        {rows.map((p) => (
          <AdminRow
            key={p.id}
            id={p.id}
            title={p.title}
            meta={`${p.category} · ${p.year}`}
            editHref={`/techzadmin/projects/${p.id}`}
            deleteAction={deleteProject}
            thumb={<Thumb src={p.cover} wide />}
          />
        ))}
      </AdminList>
    </div>
  );
}

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteExpertise } from "../../actions";

export const dynamic = "force-dynamic";

export default async function ExpertiseList() {
  await requireSignIn();
  const rows = await prisma.expertiseGroup.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Expertise"
        subtitle="The skill lists under the services on your homepage."
        action={
          <Link href="/techzadmin/expertise/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <AdminList empty={rows.length === 0}>
        {rows.map((g) => {
          const skills = Array.isArray(g.skills) ? (g.skills as unknown[]) : [];
          return (
            <AdminRow
              key={g.id}
              id={g.id}
              title={g.title}
              meta={`${skills.length} ${skills.length === 1 ? "skill" : "skills"}`}
              editHref={`/techzadmin/expertise/${g.id}`}
              deleteAction={deleteExpertise}
            />
          );
        })}
      </AdminList>
    </div>
  );
}

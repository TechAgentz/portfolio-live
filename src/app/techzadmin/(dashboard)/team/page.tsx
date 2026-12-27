import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, NotShownNote, Thumb } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteMember } from "../../actions";

export const dynamic = "force-dynamic";

export default async function TeamList() {
  await requireSignIn();
  const rows = await prisma.member.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Team"
        subtitle="Names, roles and photos of your team."
        action={
          <Link href="/techzadmin/team/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <NotShownNote />
      <AdminList empty={rows.length === 0}>
        {rows.map((m) => (
          <AdminRow
            key={m.id}
            id={m.id}
            title={m.name}
            meta={m.role}
            editHref={`/techzadmin/team/${m.id}`}
            deleteAction={deleteMember}
            thumb={<Thumb src={m.photo} />}
          />
        ))}
      </AdminList>
    </div>
  );
}

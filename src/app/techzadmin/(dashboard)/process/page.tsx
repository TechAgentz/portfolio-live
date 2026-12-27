import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, NotShownNote } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteProcess } from "../../actions";

export const dynamic = "force-dynamic";

export default async function ProcessList() {
  await requireSignIn();
  const rows = await prisma.processStep.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Process"
        subtitle="The steps you follow with a client."
        action={
          <Link href="/techzadmin/process/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <NotShownNote />
      <AdminList empty={rows.length === 0}>
        {rows.map((s) => (
          <AdminRow
            key={s.id}
            id={s.id}
            title={`${s.step} · ${s.title}`}
            meta={s.body}
            editHref={`/techzadmin/process/${s.id}`}
            deleteAction={deleteProcess}
          />
        ))}
      </AdminList>
    </div>
  );
}

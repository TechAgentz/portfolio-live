import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, NotShownNote } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteValue } from "../../actions";

export const dynamic = "force-dynamic";

export default async function ValuesList() {
  await requireSignIn();
  const rows = await prisma.value.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Values"
        subtitle="What your company stands for."
        action={
          <Link href="/techzadmin/values/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <NotShownNote />
      <AdminList empty={rows.length === 0}>
        {rows.map((v) => (
          <AdminRow
            key={v.id}
            id={v.id}
            title={v.title}
            meta={v.body}
            editHref={`/techzadmin/values/${v.id}`}
            deleteAction={deleteValue}
          />
        ))}
      </AdminList>
    </div>
  );
}

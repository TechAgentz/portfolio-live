import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteService } from "../../actions";

export const dynamic = "force-dynamic";

export default async function ServicesList() {
  await requireSignIn();
  const rows = await prisma.service.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Services"
        subtitle="The cards on the Services page, also listed on the homepage and in the footer."
        action={
          <Link href="/techzadmin/services/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <AdminList
        empty={rows.length === 0}
        emptyNote="Until then, your site shows the services it was built with."
      >
        {rows.map((s) => (
          <AdminRow
            key={s.id}
            id={s.id}
            title={s.title}
            meta={s.summary}
            editHref={`/techzadmin/services/${s.id}`}
            viewHref={`/services#${s.slug}`}
            deleteAction={deleteService}
            thumb={
              s.cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={s.cover} alt="" className="h-11 w-11 shrink-0 rounded-lg object-cover" />
              ) : undefined
            }
          />
        ))}
      </AdminList>
    </div>
  );
}

import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, Thumb } from "../../_components/ui";
import { AdminList, AdminRow } from "../../_components/AdminRow";
import { deleteTestimonial } from "../../actions";

export const dynamic = "force-dynamic";

export default async function TestimonialsList() {
  await requireSignIn();
  const rows = await prisma.testimonial.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Testimonials"
        subtitle="Client quotes on the homepage. The section is hidden while this is empty."
        action={
          <Link href="/techzadmin/testimonials/new" className="btn btn-accent">
            Add new
          </Link>
        }
      />
      <AdminList empty={rows.length === 0}>
        {rows.map((t) => (
          <AdminRow
            key={t.id}
            id={t.id}
            title={[t.name, t.company].filter(Boolean).join(", ")}
            meta={t.quote}
            editHref={`/techzadmin/testimonials/${t.id}`}
            deleteAction={deleteTestimonial}
            thumb={<Thumb src={t.avatar} />}
          />
        ))}
      </AdminList>
    </div>
  );
}

import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { TestimonialForm } from "../../../_components/forms";
import { saveTestimonial } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewTestimonial() {
  await requireSignIn();
  const last = await prisma.testimonial.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/testimonials" label="Back to testimonials" />
      <PageHeader title="Add testimonial" />
      <TestimonialForm nextOrder={(last._max.order ?? -1) + 1} action={saveTestimonial} />
    </div>
  );
}

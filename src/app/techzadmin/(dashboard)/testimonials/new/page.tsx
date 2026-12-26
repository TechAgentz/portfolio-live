import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { TestimonialForm } from "../../../_components/forms";
import { saveTestimonial } from "../../../actions";

export default async function NewTestimonial() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/testimonials" label="Back to testimonials" />
      <PageHeader title="Add testimonial" />
      <TestimonialForm action={saveTestimonial} />
    </div>
  );
}

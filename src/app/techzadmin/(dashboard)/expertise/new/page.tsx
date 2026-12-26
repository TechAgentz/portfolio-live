import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ExpertiseForm } from "../../../_components/forms";
import { saveExpertise } from "../../../actions";

export default async function NewExpertise() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/expertise" label="Back to expertise" />
      <PageHeader title="Add expertise group" />
      <ExpertiseForm action={saveExpertise} />
    </div>
  );
}

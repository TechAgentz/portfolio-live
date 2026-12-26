import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ProcessForm } from "../../../_components/forms";
import { saveProcess } from "../../../actions";

export default async function NewProcess() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/process" label="Back to process" />
      <PageHeader title="Add process step" />
      <ProcessForm action={saveProcess} />
    </div>
  );
}

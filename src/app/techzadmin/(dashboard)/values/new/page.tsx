import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ValueForm } from "../../../_components/forms";
import { saveValue } from "../../../actions";

export default async function NewValue() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/values" label="Back to values" />
      <PageHeader title="Add value" />
      <ValueForm action={saveValue} />
    </div>
  );
}

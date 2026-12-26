import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { MemberForm } from "../../../_components/forms";
import { saveMember } from "../../../actions";

export default async function NewMember() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/team" label="Back to team" />
      <PageHeader title="Add team member" />
      <MemberForm action={saveMember} />
    </div>
  );
}

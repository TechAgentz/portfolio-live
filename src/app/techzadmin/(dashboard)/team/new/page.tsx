import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink, NotShownNote } from "../../../_components/ui";
import { MemberForm } from "../../../_components/forms";
import { saveMember } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewMember() {
  await requireSignIn();
  const last = await prisma.member.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/team" label="Back to team" />
      <PageHeader title="Add team member" />
      <NotShownNote />
      <MemberForm nextOrder={(last._max.order ?? -1) + 1} action={saveMember} />
    </div>
  );
}

import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink, NotShownNote } from "../../../_components/ui";
import { MemberForm } from "../../../_components/forms";
import { saveMember } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function EditMember({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSignIn();
  const { id } = await params;
  const record = await prisma.member.findUnique({ where: { id } });
  if (!record) notFound();
  return (
    <div>
      <BackLink href="/techzadmin/team" label="Back to team" />
      <PageHeader title="Edit team member" />
      <NotShownNote />
      <MemberForm record={record} action={saveMember} />
    </div>
  );
}

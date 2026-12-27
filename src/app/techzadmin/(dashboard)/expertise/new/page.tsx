import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ExpertiseForm } from "../../../_components/forms";
import { saveExpertise } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewExpertise() {
  await requireSignIn();
  const last = await prisma.expertiseGroup.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/expertise" label="Back to expertise" />
      <PageHeader title="Add expertise group" />
      <ExpertiseForm nextOrder={(last._max.order ?? -1) + 1} action={saveExpertise} />
    </div>
  );
}

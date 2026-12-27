import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink, NotShownNote } from "../../../_components/ui";
import { ProcessForm } from "../../../_components/forms";
import { saveProcess } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewProcess() {
  await requireSignIn();
  const last = await prisma.processStep.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/process" label="Back to process" />
      <PageHeader title="Add process step" />
      <NotShownNote />
      <ProcessForm nextOrder={(last._max.order ?? -1) + 1} action={saveProcess} />
    </div>
  );
}

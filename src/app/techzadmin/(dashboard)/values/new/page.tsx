import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink, NotShownNote } from "../../../_components/ui";
import { ValueForm } from "../../../_components/forms";
import { saveValue } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewValue() {
  await requireSignIn();
  const last = await prisma.value.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/values" label="Back to values" />
      <PageHeader title="Add value" />
      <NotShownNote />
      <ValueForm nextOrder={(last._max.order ?? -1) + 1} action={saveValue} />
    </div>
  );
}

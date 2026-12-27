import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ResourceForm } from "../../../_components/forms";
import { saveResource } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewResource() {
  await requireSignIn();
  const last = await prisma.resource.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/resources" label="Back to resources" />
      <PageHeader title="Add resource" />
      <ResourceForm nextOrder={(last._max.order ?? -1) + 1} action={saveResource} />
    </div>
  );
}

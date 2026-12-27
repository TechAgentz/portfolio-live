import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink, NotShownNote } from "../../../_components/ui";
import { ValueForm } from "../../../_components/forms";
import { saveValue } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function EditValue({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSignIn();
  const { id } = await params;
  const record = await prisma.value.findUnique({ where: { id } });
  if (!record) notFound();
  return (
    <div>
      <BackLink href="/techzadmin/values" label="Back to values" />
      <PageHeader title="Edit value" />
      <NotShownNote />
      <ValueForm record={record} action={saveValue} />
    </div>
  );
}

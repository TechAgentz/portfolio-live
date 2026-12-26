import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getProjects } from "@/lib/queries";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ServiceForm } from "../../../_components/forms";
import { saveService } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function EditService({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireSignIn();
  const { id } = await params;
  const record = await prisma.service.findUnique({ where: { id } });
  if (!record) notFound();
  const projects = await getProjects();
  return (
    <div>
      <BackLink href="/techzadmin/services" label="Back to services" />
      <PageHeader title="Edit service" />
      <ServiceForm
        record={record}
        projects={projects.map(({ slug, title }) => ({ slug, title }))}
        action={saveService}
      />
    </div>
  );
}

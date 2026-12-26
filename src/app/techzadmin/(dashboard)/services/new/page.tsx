import { prisma } from "@/lib/prisma";
import { getProjects } from "@/lib/queries";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ServiceForm } from "../../../_components/forms";
import { saveService } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewService() {
  await requireSignIn();
  const projects = await getProjects();
  const last = await prisma.service.aggregate({ _max: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/services" label="Back to services" />
      <PageHeader title="Add service" />
      <ServiceForm
        projects={projects.map(({ slug, title }) => ({ slug, title }))}
        nextOrder={(last._max.order ?? -1) + 1}
        action={saveService}
      />
    </div>
  );
}

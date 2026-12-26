import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { ProjectForm } from "../../../_components/forms";
import { saveProject } from "../../../actions";

export default async function NewProject() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/projects" label="Back to projects" />
      <PageHeader title="Add project" />
      <ProjectForm action={saveProject} />
    </div>
  );
}

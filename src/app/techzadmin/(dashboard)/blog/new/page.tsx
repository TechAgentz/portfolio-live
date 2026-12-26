import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { PostForm } from "../../../_components/forms";
import { savePost } from "../../../actions";

export default async function NewPost() {
  await requireSignIn();
  return (
    <div>
      <BackLink href="/techzadmin/blog" label="Back to blog" />
      <PageHeader title="Write blog post" />
      <PostForm action={savePost} />
    </div>
  );
}

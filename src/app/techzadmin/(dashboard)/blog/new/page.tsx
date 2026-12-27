import { prisma } from "@/lib/prisma";
import { requireSignIn } from "@/lib/session";
import { PageHeader, BackLink } from "../../../_components/ui";
import { PostForm } from "../../../_components/forms";
import { savePost } from "../../../actions";

export const dynamic = "force-dynamic";

export default async function NewPost() {
  await requireSignIn();
  // Ties with the first post, so the newer date puts this one on top.
  const first = await prisma.post.aggregate({ _min: { order: true } });
  return (
    <div>
      <BackLink href="/techzadmin/blog" label="Back to blog" />
      <PageHeader title="Write blog post" />
      <PostForm nextOrder={Math.min(0, first._min.order ?? 0)} action={savePost} />
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ConnectButton from "@/components/ConnectButton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import PostTile from "@/components/PostTile";
import { formatDate } from "@/lib/format";
import { Icon } from "@/components/Icons";
import { getPost, getPosts, getSettings } from "@/lib/queries";

export const revalidate = 600;
export const dynamicParams = true;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      images: post.cover ? [post.cover] : undefined,
      publishedTime: post.date,
      authors: [post.author],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt },
  };
}

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts, settings] = await Promise.all([
    getPost(slug),
    getPosts(),
    getSettings(),
  ]);
  if (!post) notFound();

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const meta = [post.category, formatDate(post.date), post.readingTime]
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      <ScrollProgress />
      <Navbar settings={settings} />
      <main id="main" tabIndex={-1}>
        <article className="wrap pb-20 pt-8 md:pt-14">
          <div className="lg:grid lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-8 lg:col-start-3">
              <Link href="/blog" className="link gap-2">
                <Icon.arrow width={18} className="rotate-180" aria-hidden />
                Back to Blog
              </Link>
              <p className="mt-6 text-muted">{meta}</p>
              <h1 className="t-h2 mt-3 max-w-[24ch]">{post.title}</h1>
              {post.excerpt && (
                <p className="t-lead mt-5 text-muted">{post.excerpt}</p>
              )}
              {post.author && (
                <p className="mt-6">
                  <span className="font-semibold">{post.author}</span>{" "}
                  <span className="ml-1 text-muted">
                    {post.author === "TechAgents" ? "Team" : "TechAgents Team"}
                  </span>
                </p>
              )}
            </div>
          </div>

          {post.cover && (
            <div className="relative mt-10 aspect-[3/2] max-h-[70vh] w-full overflow-hidden rounded bg-paper md:aspect-[2/1]">
              <Image
                src={post.cover}
                alt=""
                fill
                sizes="(max-width: 1440px) 100vw, 1360px"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          )}

          <div className="mt-12 lg:grid lg:grid-cols-12 lg:gap-x-6">
            <div className="lg:col-span-8 lg:col-start-3">
              <div className="max-w-[68ch] space-y-[1.4em] text-lg leading-[1.75]">
                {post.content.map((block, i) => (
                  <Block key={i} text={block} />
                ))}
              </div>

              <div className="ink-field mt-16 rounded p-[clamp(2rem,4vw,3.5rem)]">
                <h2 className="t-title text-[1.75rem]">
                  Want us to build it with you?
                </h2>
                <p className="mt-2 max-w-md text-on-ink">
                  Our team is ready to turn your idea into a product people
                  love.
                </p>
                <ConnectButton className="button button-invert mt-6">
                  Let&apos;s Talk
                </ConnectButton>
              </div>
            </div>
          </div>
        </article>

        {related.length > 0 && (
          <section className="wrap pb-[clamp(4.5rem,3rem+6vw,9rem)]">
            <h2 className="t-h2">More from the blog</h2>
            <div className="section-body grid gap-x-6 gap-y-11 md:grid-cols-3">
              {related.map((p) => (
                <PostTile key={p.slug} post={p} as="h3" />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer settings={settings} />
    </>
  );
}

/** One line of a post: `## Heading`, `![description](image)` or a paragraph. */
function Block({ text }: { text: string }) {
  if (text.startsWith("## ")) {
    return <h2 className="t-title pt-4 text-[1.625rem]">{text.slice(3)}</h2>;
  }
  const image = text.match(/^!\[(.*)\]\((\S+)\)$/);
  if (image) {
    return (
      // A plain img, so a link to a picture on any site works from the admin.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={image[2]}
        alt={image[1]}
        className="h-auto w-full rounded"
      />
    );
  }
  return <p>{text}</p>;
}

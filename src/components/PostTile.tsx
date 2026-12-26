import Link from "next/link";
import type { Post } from "@/data/blog";
import { formatDate } from "@/lib/format";
import Plate from "./Plate";

/** A blog post in a grid. `lead` lays it out as a full-width opening row. */
export default function PostTile({
  post,
  lead = false,
  as: Heading = "h2",
}: {
  post: Post;
  lead?: boolean;
  as?: "h2" | "h3";
}) {
  return (
    <article
      className={`tile ${
        lead ? "grid gap-x-6 gap-y-4 lg:grid-cols-12 lg:items-center" : ""
      }`}
    >
      <Plate
        src={post.cover}
        alt=""
        zoom={false}
        eager={lead}
        sizes={
          lead
            ? "(max-width: 1023px) 100vw, 60vw"
            : "(max-width: 767px) 100vw, 50vw"
        }
        className={`tile-plate ${lead ? "lg:col-span-7" : ""}`}
      />
      <div className={lead ? "lg:col-span-5 lg:pl-6" : "mt-4"}>
        <Heading className="t-title">
          <Link href={`/blog/${post.slug}`} className="tile-hit">
            {post.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 max-w-[60ch] text-muted">
          {post.excerpt}
        </p>
        <p className="t-small mt-3 text-muted">
          {[post.category, formatDate(post.date), post.readingTime]
            .filter(Boolean)
            .join(" · ")}
        </p>
      </div>
    </article>
  );
}

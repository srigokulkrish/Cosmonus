import Link from "next/link";
import { Picture } from "@/components/ui/Picture";
import type { Post } from "@/content/blog";

/** What a card shows, without the body: the grid runs in the browser, and the posts are long. */
export type CardPost = Pick<Post, "slug" | "tag" | "title" | "summary" | "cover"> & { minutes: number };

export function PostCard({ post: p }: { post: CardPost }) {
  return (
    <Link href={`/company/blog/${p.slug}`} className="group flex flex-col gap-4">
      <Picture src={p.cover.image} alt="" ratio="3 / 2" mono sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      <h3 className="t-h3 link">{p.title}</h3>
      <p className="t-body text-dim">{p.summary}</p>
      <p className="t-small text-dim">{p.minutes} minute read</p>
    </Link>
  );
}

"use client";

import { useState } from "react";
import type { PostTag } from "@/content/blog";
import { PostCard, type CardPost } from "./PostCard";

/** The blog's posts, with a filter by tag. */
export function PostGrid({ posts }: { posts: CardPost[] }) {
  const tags = [...new Set(posts.map((p) => p.tag))];
  const [tag, setTag] = useState<PostTag | null>(null);
  const shown = tag ? posts.filter((p) => p.tag === tag) : posts;
  return (
    <section aria-label="Posts" className="shell sec">
      <div role="group" aria-label="Show posts about" className="mb-10 flex flex-wrap gap-2">
        {[null, ...tags].map((t) => (
          <button key={t ?? "all"} type="button" aria-pressed={tag === t} onClick={() => setTag(t)} className={`h-11 rounded-full border px-5 text-base transition-colors duration-200 ${tag === t ? "border-violet bg-violet text-white" : "border-edge hover:border-fg"}`}>{t ?? "All posts"}</button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} posts</p>
      <ul className="grid list-none gap-x-(--gut) gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-3">{shown.map((p) => <li key={p.slug}><PostCard post={p} /></li>)}</ul>
    </section>
  );
}

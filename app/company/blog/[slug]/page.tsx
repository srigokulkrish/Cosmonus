import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { Article } from "@/components/ui/Article";
import { Picture } from "@/components/ui/Picture";
import { JsonLd } from "@/components/site/JsonLd";
import { formatDate, getPost, posts, readingTime } from "@/content/blog";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post
    ? pageMetadata({
        // No " — Blog" here: the layout template already appends " — Cosmonus", and a title that
        // runs past ~60 characters is simply truncated in results.
        title: post.metaTitle ?? post.title,
        description: post.summary,
        path: `/company/blog/${post.slug}`,
        type: "article",
        image: "fromFile",
      })
    : {};
}

export default async function BlogPostPage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  // The three that follow it, going round, so every post is linked from others.
  const at = posts.indexOf(post);
  const more = [1, 2, 3].map((n) => posts[(at + n) % posts.length]);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Blog", path: "/company/blog" },
          { name: post.title, path: `/company/blog/${post.slug}` },
        ])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.summary,
            articleSection: post.tag,
            keywords: post.tag,
            datePublished: post.published,
            wordCount: post.body
              .flatMap((b) => b.paragraphs)
              .join(" ")
              .split(/\s+/).length,
            isAccessibleForFree: true,
            url: `${site.url}/company/blog/${post.slug}`,
            mainEntityOfPage: `${site.url}/company/blog/${post.slug}`,
            image: `${site.url}${post.cover.image}`,
            author: { "@id": `${site.url}/#organization` },
            publisher: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          }),
        }}
      />

      <header className="shell flex flex-col gap-6 pt-6 pb-12">
        <Link href="/company/blog" className="link t-small inline-flex min-h-11 items-center self-start text-dim">Blog</Link>
        <h1 className="t-h1 metal max-w-[13em] lg:!text-[clamp(48px,5.2vw,80px)]">{post.title}</h1>
        <p className="t-lead max-w-[44ch] text-dim">{post.summary}</p>
      </header>
      <Picture first src={post.cover.image} alt={post.cover.alt} mono className="h-[clamp(240px,56svh,600px)]" />
      <div className="shell grid12 gap-y-8 pt-[clamp(40px,6vw,96px)]">
        <dl className="t-small flex flex-wrap gap-x-10 gap-y-4 self-start lg:sticky lg:top-28 lg:col-span-4 lg:flex-col">
          <div><dt className="text-dim">Published</dt><dd><time dateTime={post.published}>{formatDate(post.published)}</time></dd></div>
          <div><dt className="text-dim">Reading time</dt><dd>{readingTime(post)} minutes</dd></div>
          <div><dt className="text-dim">Topic</dt><dd>{post.tag}</dd></div>
          <div><dt className="text-dim">Written by</dt><dd>The Cosmonus team</dd></div>
        </dl>
        <article className="lg:col-span-8">
          <Article sections={post.body} />
          {post.sources && (
            <section aria-labelledby="sources" className="mt-16 max-w-[42rem]">
              <h2 id="sources" className="t-h3 mb-4">Sources</h2>
              <ul className="list-none border-b border-line p-0">{post.sources.map((s) => <li key={s.href} className="border-t border-line py-3.5"><a href={s.href} target="_blank" rel="noopener noreferrer" className="link">{s.name}</a></li>)}</ul>
            </section>
          )}
        </article>
      </div>
      <section className="shell sec">
        <p className="t-lead mb-14 max-w-[44ch] border-t border-line pt-8 text-dim">We also build this for businesses. See <Link href="/solutions/intelligence" className="link text-fg">AI integration, automation and agents</Link>.</p>
        <h2 className="t-h2 mb-10">Read next</h2>
        <ul data-reveal="list" className="thirds list-none gap-y-12 p-0">{more.map((m) => <li key={m.slug}><PostCard post={{ ...m, minutes: readingTime(m) }} /></li>)}</ul>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { PostGrid } from "@/components/blog/PostGrid";
import { Closing, PageTitle } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { posts, readingTime } from "@/content/blog";
import { blog } from "@/content/company";
import { JsonLd } from "@/components/site/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  ...blog.meta,
  path: "/company/blog",
});

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Blog", path: "/company/blog" },
        ])}
      />
      {/* The index itself is a Blog, and its posts are the list — so a result for it can show the posts. */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/company/blog`,
          name: `${blog.meta.title} — ${site.name}`,
          description: blog.meta.description,
          url: `${site.url}/company/blog`,
          publisher: { "@id": `${site.url}/#organization` },
          inLanguage: "en",
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            headline: p.title,
            description: p.summary,
            articleSection: p.tag,
            datePublished: p.published,
            url: `${site.url}/company/blog/${p.slug}`,
            author: { "@id": `${site.url}/#organization` },
          })),
        }}
      />
      <PageTitle title={blog.masthead.title} lead={blog.masthead.lead} />
      <div className="shell">
        <Link href={`/company/blog/${featured.slug}`} className="group grid12 items-end gap-y-6">
          <Picture first src={featured.cover.image} alt="" ratio="16 / 10" mono sizes="(min-width: 1024px) 66vw, 100vw" className="lg:col-span-8" />
          <div className="flex flex-col gap-4 lg:col-span-4">
            <p className="t-body text-dim">{blog.featuredLabel}</p>
            <h2 className="t-side link decoration-1">{featured.title}</h2>
            <p className="t-body text-dim">{featured.summary}</p>
          </div>
        </Link>
      </div>
      <PostGrid posts={rest.map((p) => ({ slug: p.slug, tag: p.tag, title: p.title, summary: p.summary, cover: p.cover, minutes: readingTime(p) }))} />
      <Closing scene="ocean" title="Want to put this to work?" href="/solutions/intelligence" action="See our AI solutions" second={{ href: "/company/research", label: "Read our research" }} />
    </>
  );
}

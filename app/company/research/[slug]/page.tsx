import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/site/JsonLd";
import { Article } from "@/components/ui/Article";
import { Picture } from "@/components/ui/Picture";
import { areaHref, getNote, notes } from "@/content/research";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = getNote((await params).slug);
  return note
    ? pageMetadata({ title: note.title, description: note.summary, path: `/company/research/${note.slug}`, type: "article" })
    : {};
}

export default async function ResearchNotePage({ params }: Props) {
  const note = getNote((await params).slug);
  if (!note) notFound();

  const more = notes.filter((n) => n.slug !== note.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Research", path: "/company/research" },
          { name: note.title, path: `/company/research/${note.slug}` },
        ])}
      />
      {/* Article structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: note.title,
            description: note.summary,
            articleSection: note.area,
            url: `${site.url}/company/research/${note.slug}`,
            mainEntityOfPage: `${site.url}/company/research/${note.slug}`,
            image: `${site.url}/opengraph-image`,
            author: { "@id": `${site.url}/#organization` },
            publisher: { "@id": `${site.url}/#organization` },
            inLanguage: "en",
          }),
        }}
      />
      <header className="shell flex flex-col gap-6 pt-6 pb-12">
        <Link href="/company/research" className="link t-small inline-flex min-h-11 items-center self-start text-dim">Research</Link>
        <h1 className="t-h1 metal max-w-[14em] lg:!text-[clamp(48px,5.2vw,80px)]">{note.title}</h1>
        <p className="t-lead max-w-[46ch] text-dim">{note.summary}</p>
      </header>
      <Picture first src={note.cover.image} alt={note.cover.alt} mono className="h-[clamp(240px,56svh,600px)]" />
      <div className="shell grid12 gap-y-8 pt-[clamp(40px,6vw,96px)]">
        <dl className="t-small flex flex-wrap gap-x-10 gap-y-4 self-start lg:sticky lg:top-28 lg:col-span-3 lg:flex-col">
          <div><dt className="text-dim">Status</dt><dd>{note.status}</dd></div>
          <div><dt className="text-dim">Kind</dt><dd>{note.kind}</dd></div>
          <div><dt className="text-dim">Area</dt><dd><Link href={areaHref[note.area]} className="link">{note.area}</Link></dd></div>
        </dl>
        <article className="lg:col-span-8 lg:col-start-5"><Article sections={note.body} /></article>
      </div>
      <section className="shell sec">
        <h2 className="t-h2 mb-10">More research</h2>
        <ul className="list-none border-b border-line p-0">{more.map((m) => <li key={m.slug}><Link href={`/company/research/${m.slug}`} className="group grid gap-x-8 gap-y-1.5 border-t border-line py-6 md:grid-cols-2"><span className="t-h3 link">{m.title}</span><span className="t-body text-dim">{m.summary}</span></Link></li>)}</ul>
      </section>
    </>
  );
}

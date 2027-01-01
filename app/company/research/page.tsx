import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Head, LinkRows, PageTitle, Rows, Side } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { areaPath, areas } from "@/content/areas";
import { research as c } from "@/content/company";
import { notes } from "@/content/research";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/company/research" });

export default function ResearchPage() {
  const [lead, ...rest] = notes;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Research", path: "/company/research" }])} />
      <PageTitle title={c.title} lead={c.lead} />
      <section aria-labelledby="notes" className="shell">
        <h2 id="notes" className="sr-only">{c.notes.title}</h2>
        <Link href={`/company/research/${lead.slug}`} className="group grid12 items-end gap-y-6">
          <Picture first src={lead.cover.image} alt={lead.cover.alt} ratio="16 / 10" mono sizes="(min-width: 1024px) 66vw, 100vw" className="lg:col-span-8" />
          <div className="flex flex-col gap-4 lg:col-span-4">
            <p className="t-small text-dim">{lead.kind}, {lead.status.toLowerCase()}</p>
            <h3 className="t-h2 link decoration-1 !text-[clamp(30px,2.8vw,42px)]">{lead.title}</h3>
            <p className="t-body text-dim">{lead.summary}</p>
          </div>
        </Link>
        <ul data-reveal="list" className="mt-16 thirds list-none gap-y-12 p-0">
          {rest.map((n) => (
            <li key={n.slug}>
              <Link href={`/company/research/${n.slug}`} className="group flex flex-col gap-4">
                <Picture src={n.cover.image} alt={n.cover.alt} ratio="3 / 2" mono sizes="(min-width: 768px) 33vw, 100vw" />
                <p className="t-small text-dim">{n.kind}, {n.status.toLowerCase()}</p>
                <h3 className="t-h3 link">{n.title}</h3>
                <p className="t-body text-dim">{n.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section id="areas" className="shell sec">
        <Head title={c.areas.title} lead={c.areas.lead} />
        <div className="mt-10"><LinkRows items={areas.map((a) => ({ href: areaPath(a), title: a.title, body: a.lead, note: a.status }))} /></div>
      </section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]"><Side title={"How to read a note"}><Rows items={c.status} /></Side></section>
      <Closing scene="galaxy" title="Working on something similar?" body="We would like to compare notes." href="/contact?topic=partnership" action="Talk to us" second={{ href: "/company/blog", label: "Read the blog" }} />
    </>
  );
}

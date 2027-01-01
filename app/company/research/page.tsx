import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Head, PageTitle, Rows } from "@/components/ui/Blocks";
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
        <ul className="mt-16 grid list-none gap-x-6 gap-y-12 p-0 md:grid-cols-3">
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
        <ul className="mt-12 list-none border-b border-line p-0">
          {areas.map((a) => (
            <li key={a.slug}>
              <Link href={areaPath(a)} className="group grid gap-x-8 gap-y-1.5 border-t border-line py-6 md:grid-cols-[5fr_5fr_2fr] md:items-baseline">
                <h3 className="t-h3 link">{a.title}</h3><span className="t-body text-dim">{a.lead}</span><span className="t-small md:text-right">{a.status}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell grid12 gap-y-10 pb-[clamp(60px,7.5vw,120px)]"><h2 className="t-h2 lg:col-span-4">How to read a note</h2><div className="lg:col-span-8"><Rows items={c.status} /></div></section>
      <Closing title="Working on something similar?" body="We would like to compare notes." href="/contact?topic=partnership" action="Talk to us" second={{ href: "/company/blog", label: "Read the blog" }} />
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, PageTitle, Read, Side, TextLink } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { about as c } from "@/content/company";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/company/about" });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/company/about" }])} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      <PageTitle title={c.title} lead={c.lead} />
      <Film first src="/media/about/banner.mp4" poster="/media/about/poster.avif" label="A dense city from above, roads meeting at a wide junction" mono className="h-[clamp(340px,78svh,860px)]" />
      <section className="shell sec"><div className="grid12"><Read text={c.belief} className="t-h2 lg:col-span-8" /></div></section>
      <section className="shell">
        <h2 className="t-h2">{c.divisions.title}</h2>
        <ul data-reveal="list" className="mt-12 thirds list-none p-0">
          {c.divisions.items.map((d) => (
            <li key={d.title} className="flex flex-col items-start gap-4 border-t border-edge py-7">
              <h3 className="t-h3">{d.title}</h3>
              <p className="t-body flex-1 text-dim">{d.body}</p>
              <TextLink href={d.href} label={d.action} />
            </li>
          ))}
        </ul>
      </section>
      <section className="shell sec grid12 items-center gap-y-10">
        <Picture src="/media/company/band.jpg" alt="An open notebook on a dark desk by a window, a misty city beyond." ratio="4 / 5" mono sizes="(min-width: 1024px) 33vw, 100vw" position="70% 50%" className="arrive max-lg:!aspect-[3/2] lg:col-span-4" />
        <div className="flex flex-col gap-6 lg:col-span-8"><h2 className="t-h2">{c.why.title}</h2>{c.why.paragraphs.map((p) => <p key={p} className="t-lead max-w-[46rem] text-dim">{p}</p>)}</div>
      </section>
      <section className="bg-bg-2">
        <div className="shell sec">
          <Side title={c.principles.title}><ul data-reveal="list" className="pairs list-none gap-y-10 p-0">{c.principles.items.map((p) => <li key={p.title} className="flex flex-col gap-2.5"><h3 className="t-h3">{p.title}</h3><p className="t-body text-dim">{p.body}</p></li>)}</ul></Side>
        </div>
      </section>
      <Faq title="Questions about Cosmonus" items={c.faq} />
      <Closing scene="terrain" {...c.closing} />
    </>
  );
}

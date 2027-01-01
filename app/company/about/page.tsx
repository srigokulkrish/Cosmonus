import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, PageTitle, Read, Side, TextLink } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { about as c } from "@/content/company";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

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
      {/* The person behind it: one large photograph, and few words. */}
      <section aria-labelledby="founder" className="grid items-stretch bg-bg-2 lg:grid-cols-[7fr_5fr]">
        <Picture src={c.founder.photo.src} alt={c.founder.photo.alt} mono sizes="(width >= 64rem) 59vw, 100vw" position="50% 45%" className="aspect-square lg:aspect-auto lg:min-h-[min(92svh,900px)]" />
        <div className="flex flex-col justify-end gap-6 px-[clamp(20px,4vw,60px)] py-[clamp(40px,5vw,80px)] min-[1560px]:pr-[calc((100vw-1560px)/2+60px)]">
          <p className="t-lead text-dim">{c.founder.title}</p>
          <div className="flex flex-col gap-3">
            <h2 id="founder" className="t-h2">{c.founder.name}</h2>
            <p className="t-lead">{c.founder.role}</p>
          </div>
          {c.founder.paragraphs.map((p) => <p key={p} className="t-body max-w-[36rem] text-dim">{p}</p>)}
          <ul aria-label={`${c.founder.name} elsewhere`} className="flex list-none flex-wrap gap-x-6 p-0">
            {[{ name: "srigokulkrishnan.com", href: site.founder.url }, ...site.founder.profiles].map((l) => <li key={l.name}><TextLink href={l.href} label={l.name} /></li>)}
          </ul>
        </div>
      </section>
      <section>
        <div className="shell sec">
          <Side title={c.principles.title}><ul data-reveal="list" className="pairs list-none gap-y-10 p-0">{c.principles.items.map((p) => <li key={p.title} className="flex flex-col gap-2.5"><h3 className="t-h3">{p.title}</h3><p className="t-body text-dim">{p.body}</p></li>)}</ul></Side>
        </div>
      </section>
      <Faq title="Questions about Cosmonus" items={c.faq} />
      <Closing scene="terrain" {...c.closing} />
    </>
  );
}

import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Read, TextLink } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { about as c } from "@/content/company";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/company/about" });

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/company/about" }])} />
      <PageTitle title={c.title} lead={c.lead} />
      <Film first src="/media/about/banner.mp4" poster="/media/about/poster.avif" label="A dense city from above, roads meeting at a wide junction" mono className="h-[clamp(340px,78svh,860px)]" />
      <section className="shell sec"><Read text={c.belief} className="max-w-[22em]" /></section>
      <section className="shell">
        <h2 className="t-h2">{c.divisions.title}</h2>
        <ul className="mt-12 grid list-none p-0 lg:grid-cols-3">
          {c.divisions.items.map((d) => (
            <li key={d.title} className="flex flex-col items-start gap-4 border-t border-edge py-8 lg:pr-10">
              <h3 className="t-h3">{d.title}</h3>
              <p className="t-body flex-1 text-dim">{d.body}</p>
              <TextLink href={d.href} label={d.action} />
            </li>
          ))}
        </ul>
      </section>
      <section className="shell sec grid12 items-center gap-y-10">
        <Picture src="/media/company/band.jpg" alt="An open notebook on a dark desk by a window, a misty city beyond." ratio="4 / 5" mono sizes="(min-width: 1024px) 42vw, 100vw" position="70% 50%" className="arrive max-lg:!aspect-[3/2] lg:col-span-5" />
        <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7"><h2 className="t-h2">{c.why.title}</h2>{c.why.paragraphs.map((p) => <p key={p} className="t-lead text-dim">{p}</p>)}</div>
      </section>
      <section className="bg-bg-2">
        <div className="shell sec">
          <h2 className="t-h2">{c.principles.title}</h2>
          <ul className="mt-14 grid list-none gap-x-[clamp(32px,6vw,110px)] gap-y-12 p-0 md:grid-cols-2">{c.principles.items.map((p) => <li key={p.title} className="flex flex-col gap-3"><h3 className="text-[clamp(26px,2.5vw,38px)] leading-tight tracking-[-0.03em]">{p.title}</h3><p className="t-body max-w-[46ch] text-dim">{p.body}</p></li>)}</ul>
        </div>
      </section>
      <Closing {...c.closing} />
    </>
  );
}

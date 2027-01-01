import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Screening } from "@/components/studio/Screening";
import { Closing, Faq, Head, PageTitle, Rows, Side } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { filmPage as c } from "@/content/studio";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio/animation" });

export default function FilmPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: "AI video production", description: c.meta.description, path: "/studio/animation", items: c.kinds.items.map((i) => ({ name: i.title, body: i.body })), studio: true })} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      <section aria-label={c.reel.title} className="on-dark bg-black pb-8"><Screening clips={c.reel.clips} /></section>
      <PageTitle title={c.title} lead={c.lead} trail={[{ name: "Studio", path: "/studio" }, { name: "Animation and video", path: "/studio/animation" }]} />
      <section className="sec-t border-t border-line">
        <div className="shell"><Head title={c.shots.title} lead={c.shots.lead} /></div>
        {/* The film strip: frames touch, edge to edge. */}
        <ol className="mt-12 grid list-none grid-cols-1 gap-x-1.5 gap-y-8 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {c.shots.frames.map((f) => (
            <li key={f.at} className="flex flex-col gap-3">
              <Picture src={f.src} alt={f.alt} ratio="16 / 9" sizes="(min-width: 1024px) 34vw, (min-width: 640px) 50vw, 100vw" />
              <div className="flex gap-4 px-[clamp(20px,2vw,28px)]"><span className="t-body text-dim tabular-nums">{f.at}</span><div><h3 className="t-h3">{f.title}</h3><p className="t-body text-dim">{f.body}</p></div></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell sec-t"><Side title={c.kinds.title}><Rows items={c.kinds.items} /></Side></section>
      <section className="shell sec">
        <Head title={c.formats.title} lead={c.formats.lead} />
        {/* One height, three shapes: widths follow the ratios. */}
        <div className="mt-12 flex flex-col gap-10 md:flex-row md:gap-(--gut)">
          {c.formats.frames.map((f) => {
            const [w, h] = f.ratio.split(" / ").map(Number);
            return (
              <figure key={f.name} style={{ flex: `${w / h} 1 0%` }} className="flex min-w-0 flex-col gap-4">
                <div style={{ aspectRatio: f.ratio }}><Film src={f.src} poster={f.poster} label={f.label} className="h-full w-full" /></div>
                <figcaption className="t-body">{f.name}<span className="block text-dim">{f.where}</span></figcaption>
              </figure>
            );
          })}
        </div>
      </section>
      <Faq items={c.faq} />
      <Closing scene="zoetrope" {...c.closing} second={{ href: "/studio/content", label: "See content creation" }} />
    </>
  );
}

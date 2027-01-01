import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Screening } from "@/components/studio/Screening";
import { Closing, Head, PageTitle, Rows } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { filmPage as c } from "@/content/studio";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio/animation" });

export default function FilmPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }, { name: "Animation and video", path: "/studio/animation" }])} />
      <section aria-label={c.reel.title} className="bg-black"><Screening clips={c.reel.clips} /></section>
      <PageTitle title={c.title} lead={c.lead} />
      <section className="shell grid12 gap-y-10"><h2 className="t-h2 lg:col-span-4">{c.kinds.title}</h2><div className="lg:col-span-8"><Rows items={c.kinds.items} /></div></section>
      <section className="shell sec">
        <Head title={c.formats.title} lead={c.formats.lead} />
        <div className="mt-14 flex flex-col gap-10 lg:h-[560px] lg:flex-row lg:items-end lg:gap-6">
          {c.formats.frames.map((f) => (
            <figure key={f.name} className="flex flex-col gap-4 max-lg:!w-full lg:shrink" style={{ flexGrow: f.ratio === "16 / 9" ? 1.78 * 1.1 : f.ratio === "9 / 16" ? 0.5625 * 1.5 : 1, flexBasis: 0 }}>
              <div style={{ aspectRatio: f.ratio }} className="w-full max-lg:mx-auto max-lg:max-h-[520px] max-lg:max-w-[min(100%,460px)]">
                <Film src={f.src} poster={f.poster} label={f.label} className="h-full w-full" />
              </div>
              <figcaption className="t-small"><span className="block text-[17px]">{f.name}</span><span className="text-dim">{f.where}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Closing {...c.closing} second={{ href: "/studio/content", label: "See content creation" }} />
    </>
  );
}

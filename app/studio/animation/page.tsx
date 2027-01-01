import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Screening } from "@/components/studio/Screening";
import { Closing, Head, PageTitle, Rows, Side } from "@/components/ui/Blocks";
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
      <section className="shell"><Side title={c.kinds.title}><Rows items={c.kinds.items} /></Side></section>
      <section className="shell sec">
        <Head title={c.formats.title} lead={c.formats.lead} />
        <div className="thirds mt-12 gap-y-10">
          {c.formats.frames.map((f) => (
            <figure key={f.name} className="flex flex-col gap-4">
              {/* Equal stages, so the three shapes can be compared. */}
              <div className="flex h-[clamp(360px,36vw,540px)] items-center justify-center rounded-[4px] bg-bg-2 p-5">
                <div style={{ aspectRatio: f.ratio }} className={f.ratio === "9 / 16" ? "h-full" : "w-full"}>
                  <Film src={f.src} poster={f.poster} label={f.label} className="h-full w-full" />
                </div>
              </div>
              <figcaption className="t-body">{f.name}<span className="block text-dim">{f.where}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Closing {...c.closing} second={{ href: "/studio/content", label: "See content creation" }} />
    </>
  );
}

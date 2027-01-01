import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Head, PageTitle, Rows, Side } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { photographyPage as c, photos, type Photo } from "@/content/studio";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio/photography" });

function Shot({ p, className = "", sizes }: { p: Photo; className?: string; sizes: string }) {
  return (
    <figure className={`flex flex-col gap-4 ${className}`}>
      <Picture src={p.src} alt={p.alt} ratio={String(p.ratio)} sizes={sizes} />
      <figcaption className="flex flex-col gap-1.5">
        <span className="text-[19px] tracking-[-0.015em]">{p.title}</span>
        <span className="t-small text-silver tabular-nums">{p.specs.split(" · ").join(", ")}{p.time ? `, taken at ${p.time}` : ""}</span>
        <span className="t-small max-w-[46ch] text-dim">{p.note}</span>
      </figcaption>
    </figure>
  );
}

export default function PhotographyPage() {
  const half = "(min-width: 1024px) 50vw, 100vw", third = "(min-width: 1024px) 34vw, 100vw";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }, { name: "Photography", path: "/studio/photography" }])} />
      <PageTitle title={c.title} lead={c.lead} />
      {/* Hung like prints: each keeps its own shape, all on the same three lines. */}
      <section aria-label={c.roll.title} className="shell">
        <div className="grid12 gap-y-12">
          <Shot p={photos.burger} sizes={third} className="lg:col-span-4" />
          <Shot p={photos.glass} sizes={third} className="lg:col-span-4" />
          <Shot p={photos.corn} sizes={third} className="lg:col-span-4" />
          <Shot p={photos.sun} sizes={third} className="lg:col-span-4" />
          <Shot p={photos.sign} sizes="(min-width: 1024px) 66vw, 100vw" className="lg:col-span-8" />
        </div>
        <p className="t-body mt-14 max-w-[56ch] text-dim">{c.roll.title}. {c.roll.lead}</p>
      </section>
      <section className="shell sec"><Side title={c.receive.title}><Rows items={c.receive.items} /></Side></section>
      <section id="generated" className="bg-bg-2">
        <div className="shell sec">
          <Head title={c.generated.title} lead={c.generated.lead} />
          <div className="grid12 mt-12 gap-y-6">
            {c.generated.frames.map((f, i) => (
              <figure key={f.src} className={`flex flex-col gap-3 ${["lg:col-span-12", "lg:col-span-8", "lg:col-span-4"][i] ?? "lg:col-span-4"}`}>
                <Picture src={f.src} alt={f.alt} ratio={i ? undefined : "21 / 10"} sizes={i ? half : "100vw"} className={i ? "h-[clamp(260px,36vw,560px)]" : "max-lg:!aspect-[3/2]"} />
                <figcaption className="t-small text-dim">{f.title}. Generated.</figcaption>
              </figure>
            ))}
          </div>
          <p className="t-lead mt-12 max-w-[40ch]">{c.generated.rule}</p>
        </div>
      </section>
      <Closing {...c.closing} second={{ href: "/studio/animation", label: "See animation and video" }} />
    </>
  );
}

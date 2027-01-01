import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Head, Steps } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { photographyPage as c, photos, type Photo } from "@/content/studio";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio/photography" });

function Shot({ p, className = "", sizes }: { p: Photo; className?: string; sizes: string }) {
  return (
    <figure className={`flex flex-col gap-4 ${className}`}>
      <div style={{ "--r": p.ratio } as CSSProperties}><Picture src={p.src} alt={p.alt} position={p.position} sizes={sizes} className="aspect-(--r) lg:aspect-auto lg:h-[clamp(420px,45vw,820px)]" /></div>
      <figcaption className="flex flex-col gap-1.5">
        <span className="text-[19px] tracking-[-0.015em]">{p.title}</span>
        <span className="t-small text-silver tabular-nums">{p.specs.split(" · ").join(", ")}{p.time ? `, taken at ${p.time}` : ""}</span>
        <span className="t-small max-w-[46ch] text-dim">{p.note}</span>
      </figcaption>
    </figure>
  );
}

export default function PhotographyPage() {
  const wide = "(min-width: 1024px) 66vw, 100vw", third = "(min-width: 1024px) 34vw, 100vw";
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }, { name: "Photography", path: "/studio/photography" }])} />
      {/* The night behind the fire is the page's own black, so the photograph needs no frame. */}
      <header className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden bg-black">
        <div className="absolute inset-y-0 right-0 -z-10 w-full lg:w-[62%]">
          <Picture first src={photos.corn.src} alt={photos.corn.alt} position="50% 82%" sizes="(min-width: 1024px) 62vw, 100vw" className="h-full" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-black to-transparent to-45% max-lg:hidden" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/90 to-transparent to-70%" />
        <div className="shell grid12 items-end gap-y-6 pt-[42svh] pb-16">
          <h1 className="t-display lg:col-span-8">{c.title}</h1>
          <p className="t-lead lg:col-span-4">{c.lead}</p>
        </div>
      </header>
      {/* Hung like prints: each keeps its own shape, all on the same three lines. */}
      <section aria-labelledby="roll" className="shell sec">
        <Head title={<span id="roll">{c.roll.title}</span>} lead={c.roll.lead} />
        <div className="grid12 mt-12 gap-y-12">
          <Shot p={photos.sign} sizes={wide} className="lg:col-span-8" />
          <Shot p={photos.burger} sizes={third} className="lg:col-span-4" />
          <Shot p={photos.sun} sizes={third} className="lg:col-span-4" />
          <Shot p={photos.park} sizes={wide} className="lg:col-span-8" />
        </div>
      </section>
      <section className="shell pb-[clamp(72px,9vw,150px)]">
        <Head title={c.receive.title} lead={c.receive.lead} />
        {/* Each grows by its own shape, so all four stand at one height. On a phone the banner takes its own line. */}
        <ul data-reveal="list" className="mt-12 flex list-none flex-wrap gap-x-3 gap-y-6 p-0 sm:flex-nowrap sm:gap-x-5">
          {c.receive.cuts.map((cut, i) => (
            <li key={cut.name} style={{ flexGrow: cut.ratio }} className={`min-w-0 shrink basis-0 ${i ? "" : "max-sm:!basis-full"}`}>
              <figure className="flex flex-col gap-3">
                <Picture src={photos.glass.src} alt={i ? "" : photos.glass.alt} position={cut.position} ratio={String(cut.ratio)} sizes={i ? "(min-width: 640px) 25vw, 42vw" : "(min-width: 640px) 43vw, 100vw"} />
                <figcaption className="t-small text-silver">{cut.name}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <div className="mt-[clamp(36px,4.5vw,64px)]"><Steps items={c.receive.items} numbered={false} /></div>
      </section>
      <section id="generated" className="bg-bg-2">
        <div className="shell sec">
          <Head title={c.generated.title} lead={c.generated.lead} />
          <div className="grid12 mt-12 gap-y-6">
            {c.generated.frames.map((f, i) => (
              <figure key={f.src} className={`flex flex-col gap-3 ${["lg:col-span-12", "lg:col-span-8", "lg:col-span-4"][i] ?? "lg:col-span-4"}`}>
                <Picture drift={!i} src={f.src} alt={f.alt} ratio={i ? undefined : "21 / 10"} sizes={i ? wide : "100vw"} className={i ? "h-[clamp(260px,36vw,560px)]" : "max-lg:!aspect-[3/2]"} />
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

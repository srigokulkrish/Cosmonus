import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, Side, Steps, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { photos, studioPage as c } from "@/content/studio";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio" });

const prints = [photos.corn, photos.sign, photos.burger, photos.glass];

function Discipline({ id, d, bright = false }: { id: string; d: (typeof c.disciplines)[number]; bright?: boolean }) {
  return (
    <div data-reveal="list" className="grid12 items-end gap-y-5">
      <h2 id={id} className="t-h1 lg:col-span-8">{d.name}</h2>
      <div className="flex flex-col items-start gap-3 lg:col-span-4">
        <p className={`t-lead ${bright ? "" : "text-dim"}`}>{d.body}</p>
        <TextLink href={d.href} label={d.action} />
      </div>
    </div>
  );
}

export default function StudioPage() {
  const [photo, film, content] = c.disciplines;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }])} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      <JsonLd data={serviceJsonLd({ name: "Creative production", description: c.meta.description, path: "/studio", items: c.disciplines, studio: true })} />
      <header className="on-dark relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden">
        <Film first src="/media/studio/showreel.mp4" poster="/media/studio/showreel.jpg" label="A showreel of Studio work: a rally car in a skate park, a fashion film, a city street, an animated haircut and corn roasting over a fire" className="!absolute inset-0 -z-10 [&>button]:top-4 [&>button]:bottom-auto" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
        <div className="shell grid12 pointer-events-none items-end gap-y-6 pt-40 pb-16">
          <h1 className="t-display lg:col-span-8"><span className="sr-only">Cosmonus Studio: </span>{c.hero.title}</h1>
          <div className="pointer-events-auto flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
            <p className="t-lead">{c.hero.lead}</p>
            <ButtonLink href="/contact?topic=studio">Brief the Studio</ButtonLink>
          </div>
        </div>
      </header>

      {/* Each discipline is introduced by its own work, edge to edge. */}
      <section aria-labelledby="photography" className="sec-t">
        <div className="shell"><Discipline id="photography" d={photo} /></div>
        <div className="mt-12 flex gap-1.5 max-lg:snap-x max-lg:overflow-x-auto lg:gap-2" role="group" aria-label="Photographs" tabIndex={0}>
          {prints.map((p) => (
            <div key={p.src} style={{ "--r": p.ratio } as CSSProperties} className="max-lg:w-[72vw] max-lg:shrink-0 max-lg:snap-center lg:flex-[var(--r)_1_0%]"><Picture src={p.src} alt={p.alt} position={p.position} drift sizes="(min-width: 1024px) 40vw, 80vw" className="h-[clamp(380px,42vw,760px)]" /></div>
          ))}
        </div>
      </section>

      <section aria-labelledby="film" className="on-dark relative isolate mt-[clamp(72px,9vw,150px)] flex min-h-[min(92svh,900px)] items-end overflow-hidden">
        <Film src="/media/animation/card-motion-identity.mp4" poster="/media/animation/haircut.jpg" label="An animated short: a nervous man with long hair gets a very quick haircut" className="!absolute inset-0 -z-10 [&>button]:top-4 [&>button]:bottom-auto" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/25 to-transparent" />
        <div className="shell pointer-events-none pt-60 pb-16 *:pointer-events-auto"><Discipline id="film" d={film} bright /></div>
      </section>

      <section aria-labelledby="content" className="shell sec">
        <Discipline id="content" d={content} />
        <div className="thirds mt-12 gap-y-6">
          <Film src="/media/video/sport-skiing.mp4" poster="/media/video/sport-skiing.jpg" label="A snowboarder jumping from a snowy ridge" className="aspect-[9/16]" />
          <Film src="/media/home/banner.mp4" poster="/media/home/poster.avif" label="A city street rushing past at speed" className="aspect-[9/16] lg:mt-20" />
          <Film src="/media/video/sport-cycling.mp4" poster="/media/video/sport-cycling.jpg" label="A child in a helmet riding a bike in a skate park" className="aspect-[9/16]" />
        </div>
      </section>

      {/* The photographer, at the size of the claim. */}
      <section className="bg-bg-2">
        <div className="grid items-stretch lg:grid-cols-2">
          <Picture src={photos.lens1.src} alt={photos.lens1.alt} position="50% 62%" drift sizes="(min-width: 1024px) 50vw, 100vw" className="h-[clamp(440px,54vw,860px)]" />
          <div className="flex flex-col justify-center gap-6 px-[clamp(20px,4vw,60px)] py-16"><h2 className="t-h1">{c.lens.title}</h2><p className="t-lead max-w-[36rem] text-dim">{c.lens.body}</p></div>
        </div>
      </section>
      <section className="shell sec-t"><Side title={c.pipeline.title}><Steps items={c.pipeline.stages} /></Side></section>
      <Faq title="Questions brands ask" items={c.faq} />
      <Closing scene="lens" {...c.closing} />
    </>
  );
}

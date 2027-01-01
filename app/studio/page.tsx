import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Gallery } from "@/components/studio/Gallery";
import { selected } from "@/components/studio/works";
import { Closing, Faq, Head, Side, Steps } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { photos, studioPage as c } from "@/content/studio";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio" });

export default function StudioPage() {
  const [photo, film, content] = c.disciplines;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }])} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      <header className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden">
        <Film first src="/media/video/banner.mp4" poster="/media/video/poster.avif" label="A figure in a magenta coat lying on a blue floor, seen from above" className="!absolute inset-0 -z-10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black/85 via-black/20 to-transparent" />
        <div className="shell grid12 pointer-events-none items-end gap-y-6 pt-40 pb-16">
          <h1 className="t-display lg:col-span-8"><span className="sr-only">Cosmonus Studio: </span>{c.hero.title}</h1>
          <div className="pointer-events-auto flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
            <p className="t-lead">{c.hero.lead}</p>
            <ButtonLink href="/contact?topic=studio">Brief the Studio</ButtonLink>
          </div>
        </div>
      </header>

      {/* Three disciplines, each shown by the thing it makes, at the size it deserves. */}
      <section aria-label="What the Studio makes" className="shell sec thirds gap-y-12 [&_.art]:h-[clamp(380px,42vw,640px)]">
        {[
          { d: photo, art: <Picture src={photos.corn.src} alt={photos.corn.alt} position="50% 78%" sizes="(min-width: 1024px) 33vw, 100vw" className="art" /> },
          { d: film, art: <Film src="/media/home/banner.mp4" poster="/media/home/poster.avif" label="A city street rushing past at speed" className="art" /> },
          { d: content, art: <Film src="/media/video/sport-skiing.mp4" poster="/media/video/sport-skiing.jpg" label="A snowboarder jumping from a snowy ridge" className="art" /> },
        ].map(({ d, art }) => (
          <div key={d.href} className="flex flex-col gap-5">
            {art}
            <Link href={d.href} className="group flex flex-col gap-3">
              <h2 className="t-side"><span className="link decoration-1">{d.name}</span></h2>
              <p className="t-body text-dim">{d.body}</p>
            </Link>
          </div>
        ))}
      </section>

      <section className="pb-[clamp(60px,7.5vw,120px)]">
        <div className="shell mb-12"><Head title={c.gallery.title} lead={c.gallery.lead} /></div>
        <Gallery items={selected.filter((w) => w.src !== photos.corn.src)} label="Selected Studio work" />
      </section>

      <section className="bg-bg-2">
        <div className="shell sec grid12 items-center gap-y-10">
          <Picture src={photos.lens1.src} alt={photos.lens1.alt} ratio="4 / 5" position="50% 60%" sizes="(min-width: 1024px) 33vw, 100vw" className="lg:col-span-4" />
          <div className="flex flex-col gap-6 lg:col-span-8"><h2 className="t-h1">{c.lens.title}</h2><p className="t-lead max-w-[46rem] text-dim">{c.lens.body}</p></div>
        </div>
      </section>
      <section className="shell sec-t"><Side title={c.pipeline.title}><Steps items={c.pipeline.stages} /></Side></section>
      <Faq title="Questions brands ask" items={c.faq} />
      <Closing {...c.closing} />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Gallery } from "@/components/studio/Gallery";
import { selected } from "@/components/studio/works";
import { Closing, Faq, Head, Steps } from "@/components/ui/Blocks";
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
      <section aria-label="What the Studio makes" className="shell sec grid12 gap-y-14">
        <Link href={photo.href} className="group flex flex-col gap-4 lg:col-span-5">
          <Picture src={photos.corn.src} alt={photos.corn.alt} ratio="4 / 5" position="50% 78%" sizes="(min-width: 1024px) 42vw, 100vw" className="arrive" />
          <h2 className="t-h2 link decoration-1">{photo.name}</h2>
          <p className="t-body max-w-[44ch] text-dim">{photo.body}</p>
        </Link>
        <div className="flex flex-col gap-4 lg:col-span-7 lg:pt-[18vw]">
          <Film src="/media/home/banner.mp4" poster="/media/home/poster.avif" label="A city street rushing past at speed" className="aspect-video" />
          <Link href={film.href} className="group flex flex-col gap-4">
            <h2 className="t-h2 link decoration-1">{film.name}</h2>
            <p className="t-body max-w-[44ch] text-dim">{film.body}</p>
          </Link>
        </div>
        <div className="grid12 items-end gap-y-5 lg:col-span-12">
          <Film src="/media/video/sport-skiing.mp4" poster="/media/video/sport-skiing.jpg" label="A snowboarder jumping from a snowy ridge" className="mx-auto aspect-[9/16] w-full max-w-[340px] lg:col-span-4 lg:col-start-3" />
          <Link href={content.href} className="group flex flex-col gap-4 lg:col-span-5">
            <h2 className="t-h2 link decoration-1">{content.name}</h2>
            <p className="t-body max-w-[44ch] text-dim">{content.body}</p>
          </Link>
        </div>
      </section>

      <section className="pb-[clamp(60px,7.5vw,120px)]">
        <div className="shell mb-12"><Head title={c.gallery.title} lead={c.gallery.lead} /></div>
        <Gallery items={selected.filter((w) => w.src !== photos.corn.src)} label="Selected Studio work" />
      </section>

      <section className="bg-bg-2">
        <div className="shell sec grid12 items-center gap-y-10">
          <Picture src={photos.lens1.src} alt={photos.lens1.alt} ratio="4 / 5" position="50% 60%" sizes="(min-width: 1024px) 40vw, 100vw" className="lg:col-span-5" />
          <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7"><h2 className="t-h1">{c.lens.title}</h2><p className="t-lead text-dim">{c.lens.body}</p></div>
        </div>
      </section>
      <section className="shell sec-t"><h2 className="t-h2 mb-12">{c.pipeline.title}</h2><Steps items={c.pipeline.stages} /></section>
      <Faq title="Questions brands ask" items={c.faq} />
      <Closing {...c.closing} />
    </>
  );
}

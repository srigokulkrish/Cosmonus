import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { LaunchFilm } from "@/components/studio/LaunchFilm";
import { MonthReel } from "@/components/studio/MonthReel";
import { Faq, Head, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { contentPage as c, photos } from "@/content/studio";
import { faqJsonLd, pageMetadata, serviceJsonLd, videoJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio/content" });

export default function ContentPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: "Content creation", description: c.meta.description, path: "/studio/content", items: c.receive.items.map((i) => ({ name: i.title, body: i.body })), studio: true })} />
      <JsonLd data={videoJsonLd({ name: "Happenous launch film for Android", description: c.launch.body, src: c.launch.film.src, poster: "/media/happenous/launch-poster.jpg", uploaded: "2027-01-01", seconds: 60 })} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      {/* A feed, standing still long enough to read: two films and two stills, each tall. */}
      <header className="relative isolate flex min-h-[calc(100svh-72px)] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10 grid grid-cols-3 gap-1.5 lg:grid-cols-4 lg:gap-3">
          <Film first src="/media/video/sport-skiing.mp4" poster="/media/video/sport-skiing.jpg" label="A snowboarder jumping from a snowy ridge" button="top-3 right-3" />
          <Picture first src="/media/video/shot-2.jpg" alt="A woman in a magenta suit against a blue wall." position="47% 50%" sizes="178vh" />
          <Film first src="/media/video/sport-cycling.mp4" poster="/media/video/sport-cycling.jpg" label="A child in a helmet riding a bike in a skate park" button="top-3 right-3" />
          <Picture first src={photos.corn.src} alt={photos.corn.alt} position="60% 80%" sizes="max(26vw, 68vh)" className="max-lg:hidden" />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[78%] bg-linear-to-t from-bg from-12% via-bg/80 via-50% to-transparent" />
        <div className="shell grid12 pointer-events-none items-end gap-y-6 pt-[42svh] pb-16">
          <Breadcrumbs trail={[{ name: "Studio", path: "/studio" }, { name: "Content creation", path: "/studio/content" }]} className="pointer-events-auto lg:col-span-12" />
          <h1 className="t-display lg:col-span-8">{c.title}</h1>
          <p className="t-lead lg:col-span-4">{c.lead}</p>
        </div>
      </header>
      {/* The brand's own orange, because this is its film. */}
      <section className="bg-[#fc4c02] text-black">
        <LaunchFilm src={c.launch.film.src} poster="/media/happenous/launch-poster.jpg" label={c.launch.film.label} title={c.launch.title} body={c.launch.body} chapters={c.launch.chapters} />
      </section>
      <section className="sec">
        <div className="shell"><Head title={c.plan.title} lead={c.plan.lead} /></div>
        <MonthReel pieces={c.plan.pieces} label="An example month of content" />
      </section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]">
        <h2 className="t-h2">{c.receive.title}</h2>
        <ul data-reveal="list" className="mt-10 grid list-none gap-x-(--gut) gap-y-9 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {c.receive.items.map((r) => (
            <li key={r.title} className="flex flex-col gap-3 border-t border-edge pt-5"><h3 className="t-h3">{r.title}</h3><p className="t-body text-dim">{r.body}</p></li>
          ))}
        </ul>
      </section>
      <Faq items={c.faq} />
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
        <Picture drift src="/media/video/shot-6.jpg" alt="The silhouette of a dancer in front of an orange disc on green." sizes="(max-aspect-ratio: 16/9) 178vh, 100vw" className="!absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-linear-to-t from-bg from-5% via-black/65 via-45% to-transparent" />
        <div className="shell grid12 items-end gap-y-6 pt-40 pb-16">
          <h2 data-reveal="" className="t-display lg:col-span-8">{c.closing.title}</h2>
          <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
            <p className="t-lead">{c.closing.body}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={c.closing.href}>{c.closing.action}</ButtonLink>
              <TextLink href="/studio/photography" label="See photography" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

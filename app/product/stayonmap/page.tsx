import type { Metadata } from "next";
import Link from "next/link";
import { LiveMap } from "@/components/stayonmap/LiveMap";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { ResearchArt } from "@/components/stayonmap/ResearchArt";
import { Checks } from "@/components/stayonmap/Checks";
import { StayScorePanel, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, Faq, Head, Read, Side, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { CityMap } from "@/components/ui/CityMap";
import { Device } from "@/components/ui/Device";
import { Picture } from "@/components/ui/Picture";
import { ScreenTour } from "@/components/ui/ScreenTour";
import { stayonmapCities } from "@/content/cities";
import { stayonmap as c } from "@/content/products";
import { notes } from "@/content/research";
import { appJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { STAYONMAP } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product/stayonmap" });

export default function StayOnMapPage() {
  const faq = faqJsonLd(c.faq.items);
  return (
    <>
      <JsonLd data={appJsonLd({ type: "WebApplication", name: "StayOnMap", description: c.meta.description, path: "/product/stayonmap", category: "LifestyleApplication", os: "Web, Android", url: STAYONMAP, store: "https://play.google.com/store/apps/details?id=com.stayonmap.app" })} />
      {faq && <JsonLd data={faq} />}

      <header className="shell grid12 items-end gap-y-8 pt-[clamp(20px,2.5vw,40px)] pb-[clamp(36px,4vw,64px)]">
        <Breadcrumbs trail={[{ name: "Products", path: "/product" }, { name: "StayOnMap", path: "/product/stayonmap" }]} className="lg:col-span-12" />
        <h1 className="t-display metal lg:col-span-8"><span className="sr-only">StayOnMap: </span>{c.hero.title[0]} {c.hero.title[1]}</h1>
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          <p className="t-lead text-dim">Every home on a map, with the rent on every pin. Talk to the owner directly and pay no commission. Live in 47 cities across India.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={c.hero.primary.href}>{c.hero.primary.label}</ButtonLink>
            <TextLink {...c.hero.secondary} />
          </div>
        </div>
      </header>
      {/* The map is the product, so it gets the whole width. */}
      <Sx className="relative h-[clamp(600px,74svh,800px)] overflow-hidden"><LiveMap /></Sx>

      <section className="shell sec grid12 gap-y-8">
        <Read text={c.story.title} className="t-side lg:col-span-4" />
        <div className="flex max-w-[46rem] flex-col gap-5 lg:col-span-8">
          <p className="t-lead">{c.intro.body}</p>
          {c.story.paragraphs.slice(0, 2).map((p) => <p key={p} className="t-body text-dim">{p}</p>)}
        </div>
      </section>

      <section id="how" className="border-t border-line">
        <div className="shell sec">
          <h2 data-reveal="" className="t-h2 mb-[clamp(32px,4vw,56px)] max-w-[14em]">{c.journey.title}</h2>
          <ScreenTour steps={c.journey.steps} ground="bg-stayonmap" />
          <p className="t-small mt-5 text-dim">{c.journey.note}</p>
        </div>
      </section>

      {/* The neighbourhood, and what the app says about one. */}
      <section aria-labelledby="neighbourhood">
        <Picture src="/media/stayonmap/chennai-homes.jpg" alt="Apartment blocks and houses beside the long beach in Chennai, seen from above." sizes="100vw" position="50% 70%" mono drift className="h-[clamp(360px,56vw,820px)]" />
        <div className="shell grid12 items-start gap-y-10 pt-[clamp(36px,4vw,64px)] pb-[clamp(60px,7.5vw,120px)]">
          <div className="flex flex-col gap-6 lg:col-span-8 lg:pr-[8%]">
            <h2 id="neighbourhood" className="t-h2">{c.neighbourhood.title.join(" ")}</h2>
            <p className="t-lead text-dim">{c.neighbourhood.lead}</p>
            <dl data-reveal="list" className="pairs border-b border-line">
              {c.neighbourhood.points.map((p) => <div key={p.title} className="flex flex-col gap-1.5 border-t border-line py-5"><dt className="text-[19px] tracking-[-0.015em]">{p.title}</dt><dd className="t-body text-dim">{p.body}</dd></div>)}
            </dl>
          </div>
          <div className="relative flex justify-center lg:col-span-4 lg:-mt-[220px] lg:justify-start"><Device src="/media/app/stayonmap-around.jpg" label={c.journey.steps[2].label} className="w-[310px] lg:w-[330px]" /></div>
        </div>
      </section>

      <section id="trust" className="shell grid12 items-start gap-y-10 pb-[clamp(60px,7.5vw,120px)]">
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          <h2 className="t-side">{c.reading.title.join(" ")}</h2>
          <p className="t-body">{c.reading.lead}</p>
          <dl data-reveal="list" className="w-full border-b border-line">
            {c.reading.points.filter((p) => !p.title.startsWith("Fraud")).map((p) => <div key={p.title} className="flex flex-col gap-1.5 border-t border-line py-5"><dt className="text-[19px] tracking-[-0.015em]">{p.title}</dt><dd className="t-body text-dim">{p.body}</dd></div>)}
          </dl>
          <TextLink href={c.reading.link.href} label={c.reading.link.action} />
        </div>
        <div className="flex min-h-[560px] items-center justify-center rounded-[4px] bg-stayonmap p-6 lg:sticky lg:top-24 lg:col-span-8">
          <Sx className="w-full max-w-[380px] [&_.panel]:w-full"><div role="img" aria-label={c.reading.figure}><StayScorePanel /></div><p className="mt-3 text-center text-sm !text-dim">Example</p></Sx>
        </div>
      </section>

      <section className="shell pb-[clamp(60px,7.5vw,120px)]">
        <div className="mb-[clamp(32px,4vw,56px)]"><Head title={c.checks.title} lead={c.checks.lead} /></div>
        <Checks items={c.checks.items} />
        <p className="t-body mt-10 max-w-[46rem] text-dim">{c.checks.also}</p>
      </section>

      <section className="bg-bg-2">
        <div className="shell sec">
          <Side title="One account, both sides of the door"><div className="pairs gap-y-10">
            {c.audiences.columns.map((col) => (
              <div key={col.label} className="flex flex-col gap-5">
                <h3 className="t-h3">{col.label}</h3>
                <ul className="list-none border-b border-line p-0">
                  {col.points.map((p) => <li key={p} className="t-body border-t border-line py-4 text-dim">{p}</li>)}
                </ul>
              </div>
            ))}
          </div></Side>
        </div>
      </section>
      <section id="cities" className="shell sec">
        <Head title={c.cities.title} lead={c.cities.lead} link={{ href: c.hero.primary.href, label: "Look in your city" }} />
        <div className="mt-[clamp(32px,4vw,56px)]"><CityMap tone="var(--dot-stayonmap)" groups={stayonmapCities} named={{ Delhi: "right", Mumbai: "left", Kolkata: "right", Chennai: "right", Mangaluru: "left", Hyderabad: "left", Ahmedabad: "right", Nagpur: "right" }} /></div>
      </section>
      {/* The questions this product raised, and how far each has got (moved here from the home page, owner 2027-01-01). */}
      <section id="research" className="shell">
        <Head title="What we are still working out" lead="Open questions behind StayOnMap. Each note says how far the work has got." link={{ href: "/company/research", label: "All research" }} />
        <ul data-reveal="list" className="thirds mt-[clamp(32px,4vw,56px)] list-none gap-y-10 p-0">
          {notes.filter((n) => n.kind !== "Company news").map((n) => (
            <li key={n.slug}>
              <Link href={`/company/research/${n.slug}`} className="group flex flex-col gap-4">
                <ResearchArt slug={n.slug} />
                <h3 className="t-h3 link">{n.title}</h3>
                <p className="t-body text-dim">{n.summary}</p>
                <p className="t-small">{n.kind}, {n.status.toLowerCase()}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <Faq items={c.faq.items} />
      <Closing scene="homes" credit={<>Chennai&apos;s streets. © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap contributors</a></>} title={c.close.title} body="Browse homes across seven states, request a visit and talk to the owner directly." href={c.close.href} action={c.close.action} second={{ href: "/product/happenous", label: "See Happenous" }} />
    </>
  );
}

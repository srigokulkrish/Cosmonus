import type { Metadata } from "next";
import Link from "next/link";
import { LiveMap } from "@/components/stayonmap/LiveMap";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { ResearchArt } from "@/components/stayonmap/ResearchArt";
import { DrawnMap, Example, FactPanel, FilterChips, SceneTile, SearchBar, StayScorePanel, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, Faq, Head, Read, Side, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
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
      <Sx className="relative h-[clamp(440px,68svh,760px)] overflow-hidden [&_.sx-map]:h-full [&_.sx-map]:rounded-none">
        <div className="h-full">
          <LiveMap base={<DrawnMap me={{ x: 46, y: 52 }} pins={[]} clusters={[{ x: 38, y: 48, count: 5 }]} />} />
          <div className="absolute inset-x-5 top-5 z-[4] flex max-w-[460px] flex-col gap-2.5 lg:top-8 lg:left-[clamp(20px,4vw,60px)]" aria-hidden="true"><SearchBar /><FilterChips /></div>
          <Example>Example listings</Example>
        </div>
      </Sx>

      <section className="shell sec grid12 gap-y-8">
        <Read text={c.story.title} className="t-side lg:col-span-4" />
        <div className="flex max-w-[46rem] flex-col gap-5 lg:col-span-8">
          <p className="t-lead">{c.intro.body}</p>
          {c.story.paragraphs.slice(0, 2).map((p) => <p key={p} className="t-body text-dim">{p}</p>)}
        </div>
      </section>

      <section id="how" className="border-t border-line">
        <div className="shell sec">
          <h2 className="t-h2">Three steps, nobody in between</h2>
          <ol data-reveal="list" className="mt-12 thirds list-none gap-y-12 p-0">
            {c.how.steps.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-5">
                <Sx><SceneTile scene={s.scene} tone={s.tone} label={s.label} /></Sx>
                <h3 className="t-h3">{i + 1}. {s.title}</h3>
                <p className="t-body text-dim">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {[{ s: c.neighbourhood, link: undefined, panel: <FactPanel />, map: true }, { s: c.reading, link: c.reading.link, panel: <StayScorePanel />, map: false }].map(({ s, link, panel, map }, i) => (
        <section key={s.label} className="shell grid12 items-start gap-y-10 pb-[clamp(60px,7.5vw,120px)]">
          <div className={`relative flex min-h-[560px] items-center justify-center overflow-hidden rounded-[4px] bg-stayonmap p-6 lg:sticky lg:top-24 lg:col-span-8 ${i ? "lg:order-2" : ""}`}>
            {map && <Sx className="!absolute inset-0 [&_.sx-map]:!h-full [&_.sx-map]:!rounded-none"><DrawnMap pins={[{ x: 14, y: 24, type: "apartment", label: "₹24K · 3BHK", sel: true }]} clusters={[]} /></Sx>}
            <Sx className="relative w-full max-w-[380px] [&_.panel]:w-full"><div role="img" aria-label={s.figure}>{panel}</div><p className="mt-3 text-center text-sm !text-dim">Example</p></Sx>
          </div>
          <div className={`flex flex-col items-start gap-6 lg:col-span-4`}>
            <h2 className="t-side">{s.title.join(" ")}</h2>
            <p className="t-body">{s.lead}</p>
            <dl data-reveal="list" className="w-full border-b border-line">
              {s.points.map((p) => (
                <div key={p.title} className="flex flex-col gap-1.5 border-t border-line py-5">
                  <dt className="text-[19px] tracking-[-0.015em]">{p.title}</dt>
                  <dd className="t-body text-dim">{p.body}</dd>
                </div>
              ))}
            </dl>
            {link && <TextLink href={link.href} label={link.action} />}
          </div>
        </section>
      ))}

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
      {/* The questions this product raised, and how far each has got (moved here from the home page, owner 2027-01-01). */}
      <section id="research" className="shell sec-t">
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
      <Closing scene="homes" title={c.close.title} body="Browse homes across seven states, request a visit and talk to the owner directly." href={c.close.href} action={c.close.action} second={{ href: "/product/happenous", label: "See Happenous" }} />
    </>
  );
}

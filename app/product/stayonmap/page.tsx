import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { ChatPanel, DrawnMap, Example, FactPanel, FilterChips, SceneTile, SearchBar, StayScorePanel, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, Faq, Read, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { stayonmap as c } from "@/content/products";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product/stayonmap" });

export default function StayOnMapPage() {
  const faq = faqJsonLd(c.faq.items);
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/product" }, { name: "StayOnMap", path: "/product/stayonmap" }])} />
      {faq && <JsonLd data={faq} />}

      <header className="shell grid12 items-end gap-y-8 pt-[clamp(40px,6vw,96px)] pb-[clamp(36px,4vw,64px)]">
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
        <div role="img" aria-label={c.hero.figure} className="h-full">
          <DrawnMap me={{ x: 46, y: 52 }} />
          <div className="absolute inset-x-5 top-5 z-[4] flex max-w-[460px] flex-col gap-2.5 lg:top-8 lg:left-[clamp(20px,4vw,60px)]" aria-hidden="true"><SearchBar /><FilterChips /></div>
          <Example>Example listings</Example>
        </div>
      </Sx>

      <section className="shell sec grid12 gap-y-12">
        <Read text={c.story.title} className="lg:col-span-5" />
        <div className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          <p className="t-lead">{c.intro.body}</p>
          {c.story.paragraphs.slice(0, 2).map((p) => <p key={p} className="t-body text-dim">{p}</p>)}
        </div>
      </section>

      <section id="how" className="border-t border-line">
        <div className="shell sec">
          <h2 className="t-h2">Three steps, nobody in between</h2>
          <ol className="mt-12 grid list-none gap-x-6 gap-y-12 p-0 lg:grid-cols-3">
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

      {[{ s: c.neighbourhood, link: undefined, panel: <FactPanel />, photo: "/media/spatial/card-surroundings.jpg", alt: "An apartment block from above with a park, shops and a road around it." }, { s: c.reading, link: c.reading.link, panel: <StayScorePanel />, photo: "/media/trust-score/step-1.jpg", alt: "A person at a building's gate at dusk, checking a phone." }].map(({ s, link, panel, photo, alt }, i) => (
        <section key={s.label} className="shell grid12 items-start gap-y-10 pb-[clamp(72px,10vw,168px)]">
          <div className={`relative flex min-h-[560px] items-center justify-center p-6 lg:sticky lg:top-24 lg:col-span-6 ${i ? "lg:order-2" : ""}`}>
            <Picture src={photo} alt={alt} sizes="(min-width: 1024px) 50vw, 100vw" className="!absolute inset-0" />
            <div aria-hidden="true" className="absolute inset-0 bg-black/30" />
            <Sx className="relative w-full max-w-[380px] [&_.panel]:w-full"><div role="img" aria-label={s.figure}>{panel}</div><p className="mt-3 text-center text-sm !text-white">Example</p></Sx>
          </div>
          <div className={`flex flex-col items-start gap-6 lg:col-span-5 ${i ? "" : "lg:col-start-8"}`}>
            <h2 className="t-h2">{s.title.join(" ")}</h2>
            <p className="t-lead text-dim">{s.lead}</p>
            <dl className="w-full border-b border-line">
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
          <h2 className="t-h2 max-w-[16em]">One account, both sides of the door</h2>
          <div className="mt-12 grid gap-x-[clamp(32px,6vw,100px)] gap-y-14 lg:grid-cols-2">
            {c.audiences.columns.map((col) => (
              <div key={col.label} className="flex flex-col gap-5">
                <h3 className="t-h3">{col.label}</h3>
                <ul className="list-none border-b border-line p-0">
                  {col.points.map((p) => <li key={p} className="t-body border-t border-line py-4 text-dim">{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <Sx className="mx-auto mt-16 max-w-[420px] [&_.panel]:w-full"><div role="img" aria-label="An example chat between a tenant and an owner, ending with a rental agreement ready to sign."><ChatPanel /></div></Sx>
        </div>
      </section>
      <Faq items={c.faq.items} />
      <Closing title={c.close.title} body="Browse homes across seven states, request a visit and talk to the owner directly." href={c.close.href} action={c.close.action} second={{ href: "/product/happenous", label: "See Happenous" }} />
    </>
  );
}

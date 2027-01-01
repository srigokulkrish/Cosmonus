import type { Metadata } from "next";
import { ActivityCard, Hx } from "@/components/happenous/Happenous";
import { CityStrip } from "@/components/happenous/CityStrip";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, Head, Read, Rows, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { CityMap } from "@/components/ui/CityMap";
import { Device } from "@/components/ui/Device";
import { Picture } from "@/components/ui/Picture";
import { ScreenTour } from "@/components/ui/ScreenTour";
import { happenousCities } from "@/content/cities";
import { happenous as c } from "@/content/products";
import { appJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { HAPPENOUS_PLAY } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product/happenous" });

export default function HappenousPage() {
  const faq = faqJsonLd(c.faq.items);
  return (
    <>
      <JsonLd data={appJsonLd({ type: "MobileApplication", name: "Happenous", description: c.meta.description, path: "/product/happenous", category: "SocialNetworkingApplication", os: "Android", url: "https://happenous.com", store: HAPPENOUS_PLAY })} />
      {faq && <JsonLd data={faq} />}

      {/* People first: one photograph comes out of the dark page, and the whole app stands over the person with their back to us. */}
      <header className="relative isolate overflow-hidden lg:flex lg:min-h-[max(640px,calc(100svh-72px-76px))] lg:items-center">
        <div className="relative z-10 flex flex-col items-start gap-6 px-[clamp(20px,4vw,60px)] pt-8 pb-10 lg:w-[56%] lg:gap-7 lg:py-14 min-[1560px]:pl-[calc((100vw-1560px)/2+60px)]">
          <Breadcrumbs trail={[{ name: "Products", path: "/product" }, { name: "Happenous", path: "/product/happenous" }]} />
          <h1 className="t-h1"><span className="sr-only">Happenous: </span>{c.hero.title.map((line, i) => <span key={line} className="block lg:whitespace-nowrap">{i > 0 && " "}{line}</span>)}</h1>
          <p className="t-lead max-w-[30ch] text-silver">Find what&apos;s happening near you, join the people doing it, and go.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={c.hero.primary.href}>{c.hero.primary.label}</ButtonLink>
            <TextLink {...c.hero.secondary} />
          </div>
          <p className="t-small text-silver">{c.hero.fine}</p>
        </div>
        <div className="relative h-[clamp(340px,92vw,620px)] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[30%] lg:-z-10 lg:h-auto">
          <Picture first src="/media/happenous/people/board-games.jpg" alt="Four friends round a wooden table, in the middle of a card game." sizes="(width >= 64rem) 75vw, 150vw" position="50% 40%" className="!absolute inset-0 !bg-transparent mask-t-from-75% lg:mask-t-from-100% lg:mask-l-from-45% lg:mask-l-to-100%" />
          <div className="absolute top-1/2 right-[max(4vw,15vw-135px)] -translate-y-1/2 max-lg:hidden"><Device first src="/media/app/happenous-happening.jpg" label={c.journey.steps[0].label} className="w-[230px] xl:w-[270px]" /></div>
        </div>
      </header>
      <div className="relative z-10"><CityStrip cities={happenousCities.map(([name]) => name)} /></div>

      <section className="shell sec grid12 gap-y-8">
        <Read text="Most plans don't fail because nobody wanted to go." className="t-side lg:col-span-4" />
        <div className="flex max-w-[46rem] flex-col gap-5 lg:col-span-8">
          <p className="t-lead">They fail because the friends who said “we should” never found the same Saturday. Meanwhile, a few kilometres away, somebody is already going.</p>
          <p className="t-body text-dim">Happenous puts those two people in the same place, and keeps them coming back to the board-game night, the photo walk or the Sunday ride they found there.</p>
        </div>
      </section>

      <section className="shell">
        <Head title={c.doing.title} lead="Pick a few interests when you start. There are about fifty, and any of them can be a plan." />
        <ul data-reveal="list" className="mt-[clamp(32px,4vw,56px)] grid list-none auto-rows-[clamp(200px,27vw,400px)] grid-cols-2 gap-3 p-0 lg:grid-cols-3">
          {c.doing.photos.map((f) => (
            <li key={f.src} className={`zoom group relative ${f.span}`}>
              <Picture src={`/media/happenous/people/${f.src}.jpg`} alt={f.alt} sizes={f.span.includes("col") ? "(width >= 64rem) 66vw, 100vw" : "(width >= 64rem) 33vw, (width >= 40rem) 50vw, 100vw"} position={f.position} className="h-full" />
              <p className="on-dark pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent px-5 pt-20 pb-4 text-[18px] sm:text-[21px] tracking-[-0.02em]">{f.title}{f.where && <span className="text-silver">, {f.where}</span>}</p>
            </li>
          ))}
        </ul>
        <p className="t-small mt-5 text-dim">{c.doing.note}</p>
      </section>

      <section id="how" className="shell sec">
        <h2 data-reveal="" className="t-h2 mb-[clamp(32px,4vw,56px)] max-w-[14em]">{c.journey.title}</h2>
        <ScreenTour steps={c.journey.steps} ground="bg-happenous" />
        <p className="t-small mt-5 text-dim">{c.journey.note}</p>
      </section>

      <section className="border-t border-line">
        <div className="shell sec">
          <h2 data-reveal="" className="t-h2">{c.people.title}</h2>
          <ul data-reveal="list" className="thirds mt-[clamp(32px,4vw,56px)] list-none gap-y-12 p-0">
            {c.people.items.map((i) => (
              <li key={i.title}>
                <div className="flex h-[460px] justify-center overflow-hidden rounded-[4px] bg-happenous pt-10"><Device src={i.src} label={i.label} className="w-[260px] self-start" /></div>
                <h3 className="t-h3 mt-5">{i.title}</h3>
                <p className="t-body mt-2 text-dim">{i.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* The intelligence in Happenous (owner, 2027-01-01). */}
      <section id="for-you" className="scroll-mt-16 border-t border-line">
        <div className="shell sec grid12 items-start gap-y-10">
          <div className="flex flex-col gap-5 lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="t-side">{c.forYou.title}</h2>
            <p className="t-body text-dim">{c.forYou.lead}</p>
            <Hx><ActivityCard a={c.forYou.example} /></Hx>
            <p className="t-small text-dim">{c.forYou.note}</p>
          </div>
          <div className="flex flex-col gap-8 lg:col-span-8">
            <Rows items={c.forYou.reasons} />
            <p className="t-body max-w-[46rem] text-dim">{c.forYou.people}</p>
          </div>
        </div>
      </section>

      <section id="safety" className="bg-bg-2">
        <div className="shell sec grid12 items-start gap-y-12">
          <div className="flex flex-col gap-6 lg:col-span-8 lg:pr-[8%]">
            <h2 className="t-h2">{c.safety.title.join(" ")}</h2>
            <p className="t-lead text-dim">{c.safety.lead}</p>
            <dl data-reveal="list" className="pairs border-b border-line">
              {c.safety.cards.map((i) => <div key={i.title} className="flex flex-col gap-1.5 border-t border-line py-5"><dt className="text-[19px] tracking-[-0.015em]">{i.title}</dt><dd className="t-body text-dim">{i.body}</dd></div>)}
              <div className="flex flex-col gap-1.5 border-t border-line py-5"><dt className="text-[19px] tracking-[-0.015em]">What a check-in does not prove</dt><dd className="t-body text-dim">{c.checkin.limit.body}</dd></div>
            </dl>
          </div>
          <div className="flex justify-center lg:sticky lg:top-24 lg:col-span-4 lg:justify-start"><Device src="/media/app/happenous-safety.jpg" label="Happenous's Safety screen: in danger, call 112 first. Block or report someone from their profile, a message or a Moment." className="w-[280px] lg:w-[310px]" /></div>
        </div>
      </section>

      <section id="cities" className="shell sec">
        <Head title="Where it is happening" lead="Happenous is open in twenty cities. iPhone is coming soon." link={{ href: c.hero.primary.href, label: "Get it on Google Play" }} />
        <div className="mt-[clamp(32px,4vw,56px)]"><CityMap tone="var(--dot-happenous)" groups={[{ cities: happenousCities }]} named={{ "Delhi NCR": "right", Mumbai: "left", Kolkata: "right", Chennai: "right", Bengaluru: "left", Hyderabad: "right", Guwahati: "left", Ahmedabad: "right", Kochi: "left" }} /></div>
      </section>
      <Faq items={c.faq.items} />
      <Closing scene="meet" title={c.close.loud.join(" ")} body={c.close.body} href={c.close.href} action={c.close.action} second={{ href: "/product/stayonmap", label: "See StayOnMap" }} />
    </>
  );
}

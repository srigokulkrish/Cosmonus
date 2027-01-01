import type { Metadata } from "next";
import { ActivityCard, CheckInDemo, Phone, HostDemo, Hx, hxScope, SceneTile, stepScreens } from "@/components/happenous/Happenous";
import { CityStrip } from "@/components/happenous/CityStrip";
import { Around } from "@/components/happenous/Around";
import { PhoneDemo } from "@/components/happenous/PhoneDemo";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, Head, Read, Rows, Side, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { happenous as c } from "@/content/products";
import { appJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { HAPPENOUS_PLAY } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product/happenous" });

const cities = "Chennai, Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pondicherry, Pune, Kolkata, Ahmedabad, Jaipur, Kochi, Coimbatore, Chandigarh, Lucknow, Indore, Goa, Surat, Nagpur, Bhubaneswar, Guwahati".split(", ");

export default function HappenousPage() {
  const faq = faqJsonLd(c.faq.items);
  return (
    <>
      <JsonLd data={appJsonLd({ type: "MobileApplication", name: "Happenous", description: c.meta.description, path: "/product/happenous", category: "SocialNetworkingApplication", os: "Android", url: "https://happenous.com", store: HAPPENOUS_PLAY })} />
      {faq && <JsonLd data={faq} />}

      <header className="relative isolate overflow-hidden bg-happenous">
        <Picture first src="/media/happenous/card-activities.jpg" alt="" sizes="100vw" position="62% 70%" className="!absolute inset-0 -z-10" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-black/70 lg:bg-transparent lg:bg-linear-to-r lg:from-black/85 lg:via-black/55 lg:to-black/15" />
        <div className="shell grid12 min-h-[calc(100svh-72px-84px)] items-center gap-y-12 py-14">
          <div className="flex flex-col items-start gap-7 lg:col-span-8">
            <Breadcrumbs trail={[{ name: "Products", path: "/product" }, { name: "Happenous", path: "/product/happenous" }]} />
            <h1 className="t-display"><span className="sr-only">Happenous: </span>{c.hero.title.join(" ")}</h1>
            <p className="t-lead max-w-[32ch]">Find what&apos;s happening near you, join the people doing it, and go.</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={c.hero.primary.href}>{c.hero.primary.label}</ButtonLink>
              <TextLink {...c.hero.secondary} />
            </div>
            <p className="t-small text-silver">{c.hero.fine}</p>
          </div>
          <Hx className="flex justify-center lg:col-span-4 xl:justify-start"><div role="img" aria-label={c.hero.figure} className="relative"><Phone /><Around /></div></Hx>
        </div>
      </header>
      <CityStrip cities={cities} />

      <section className="shell sec grid12 gap-y-8">
        <Read text="Most plans don't fail because nobody wanted to go." className="t-side lg:col-span-4" />
        <div className="flex max-w-[46rem] flex-col gap-5 lg:col-span-8">
          <p className="t-lead">They fail because the friends who said “we should” never found the same Saturday. Meanwhile, a few kilometres away, somebody is already going.</p>
          <p className="t-body text-dim">Happenous puts those two people in the same place, and keeps them coming back to the run, the board-game night or the Sunday ride they found there.</p>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell sec">
          <Head title="What people are doing" lead={c.happening.lead} />
          <Hx className="thirds mt-12 gap-y-5">{c.happening.examples.map((a) => <ActivityCard key={a.title} a={a} />)}</Hx>
          <p className="t-small mt-5 text-dim">{c.happening.note}</p>
          <p className="t-h3 mt-12 max-w-[34em] text-dim">{c.happening.categories.map((k) => k.name).join(", ")} <span className="text-fg">{c.happening.more}.</span></p>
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

      <section id="how" className="shell pb-[clamp(60px,7.5vw,120px)]">
        <h2 className="t-h2">{c.how.title.join(" ")}</h2>
        <PhoneDemo scope={hxScope} className="mt-12" steps={c.how.steps} screens={c.how.steps.map((s, i) => ({ label: s.label, art: stepScreens[i] }))} />
      </section>

      <section className="bg-bg-2">
        <div className="shell sec grid12 items-start gap-y-12">
          <div className="flex flex-col gap-7 lg:col-span-8 lg:pr-[8%]">
            <h2 className="t-h2">{c.checkin.title.join(" ")}</h2>
            <p className="t-lead text-dim">{c.checkin.lead}</p>
            <dl className="border-b border-line">
              {c.checkin.facts.map((f) => (
                <div key={f.title} className="grid gap-x-6 gap-y-1 border-t border-line py-4 sm:grid-cols-[130px_1fr]"><dt>{f.title}</dt><dd className="t-body text-dim">{f.body}</dd></div>
              ))}
            </dl>
            <p className="t-body"><strong className="font-medium">{c.checkin.limit.strong}</strong> <span className="text-dim">{c.checkin.limit.body}</span></p>
          </div>
          <div className="lg:sticky lg:top-24 lg:col-span-4"><CheckInDemo label={c.checkin.figure} /><p className="t-small mt-4 text-dim">{c.checkin.under}</p></div>
        </div>
      </section>

      <section className="shell sec grid12 items-center gap-y-12">
        <div className="lg:col-span-8"><HostDemo label={c.host.figure} /></div>
        <div className="flex flex-col gap-5 lg:col-span-4">
          <h2 className="t-side">{c.host.title.join(" ")}</h2>
          <p className="t-lead text-dim">{c.host.lead}</p>
          <ul className="list-none border-b border-line p-0">{c.host.points.map((p) => <li key={p} className="t-body border-t border-line py-4 text-dim">{p}</li>)}</ul>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell sec">
          <Side title={c.safety.title.join(" ")} lead={c.safety.lead}><ul data-reveal="list" className="pairs list-none gap-y-10 p-0">
            {c.safety.cards.map((s) => (
              <li key={s.title} className="flex flex-col gap-4">
                <Hx><SceneTile scene={s.scene} colour={s.colour} size="sm" label={s.label} /></Hx>
                <h3 className="t-h3">{s.title}</h3>
                <p className="t-body text-dim">{s.body}</p>
              </li>
            ))}
          </ul></Side>
        </div>
      </section>

      <Faq items={c.faq.items} />
      <Closing scene="run" title={c.close.loud.join(" ")} body={c.close.body} href={c.close.href} action={c.close.action} second={{ href: "/product/stayonmap", label: "See StayOnMap" }} />
    </>
  );
}

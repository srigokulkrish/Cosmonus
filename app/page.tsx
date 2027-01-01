import type { Metadata } from "next";
import Link from "next/link";
import { City } from "@/components/home/City";
import { HappenousWorld } from "@/components/happenous/Happenous";
import { DrawnMap, Example, ListingCard, Sx } from "@/components/stayonmap/StayOnMap";
import { Gallery } from "@/components/studio/Gallery";
import { selected } from "@/components/studio/works";
import { Head, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { AgentStage } from "@/components/voice-agent/AgentStage";
import { home as c } from "@/content/home";
import { happenous, stayonmap } from "@/content/products";
import { notes } from "@/content/research";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { happenousOnPlay, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

function Facts({ items }: { items: string[][] }) {
  return (
    <dl className="w-full border-b border-line">
      {items.map(([k, v]) => (
        <div key={k} className="t-small grid grid-cols-[72px_1fr] gap-4 border-t border-line py-3">
          <dt className="text-dim">{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-72px)] flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <City />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-bg from-8% to-transparent" />
        </div>
        <div className="shell grid12 pointer-events-none items-end gap-y-8 pb-[clamp(36px,5vw,72px)]">
          <h1 className="t-display metal max-w-[9em] lg:col-span-8">Building <span className="whitespace-nowrap">Real-World</span> Intelligence.</h1>
          <div className="pointer-events-auto flex flex-col items-start gap-7 lg:col-span-4 lg:pb-2">
            <p className="t-lead text-silver">{c.hero.lead}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="#products">Explore our work</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">Talk to us</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-label="What Cosmonus does" className="border-y border-line">
        <ul className="shell grid list-none md:grid-cols-3">
          {c.divisions.map((d) => (
            <li key={d.name} className="border-line max-md:border-t max-md:first:border-t-0 md:border-l md:first:border-l-0">
              <Link href={d.href} className={`group flex h-full flex-col gap-3 py-9 md:px-8 md:py-12 ${d.name === "Products" ? "md:pl-0" : ""}`}>
                <h2 className="t-h3 link">{d.name}</h2>
                <p className="t-body max-w-[36ch] text-dim">{d.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="products" className="sec-t">
        <div className="shell">
          <Head title={c.products.title} lead={c.products.lead} link={{ href: "/product", label: "Compare the two" }} />
        </div>
        <article className="shell grid12 mt-[clamp(44px,6vw,88px)] items-end gap-y-8">
          <div className="arrive lg:col-span-8">
            <Sx className="relative h-[clamp(420px,46vw,680px)] overflow-hidden [&_.sx-map]:h-full [&_.sx-map]:rounded-none">
              <div role="img" aria-label={stayonmap.hero.figure} className="h-full">
                <DrawnMap me={{ x: 46, y: 52 }} />
                <div className="absolute right-5 bottom-5 z-[4] hidden w-[280px] lg:block lg:right-8 lg:bottom-8" aria-hidden="true">
                  <ListingCard />
                </div>
                <Example>Example listings</Example>
              </div>
            </Sx>
          </div>
          <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:pl-4">
            <p className="text-dim">StayOnMap</p>
            <h3 className="t-h2 !text-[clamp(30px,3vw,46px)]">{c.products.stayonmap.title}</h3>
            <p className="t-body text-dim">{c.products.stayonmap.body}</p>
            <Facts items={c.products.stayonmap.facts} />
            <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href="https://www.stayonmap.com">Open StayOnMap</ButtonLink>
              <TextLink href="/product/stayonmap" label="How it works" />
            </div>
          </div>
        </article>
        <article className="shell grid12 mt-[clamp(64px,8vw,128px)] items-end gap-y-8">
          <div className="relative flex justify-center overflow-hidden py-10 lg:order-2 lg:col-span-8">
            <Picture src="/media/home/product-happenous.jpg" alt="Friends playing football in a park at sunset." sizes="(min-width: 1024px) 66vw, 100vw" className="arrive !absolute inset-0" />
            <div aria-hidden="true" className="absolute inset-0 bg-black/25" />
            <div className="relative w-full max-w-[540px] scale-[0.88]"><HappenousWorld label={happenous.hero.figure} bare /></div>
          </div>
          <div className="flex flex-col items-start gap-5 lg:order-1 lg:col-span-4 lg:pr-4">
            <p className="text-dim">Happenous</p>
            <h3 className="t-h2 !text-[clamp(30px,3vw,46px)]">{c.products.happenous.title}</h3>
            <p className="t-body text-dim">{c.products.happenous.body}</p>
            <Facts items={c.products.happenous.facts} />
            <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
              <ButtonLink href={happenousOnPlay("home-card")}>Get it on Google Play</ButtonLink>
              <TextLink href="/product/happenous" label="How it works" />
            </div>
          </div>
        </article>
      </section>

      <section className="shell sec">
        <Head title={c.services.title} lead={c.services.lead} link={{ href: "/services", label: "All services" }} />
        <div className="mt-[clamp(44px,6vw,88px)] border-b border-line">
          {services.map((s) => (
            <article key={s.id} className="grid12 gap-y-6 border-t border-line py-10 lg:py-14">
              <h3 className="lg:col-span-4">
                <Link href={s.href} className="link text-[clamp(34px,3.6vw,56px)] leading-none tracking-[-0.04em]">{s.name}</Link>
              </h3>
              <div className="flex flex-col gap-4 lg:col-span-4">
                <p className="t-lead">{s.line}</p>
                <ul className="list-none p-0 text-dim">
                  {s.offerings.map((o) => <li key={o.name} className="py-0.5">{o.name}</li>)}
                </ul>
              </div>
              <div className="flex flex-col gap-2 lg:col-span-3 lg:col-start-10">
                <p className="t-small text-dim">For example, in <Link href={s.example.href} className="link text-fg">{s.example.name}</Link></p>
                <p className="t-body">{s.example.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="relative isolate flex min-h-[92svh] items-end overflow-hidden">
          <Film src="/media/studio/banner.mp4" poster="/media/studio/poster.avif" label="A rally car sliding around the bowl of a concrete skate park" className="!absolute inset-0 -z-10" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-bg via-black/35 to-transparent" />
          <div className="shell grid12 pointer-events-none items-end gap-y-6 pt-40 pb-16">
            <h2 className="t-display lg:col-span-8">{c.studio.title}</h2>
            <div className="pointer-events-auto flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
              <p className="t-lead">{c.studio.lead}</p>
              <ButtonLink href="/studio">Visit the Studio</ButtonLink>
            </div>
          </div>
        </div>
        <div className="pt-10 lg:pt-14"><Gallery items={selected} label="Selected Studio work" /></div>
      </section>

      <AgentStage />

      <section className="shell sec">
        <Head title={c.research.title} lead={c.research.lead} link={{ href: "/company/research", label: "All research" }} />
        <ul className="mt-[clamp(40px,5vw,72px)] list-none border-b border-line p-0">
          {notes.filter((n) => n.kind !== "Company news").map((n) => (
            <li key={n.slug}>
              <Link href={`/company/research/${n.slug}`} className="group grid items-center gap-x-8 gap-y-4 border-t border-line py-6 sm:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr_200px]">
                <Picture src={n.cover.image} alt="" ratio="3 / 2" mono sizes="240px" />
                <div className="flex flex-col gap-2">
                  <h3 className="t-h3 link">{n.title}</h3>
                  <p className="t-body max-w-[60ch] text-dim">{n.summary}</p>
                </div>
                <p className="t-small text-dim max-lg:hidden"><span className="block text-fg">{n.status}</span>{n.kind}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell grid12 items-center gap-y-10 pb-[clamp(72px,10vw,168px)]">
        <Picture src="/media/home/band-careers.jpg" alt="People working around a table covered in maps, by a window over the city." ratio="4 / 3" mono sizes="(min-width: 1024px) 58vw, 100vw" className="arrive lg:col-span-7" />
        <div className="flex flex-col items-start gap-6 lg:col-span-4 lg:col-start-9">
          <h2 className="t-h2">{c.careers.title}</h2>
          <p className="t-body text-dim">{c.careers.body}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/contact?topic=careers" variant="secondary">{c.careers.action}</ButtonLink>
            <TextLink href="/company/careers" label="How we work" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell sec">
          <h2 className="t-display metal max-w-[9em]">{c.contact.title}</h2>
          <ul className="mt-[clamp(44px,6vw,88px)] grid list-none gap-x-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {c.contact.options.map((o) => (
              <li key={o.topic}>
                <Link href={`/contact?topic=${o.topic}`} className="group flex h-full flex-col gap-2 border-t border-edge py-6 transition-colors duration-200 hover:border-fg">
                  <span className="t-h3 link">{o.title}</span>
                  <span className="t-body text-dim">{o.body}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { City } from "@/components/home/City";
import { Hx, Phone } from "@/components/happenous/Happenous";
import { DrawnMap, ListingCard, Sx } from "@/components/stayonmap/StayOnMap";
import { Gallery } from "@/components/studio/Gallery";
import { selected } from "@/components/studio/works";
import { Head, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { AgentCard } from "@/components/voice-agent/AgentCard";
import { home as c } from "@/content/home";
import { services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";
import { happenousOnPlay, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ description: site.description, path: "/" });

/** One product: its picture, what it is, and where to go. Three rows, shared with the cards beside it. */
function ProductCard({ name, body, facts, art, children }: { name: string; body: string; facts: string; art: ReactNode; children: ReactNode }) {
  return (
    <article className="grid overflow-hidden rounded-[4px] bg-bg-2 lg:row-span-3 lg:grid-rows-subgrid">
      <div className="relative h-(--card-art) overflow-hidden">{art}</div>
      <div className="flex flex-col gap-3 p-6 lg:p-7">
        <h3 className="t-side">{name}</h3>
        <p className="t-body text-dim">{body}</p>
      </div>
      <div className="flex flex-col gap-3 p-6 pt-0 lg:p-7 lg:pt-0">
        <div className="flex min-h-14 flex-wrap items-center gap-x-5 gap-y-2">{children}</div>
        <p className="text-sm leading-[1.5] text-dim">{facts}</p>
      </div>
    </article>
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
        <div className="shell grid12 pointer-events-none items-end gap-y-8 pb-[clamp(36px,5vw,72px)] max-sm:pb-24">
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
        <ul className="shell thirds list-none max-lg:divide-y max-lg:divide-line">
          {c.divisions.map((d) => (
            <li key={d.name}>
              <Link href={d.href} className="group flex h-full flex-col gap-3 py-8 lg:py-10">
                <h2 className="t-h3 link">{d.name}</h2>
                <p className="t-body max-w-[40ch] text-dim">{d.body}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="products" className="shell sec-t">
        <Head title={c.products.title} lead={c.products.lead} />
        <div className="thirds mt-[clamp(32px,4vw,56px)] gap-y-5 [--card-art:clamp(340px,33vw,500px)] lg:grid-rows-[auto_1fr_auto]">
          <ProductCard
            name={c.products.stayonmap.title}
            body={c.products.stayonmap.body}
            facts={c.products.stayonmap.facts}
            art={
              <Sx className="h-full [&_.card]:!w-full [&_.card]:!max-w-none [&_.ph]:!hidden [&_.sx-map]:!h-full">
                <div role="img" aria-label="StayOnMap, simplified: homes on a city map with the rent on each pin, and one example flat at ₹24,000 a month." className="h-full">
                  <DrawnMap
                    pins={[{ x: 27, y: 20, type: "apartment", label: "₹18K · 2BHK" }, { x: 72, y: 15, type: "pg", label: "₹8.5K" }, { x: 60, y: 45, type: "apartment", label: "₹24K · 3BHK", sel: true }, { x: 22, y: 52, type: "house", label: "₹32K" }]}
                    clusters={[{ x: 82, y: 32, count: 5 }]}
                  />
                  <div className="absolute inset-x-5 bottom-5 z-[4]" aria-hidden="true"><ListingCard /></div>
                  <span className="example !top-3 !bottom-auto !left-3">Example</span>
                </div>
              </Sx>
            }
          >
            <ButtonLink href="https://www.stayonmap.com">Open StayOnMap</ButtonLink>
            <TextLink href="/product/stayonmap" label="How it works" />
          </ProductCard>
          <ProductCard
            name={c.products.happenous.title}
            body={c.products.happenous.body}
            facts={c.products.happenous.facts}
            art={
              <>
                <Picture src="/media/home/product-happenous.jpg" alt="" sizes="(min-width: 1024px) 33vw, 100vw" className="!absolute inset-0" />
                <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
                {/* The phone stands at the bottom edge, its lower half out of frame. */}
                <Hx className="absolute inset-x-0 top-[9%] flex justify-center"><div role="img" aria-label="The Happenous app, simplified: activities happening nearby, such as a sunrise run and badminton doubles."><Phone /></div></Hx>
              </>
            }
          >
            <ButtonLink href={happenousOnPlay("home-card")}>Get it on Google Play</ButtonLink>
            <TextLink href="/product/happenous" label="How it works" />
          </ProductCard>
          <AgentCard />
        </div>
      </section>

      <section className="shell sec">
        <Head title={c.services.title} lead={c.services.lead} link={{ href: "/services", label: "All services" }} />
        <div className="mt-[clamp(32px,4vw,56px)] border-b border-line">
          {services.map((s) => (
            <article key={s.id} className="grid12 gap-y-6 border-t border-line py-8 lg:py-10">
              <h3 className="lg:col-span-4">
                <Link href={s.href} className="link t-side">{s.name}</Link>
              </h3>
              <div className="flex flex-col gap-4 lg:col-span-4">
                <p className="t-lead">{s.line}</p>
                <ul className="list-none p-0 text-dim">
                  {s.offerings.map((o) => <li key={o.name} className="py-0.5">{o.name}</li>)}
                </ul>
              </div>
              <div className="flex flex-col gap-2 lg:col-span-4">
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

      <section className="shell sec grid12 items-end gap-y-8">
        <Picture src="/media/home/band-careers.jpg" alt="People working around a table covered in maps, by a window over the city." ratio="16 / 10" mono sizes="(min-width: 1024px) 66vw, 100vw" className="arrive lg:col-span-8" />
        <div className="flex flex-col items-start gap-5 lg:col-span-4">
          <h2 className="t-side">{c.careers.title}</h2>
          <p className="t-body text-dim">{c.careers.body}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/contact?topic=careers" variant="secondary">{c.careers.action}</ButtonLink>
            <TextLink href="/company/careers" label="How we work" />
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="shell sec">
          <h2 className="t-h1 metal">{c.contact.title}</h2>
          <div className="grid12 mt-[clamp(32px,4vw,56px)] gap-y-6">
            <p className="t-body lg:col-span-4">
              <span className="block text-dim">Write to us directly</span>
              <a href={`mailto:${site.contactEmail}`} className="link inline-flex min-h-11 items-center t-h3">{site.contactEmail}</a>
            </p>
          <ul className="pairs list-none p-0 lg:col-span-8">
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
        </div>
      </section>
    </>
  );
}

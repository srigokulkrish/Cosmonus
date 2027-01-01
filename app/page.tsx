import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Scene } from "@/components/scenes/Scene";
import { Divisions } from "@/components/home/Divisions";
import { SolutionsArt } from "@/components/solutions/Art";
import { DrawnMap, ListingCard, Sx } from "@/components/stayonmap/StayOnMap";
import { Gallery } from "@/components/studio/Gallery";
import { selected } from "@/components/studio/works";
import { Head, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Device } from "@/components/ui/Device";
import { Film } from "@/components/ui/Film";
import { Picture } from "@/components/ui/Picture";
import { AgentCard } from "@/components/voice-agent/AgentCard";
import { home as c } from "@/content/home";
import { solutions } from "@/content/solutions";
import { photos } from "@/content/studio";
import { pageMetadata } from "@/lib/seo";
import { happenousOnPlay, site, stayOnMap } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ description: c.meta.description, path: "/" });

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

/** Each shows what its name means: our two apps, the working side of a product, and the Studio's own photographer. */
const divisionArt: Record<string, ReactNode> = {
  Products: (
    <div className="grid h-full grid-rows-2">
      <Sx className="h-full overflow-hidden [&_.sx-map]:!h-full"><DrawnMap pins={[{ x: 22, y: 30, type: "apartment", label: "₹18K · 2BHK" }, { x: 52, y: 58, type: "apartment", label: "₹24K · 3BHK", sel: true }, { x: 80, y: 34, type: "house", label: "₹32K" }]} clusters={[]} /></Sx>
      <div className="relative h-full overflow-hidden bg-happenous"><div className="absolute inset-x-0 top-8 flex justify-center"><Device src="/media/app/happenous-an-activity.jpg" label="The Happenous app: a pottery class for beginners, with a Request to join button." className="w-[250px]" /></div></div>
    </div>
  ),
  Solutions: <SolutionsArt />,
  Studio: <Picture src={photos.photographer.src} alt="" sizes="(width >= 64rem) 42vw, 100vw" position="42% 50%" className="h-full" />,
};

export default function HomePage() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-72px)] flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Scene />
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

      <section id="products" className="shell sec-t">
        <Head title={c.products.title} lead={c.products.lead} />
        <div data-reveal="list" className="thirds mt-[clamp(32px,4vw,56px)] gap-y-5 [--card-art:clamp(340px,33vw,500px)] lg:grid-rows-[auto_1fr_auto]">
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
            <ButtonLink href={stayOnMap("home-card")}>Open StayOnMap</ButtonLink>
            <TextLink href="/product/stayonmap" label="How it works" />
          </ProductCard>
          <ProductCard
            name={c.products.happenous.title}
            body={c.products.happenous.body}
            facts={c.products.happenous.facts}
            art={
              <div className="h-full bg-happenous">
                <Picture src="/media/happenous/people/cafe-crew.jpg" alt="" sizes="(width >= 64rem) 33vw, 100vw" position="50% 78%" className="h-full" />
                <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
                {/* The phone stands at the bottom edge, its lower half out of frame. */}
                <div className="absolute inset-x-0 top-[16%] flex justify-center"><Device src="/media/app/happenous-happening.jpg" label="The Happenous app: an evening ride and a Saturday book swap near Chennai." className="w-[250px]" /></div>
              </div>
            }
          >
            <ButtonLink href={happenousOnPlay("home-card")}>Get it on Google Play</ButtonLink>
            <TextLink href="/product/happenous" label="How it works" />
          </ProductCard>
          <AgentCard />
        </div>
      </section>

      <section aria-label="What Cosmonus does" className="shell sec-t">
        <Divisions items={c.divisions.map((d) => ({ ...d, art: divisionArt[d.name] }))} />
      </section>

      <section className="shell sec">
        <Head title={c.solutions.title} lead={c.solutions.lead} link={{ href: "/solutions", label: "All solutions" }} />
        <div data-reveal="list" className="mt-[clamp(32px,4vw,56px)] border-b border-line">
          {solutions.map((s) => (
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
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-bg via-black/35 to-transparent" />
          <div className="shell grid12 pointer-events-none items-end gap-y-6 pt-40 pb-16">
            <h2 data-reveal="" className="t-display lg:col-span-8">{c.studio.title}</h2>
            <div className="pointer-events-auto flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
              <p className="t-lead">{c.studio.lead}</p>
              <ButtonLink href="/studio">Visit the Studio</ButtonLink>
            </div>
          </div>
        </div>
        <div className="pt-10 lg:pt-14"><Gallery items={selected} label="Selected Studio work" /></div>
      </section>

      <section className="shell sec grid12 items-end gap-y-6">
        <h2 data-reveal="" className="t-h1 metal lg:col-span-8">{c.careers.title}</h2>
        <div className="flex flex-col items-start gap-5 lg:col-span-4">
          <p className="t-body text-dim">{c.careers.body}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href="/contact?topic=careers" variant="secondary">{c.careers.action}</ButtonLink>
            <TextLink href="/company/careers" label="How we work" />
          </div>
        </div>
      </section>

      {/* The page ends where it began: the same city, built as you arrive. */}
      <section className="relative isolate flex min-h-[96svh] items-end overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Scene arrive />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-bg to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] bg-linear-to-t from-bg from-15% via-bg/80 via-60% to-transparent" />
        </div>
        <div className="shell grid12 pointer-events-none items-end gap-y-8 pb-[clamp(36px,5vw,72px)] max-sm:pb-24">
          <h2 data-reveal="" className="t-display metal lg:col-span-8">{c.contact.title}</h2>
          <div className="pointer-events-auto flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
            <p className="t-lead text-silver">{c.contact.lead}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={c.contact.project.href}>{c.contact.project.label}</ButtonLink>
              <ButtonLink href={c.contact.studio.href} variant="secondary">{c.contact.studio.label}</ButtonLink>
            </div>
            <a href={`mailto:${site.contactEmail}`} className="link inline-flex min-h-11 items-center">{site.contactEmail}</a>
          </div>
        </div>
      </section>
    </>
  );
}

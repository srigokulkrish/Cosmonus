import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Rows, Side, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Device } from "@/components/ui/Device";
import { Picture } from "@/components/ui/Picture";
import { happenous, productsPage as c, stayonmap } from "@/content/products";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { happenousOnPlay, stayOnMap } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product" });

type Product = { line: string; where: string; points: { title: string; body: string }[] };
const Points = ({ items }: { items: Product["points"] }) => (
  <dl data-reveal="list" className="thirds gap-y-6">
    {items.map((i) => <div key={i.title} className="border-t border-fg/25 pt-4"><dt className="text-[19px] tracking-[-0.015em]">{i.title}</dt><dd className="t-body mt-1 text-silver">{i.body}</dd></div>)}
  </dl>
);
const Words = ({ name, href, product, children, className = "" }: { name: string; href: string; product: Product; children: ReactNode; className?: string }) => (
  <div className={`flex flex-col items-start gap-6 ${className}`}>
    <h2 className="t-display"><Link href={href}>{name}</Link></h2>
    <p className="t-h3 max-w-[22em]">{product.line}</p>
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">{children}<TextLink href={href} label={`About ${name}`} /></div>
    <p className="t-body max-w-[34em] text-silver">{product.where}</p>
  </div>
);

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/product" }])} />
      <PageTitle title={c.title} lead={c.lead} />

      {/* StayOnMap stands on its map. */}
      <section aria-label="StayOnMap" className="relative isolate overflow-hidden bg-stayonmap">
        <Image src="/media/maps/chennai.webp" alt="" fill preload quality={85} sizes="(width >= 64rem) 100vw, 250vw" className="turn -z-10 object-cover object-[70%_50%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-stayonmap via-stayonmap/80 to-stayonmap/20 max-lg:bg-stayonmap/70" />
        <div className="shell grid12 items-center gap-y-12 pt-[clamp(56px,6vw,96px)]">
          <Words name="StayOnMap" href="/product/stayonmap" product={c.stayonmap} className="lg:col-span-8"><ButtonLink href={stayOnMap("product-index")}>Open StayOnMap</ButtonLink></Words>
          <div className="flex justify-center lg:col-span-4 lg:justify-start"><Device first src="/media/app/stayonmap-home.jpg" label={stayonmap.journey.steps[1].label} className="w-[270px] lg:w-[300px]" /></div>
          <div className="pb-10 lg:col-span-12"><Points items={c.stayonmap.points} /></div>
        </div>
        <p className="shell pb-5 text-right text-[12px] text-dim">South Chennai. © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap contributors</a></p>
      </section>

      {/* Happenous stands on people. */}
      <section aria-label="Happenous" className="bg-happenous">
        <div className="relative">
          <Picture src="/media/happenous/people/after-ride.jpg" alt="Friends sitting round a table outside a thatched snack shop by the beach, talking." sizes="100vw" position="30% 78%" className="h-[clamp(420px,62vw,880px)]" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-happenous to-transparent" />
        </div>
        <div className="shell grid12 relative gap-y-12 pb-[clamp(56px,6vw,96px)] max-lg:-mt-16 lg:-mt-28">
          <Words name="Happenous" href="/product/happenous" product={c.happenous} className="lg:col-span-8"><ButtonLink href={happenousOnPlay("product-index")}>Get it on Google Play</ButtonLink></Words>
          <div className="flex justify-center lg:col-span-4 lg:-mt-[300px] lg:justify-start"><Device src="/media/app/happenous-happening.jpg" label={happenous.journey.steps[0].label} className="w-[270px] lg:w-[300px]" /></div>
          <div className="lg:col-span-12"><Points items={c.happenous.points} /></div>
        </div>
      </section>

      <section className="shell sec"><Side title={c.shared.title}><Rows items={c.shared.items} /></Side></section>
      <Closing scene="both" title="Questions about our products?" href="/contact?topic=support" action="Ask the team" second={{ href: "/company/research", label: "Read the research behind them" }} />
    </>
  );
}

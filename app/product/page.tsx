import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { CheckInDemo, Hx, Phone } from "@/components/happenous/Happenous";
import { DrawnMap, StayScorePanel, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, PageTitle, Rows, Side, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { home } from "@/content/home";
import { productsPage as c } from "@/content/products";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { happenousOnPlay, stayOnMap } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product" });

/** The map and the score on it: the two things StayOnMap is for. The panel joins once the card is wide enough. */
function StayOnMapArt() {
  return (
    <Sx className="h-full [&_.sx-map]:!h-full">
      <div role="img" aria-label="StayOnMap, simplified: homes on a city map with the rent on each pin, beside one home's StayScore of 4.4 out of 5." className="h-full">
        <div className="h-full @min-[600px]:hidden">
          <DrawnMap
            pins={[{ x: 26, y: 26, type: "apartment", label: "₹18K · 2BHK" }, { x: 72, y: 20, type: "pg", label: "₹8.5K" }, { x: 58, y: 50, type: "apartment", label: "₹24K · 3BHK", sel: true }, { x: 24, y: 66, type: "house", label: "₹32K" }, { x: 70, y: 84, type: "commercial", label: "₹45K" }]}
            clusters={[{ x: 82, y: 36, count: 5 }]}
          />
        </div>
        <div className="hidden h-full @min-[600px]:block">
          <DrawnMap
            pins={[{ x: 14, y: 30, type: "apartment", label: "₹18K · 2BHK" }, { x: 36, y: 18, type: "pg", label: "₹8.5K" }, { x: 34, y: 47, type: "apartment", label: "₹24K · 3BHK", sel: true }, { x: 13, y: 62, type: "house", label: "₹32K" }, { x: 35, y: 80, type: "commercial", label: "₹45K" }]}
            clusters={[{ x: 14, y: 84, count: 3 }]}
          />
          <div aria-hidden="true" className="absolute inset-y-0 right-7 z-[4] flex w-[300px] items-center"><StayScorePanel /></div>
        </div>
        <span className="example !top-3 !bottom-auto !left-3">Example</span>
      </div>
    </Sx>
  );
}

/** Finding an activity, then turning up to it. The check-in joins once the card is wide enough. */
function HappenousArt() {
  return (
    <div className="relative h-full bg-happenous">
      <Hx className="absolute inset-x-0 top-9 flex justify-center @min-[600px]:inset-x-auto @min-[600px]:left-7">
        <div role="img" aria-label="The Happenous app, simplified: activities happening nearby, such as a sunrise run and badminton doubles."><Phone /></div>
      </Hx>
      <div className="absolute inset-y-0 right-6 hidden w-[370px] items-center [zoom:0.78] @min-[600px]:flex"><CheckInDemo label="Checking in to an activity with the Host's six-character code." /></div>
    </div>
  );
}

const pair = [
  { name: "StayOnMap", href: "/product/stayonmap", ...home.products.stayonmap, art: <StayOnMapArt />, out: stayOnMap("product-index"), action: "Open StayOnMap" },
  { name: "Happenous", href: "/product/happenous", ...home.products.happenous, art: <HappenousArt />, out: happenousOnPlay("product-index"), action: "Get it on Google Play" },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/product" }])} />
      <PageTitle title={c.title} lead={c.lead} />
      {/* The products themselves, drawn: no scenes, no photographs (owner, 2027-01-01). */}
      <section aria-label="The two products" className="shell pairs gap-y-5">
        {pair.map((p) => (
          <article key={p.name} className="flex flex-col overflow-hidden rounded-[4px] bg-bg-2">
            <div className="@container relative h-[clamp(400px,36vw,540px)] overflow-hidden">{p.art}</div>
            <div className="flex flex-1 flex-col items-start gap-4 p-6 lg:p-9">
              <h2 className="t-h2"><Link href={p.href}>{p.name}</Link></h2>
              <p className="t-lead max-w-[44ch] text-dim">{p.body}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-3">
                <ButtonLink href={p.out}>{p.action}</ButtonLink>
                <TextLink href={p.href} label={`About ${p.name}`} />
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="shell sec">
        <h2 className="t-h2 mb-10">{c.compare.title}</h2>
        <table aria-label="StayOnMap and Happenous compared" className="w-full table-fixed border-b border-line text-left text-[15px] lg:text-[17px]">
            <thead>
              <tr>
                <td className="w-[28%] lg:w-[calc((100%+var(--gut))/3)]" />
                {c.compare.columns.map((n) => <th key={n} scope="col" className="t-h3 pr-3 pb-5 max-sm:!text-[17px] lg:w-[calc((100%+var(--gut))/3)] lg:pr-6">{n}</th>)}
              </tr>
            </thead>
            <tbody>
              {c.compare.rows.map(([k, a, b]) => (
                <tr key={k} className="border-t border-line align-top">
                  <th scope="row" className="py-5 pr-3 font-normal lg:pr-6 text-dim">{k}</th>
                  <td className="py-5 pr-3 lg:pr-6">{a}</td>
                  <td className="py-5">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
      </section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]"><Side title={c.shared.title}><Rows items={c.shared.items} /></Side></section>
      <Closing scene="both" title="Questions about our products?" href="/contact?topic=support" action="Ask the team" second={{ href: "/company/research", label: "Read the research behind them" }} />
    </>
  );
}

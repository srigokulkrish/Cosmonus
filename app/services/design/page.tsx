import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Offerings } from "@/components/services/Offerings";
import { DrawnMap, ListingCard, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, Head, PageTitle, Rows } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { designPage as c, getService, servicesPage } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const s = getService("design");
export const metadata: Metadata = pageMetadata({ ...s.meta, path: s.href });

export default function DesignPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: s.name, path: s.href }])} />
      <PageTitle title={s.title} lead={s.lead} />
      <Offerings items={s.offerings} />
      {/* A real interface taken apart: the design argument is the page's centrepiece. */}
      <section className="sec">
        <div className="shell"><Head title={c.anatomy.title} lead={c.anatomy.lead} /></div>
        <div className="shell grid12 mt-12 items-stretch gap-y-10">
          <Sx className="relative min-h-[520px] overflow-hidden lg:col-span-7 [&_.sx-map]:!absolute [&_.sx-map]:inset-0 [&_.sx-map]:rounded-none">
            <div role="img" aria-label="The StayOnMap map, simplified: one selected flat at ₹24,000 a month, a house, a room, a cluster of five homes, and a listing card.">
              <DrawnMap
                pins={[{ x: 30, y: 30, type: "apartment", label: "₹24K · 3BHK", sel: true }, { x: 66, y: 20, type: "house", label: "₹32K · 3BHK" }, { x: 18, y: 66, type: "pg", label: "₹8.5K" }]}
                clusters={[{ x: 38, y: 84, count: 5 }]}
              />
              <div className="absolute right-6 bottom-6 w-[270px] max-sm:hidden"><ListingCard /></div>
              <span className="example">Example listings</span>
            </div>
          </Sx>
          <ol className="flex list-none flex-col justify-between p-0 lg:col-span-5 lg:pl-6">
            {c.anatomy.notes.map((n) => (
              <li key={n.title} className="flex flex-1 flex-col justify-center gap-2 border-t border-line py-6 last:border-b">
                <h3 className="t-h3">{n.title}</h3>
                <p className="t-body text-dim">{n.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell">
        <h2 className="t-h2">{c.frames.title}</h2>
        <ol className="mt-12 grid list-none items-start gap-x-6 gap-y-10 p-0 lg:grid-cols-[3fr_4fr_5fr]">
          {c.frames.items.map((f) => (
            <li key={f.src} className="flex flex-col gap-4">
              <Picture src={f.src} alt={f.alt} ratio="3 / 2" mono sizes="(min-width: 1024px) 40vw, 100vw" />
              <h3 className="t-h3">{f.title}</h3>
              <p className="t-body max-w-[40ch] text-dim">{f.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell sec grid12 gap-y-10"><h2 className="t-h2 lg:col-span-4">{c.avoid.title}</h2><div className="lg:col-span-8"><Rows items={c.avoid.items} /></div></section>
      <Closing {...servicesPage.closing} second={{ href: "/services/development", label: "See Development" }} />
    </>
  );
}

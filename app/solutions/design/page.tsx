import type { Metadata } from "next";
import { StageArt } from "@/components/solutions/Art";
import { ActivityCard, Hx } from "@/components/happenous/Happenous";
import { JsonLd } from "@/components/site/JsonLd";
import { Offerings } from "@/components/solutions/Offerings";
import { DrawnMap, ListingCard, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, Faq, Head, PageTitle, Rows, Side } from "@/components/ui/Blocks";
import { designPage as c, getSolution, solutionsPage } from "@/content/solutions";
import { happenous } from "@/content/products";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const s = getSolution("design");
export const metadata: Metadata = pageMetadata({ ...s.meta, path: s.href });

export default function DesignPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: "Product and UI/UX design", description: s.meta.description, path: s.href, items: s.offerings })} />
      <JsonLd data={faqJsonLd(s.faq)!} />
      <PageTitle title={s.title} lead={s.lead} trail={[{ name: "Solutions", path: "/solutions" }, { name: s.name, path: s.href }]} />
      <Offerings items={s.offerings} />
      {/* A real interface taken apart: the design argument is the page's centrepiece. */}
      <section className="sec">
        <div className="shell"><Head title={c.anatomy.title} lead={c.anatomy.lead} /></div>
        <div className="shell grid12 mt-12 items-stretch gap-y-10">
          <Sx className="relative min-h-[520px] overflow-hidden lg:col-span-8 [&_.sx-map]:!absolute [&_.sx-map]:inset-0 [&_.sx-map]:rounded-none">
            <div role="img" aria-label="The StayOnMap map, simplified: one selected flat at ₹24,000 a month, a house, a room, a cluster of five homes, and a listing card.">
              <DrawnMap
                pins={[{ x: 30, y: 30, type: "apartment", label: "₹24K · 3BHK", sel: true }, { x: 66, y: 20, type: "house", label: "₹32K · 3BHK" }, { x: 18, y: 66, type: "pg", label: "₹8.5K" }]}
                clusters={[{ x: 38, y: 84, count: 5 }]}
              />
              <div className="absolute right-6 bottom-6 w-[270px] max-sm:hidden"><ListingCard /></div>
              <span className="example">Example listings</span>
            </div>
          </Sx>
          <ol className="flex list-none flex-col justify-between p-0 lg:col-span-4">
            {c.anatomy.notes.map((n) => (
              <li key={n.title} className="flex flex-1 flex-col justify-center gap-2 border-t border-line py-6 last:border-b">
                <h3 className="t-h3">{n.title}</h3>
                <p className="t-body text-dim">{n.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="shell grid12 items-start gap-y-10 pb-[clamp(60px,7.5vw,120px)]">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="t-side">{c.activity.title}</h2>
          <p className="t-body text-dim">{c.activity.lead}</p>
          <Hx><ActivityCard a={happenous.happening.examples[0]} /></Hx>
          <p className="t-small text-dim">{happenous.forYou.note}</p>
        </div>
        <div className="lg:col-span-8"><Rows items={c.activity.notes} /></div>
      </section>
      <section className="shell">
        <h2 className="t-h2">{c.frames.title}</h2>
        <ol data-reveal="list" className="mt-12 thirds list-none gap-y-10 p-0">
          {c.frames.items.map((f) => (
            <li key={f.stage} className="flex flex-col gap-4">
              <div className="h-[clamp(340px,29vw,440px)] overflow-hidden rounded-[4px]"><StageArt stage={f.stage} /></div>
              <h3 className="t-h3">{f.title}</h3>
              <p className="t-body text-dim">{f.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell sec"><Side title={c.avoid.title}><Rows items={c.avoid.items} /></Side></section>
      <Faq items={s.faq} />
      <Closing scene="screens" {...solutionsPage.closing} second={{ href: "/solutions/development", label: "See Development" }} />
    </>
  );
}

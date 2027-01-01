import type { Metadata } from "next";
import { CheckInDemo } from "@/components/happenous/Happenous";
import { JsonLd } from "@/components/site/JsonLd";
import { Flow } from "@/components/solutions/Flow";
import { Offerings } from "@/components/solutions/Offerings";
import { SceneTile, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, Faq, PageTitle, Rows } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { developmentPage as c, getSolution, solutionsPage } from "@/content/solutions";
import { happenous } from "@/content/products";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const s = getSolution("development");
export const metadata: Metadata = pageMetadata({ ...s.meta, path: s.href });

export default function DevelopmentPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: "Software development", description: s.meta.description, path: s.href, items: s.offerings })} />
      <JsonLd data={faqJsonLd(s.faq)!} />
      <PageTitle title={s.title} lead={s.lead} trail={[{ name: "Solutions", path: "/solutions" }, { name: s.name, path: s.href }]} />
      <Film first src="/media/company/banner.mp4" poster="/media/company/poster.avif" label="A city crossing in black and white, seen from directly above" mono className="h-[clamp(320px,62svh,680px)]" />
      <div className="pt-[clamp(56px,7vw,112px)]"><Offerings items={s.offerings} /></div>
      {/* One button, and everything that has to exist beneath it. */}
      <section className="shell sec grid12 items-start gap-y-8">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="t-side">{c.layers.title}</h2>
          <p className="t-body text-dim">{c.layers.lead}</p>
          <Sx><SceneTile scene="visit" tone="jade" label="StayOnMap's visit picker: Saturday the 10th at 11:30 AM chosen, above a Request visit button." /></Sx>
        </div>
        <div className="lg:col-span-8"><Rows items={c.layers.items} /></div>
      </section>
      <section className="shell grid12 items-start gap-y-8 pb-[clamp(60px,7.5vw,120px)]">
        <div className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
          <h2 className="t-side">{c.checkin.title}</h2>
          <p className="t-body text-dim">{c.checkin.lead}</p>
          <CheckInDemo label={happenous.checkin.figure} />
        </div>
        <div className="flex flex-col gap-10 lg:col-span-8"><Flow nodes={c.checkin.flow} /><Rows items={c.checkin.items} /></div>
      </section>
      <section className="bg-bg-2">
        <div className="shell sec">
          <h2 className="t-h2">{c.beliefs.title}</h2>
          <ul data-reveal="list" className="mt-12 thirds list-none gap-y-10 p-0">{c.beliefs.items.map((b) => <li key={b.title} className="flex flex-col gap-3"><h3 className="t-h3">{b.title}</h3><p className="t-body text-dim">{b.body}</p></li>)}</ul>
        </div>
      </section>
      <Faq items={s.faq} />
      <Closing scene="code" {...solutionsPage.closing} second={{ href: "/solutions/intelligence", label: "See Intelligence" }} />
    </>
  );
}

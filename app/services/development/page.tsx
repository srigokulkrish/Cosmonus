import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Offerings } from "@/components/services/Offerings";
import { SceneTile, Sx } from "@/components/stayonmap/StayOnMap";
import { Closing, PageTitle } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { developmentPage as c, getService, servicesPage } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const s = getService("development");
export const metadata: Metadata = pageMetadata({ ...s.meta, path: s.href });

export default function DevelopmentPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: s.name, path: s.href }])} />
      <PageTitle title={s.title} lead={s.lead} />
      <Film first src="/media/company/banner.mp4" poster="/media/company/poster.avif" label="A city crossing in black and white, seen from directly above" mono className="h-[clamp(320px,62svh,680px)]" />
      <div className="pt-[clamp(56px,7vw,112px)]"><Offerings items={s.offerings} /></div>
      {/* One button, and everything that has to exist beneath it. */}
      <section className="shell sec grid12 items-start gap-y-12">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5">
          <h2 className="t-h2">{c.layers.title}</h2>
          <p className="t-lead text-dim">{c.layers.lead}</p>
          <Sx className="mt-2"><SceneTile scene="visit" tone="jade" label="StayOnMap's visit picker: Saturday the 10th at 11:30 AM chosen, above a Request visit button." /></Sx>
        </div>
        <ol className="list-none p-0 lg:col-span-6 lg:col-start-7">
          {c.layers.items.map((l, i) => (
            <li key={l.title} className="flex flex-col gap-2 border-t border-edge bg-bg py-8" style={{ paddingLeft: `${i * 2.2}%` }}>
              <h3 className="t-h3">{l.title}</h3>
              <p className="t-body max-w-[46ch] text-dim">{l.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="bg-bg-2">
        <div className="shell sec">
          <h2 className="t-h2">{c.beliefs.title}</h2>
          <ul className="mt-12 grid list-none gap-x-10 gap-y-10 p-0 md:grid-cols-3">{c.beliefs.items.map((b) => <li key={b.title} className="flex flex-col gap-3"><h3 className="t-h3">{b.title}</h3><p className="t-body text-dim">{b.body}</p></li>)}</ul>
        </div>
      </section>
      <Closing {...servicesPage.closing} second={{ href: "/services/intelligence", label: "See Intelligence" }} />
    </>
  );
}

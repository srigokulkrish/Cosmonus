import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Offerings } from "@/components/services/Offerings";
import { ScoreDemo } from "@/components/services/ScoreDemo";
import { Closing, Head, LinkRows, PageTitle, Rows, Side } from "@/components/ui/Blocks";
import { getService, intelligencePage as c, servicesPage } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const s = getService("intelligence");
export const metadata: Metadata = pageMetadata({ ...s.meta, path: s.href });

export default function IntelligencePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }, { name: s.name, path: s.href }])} />
      <PageTitle title={s.title} lead={s.lead} />
      <section className="shell pb-[clamp(64px,8vw,128px)]">
        <Head title={c.demo.title} lead={c.demo.lead} />
        <div className="mt-[clamp(28px,3vw,44px)]"><ScoreDemo note={c.demo.note} /></div>
      </section>
      <Offerings items={s.offerings} />
      <section className="shell sec">
        <Head title={c.where.title} lead={c.where.lead} />
        <div className="mt-10"><LinkRows items={c.where.rows.map((r) => ({ ...r, note: r.status }))} /></div>
      </section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]"><Side title={c.rules.title}><Rows items={c.rules.items} /></Side></section>
      <Closing {...servicesPage.closing} second={{ href: "/company/research", label: "Read our research" }} />
    </>
  );
}

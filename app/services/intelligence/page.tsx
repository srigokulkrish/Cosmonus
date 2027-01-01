import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Offerings } from "@/components/services/Offerings";
import { ScoreDemo } from "@/components/services/ScoreDemo";
import { Closing, Head, LinkRows, PageTitle, Rows } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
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
      <section className="shell grid12 items-start gap-y-10 pb-[clamp(60px,7.5vw,120px)]">
        <Picture src="/media/agents/banner.jpg" alt="A robot arm at rest in a dark room." ratio="4 / 5" mono sizes="(min-width: 1024px) 40vw, 100vw" position="78% 50%" className="arrive max-lg:!aspect-[3/2] lg:col-span-4" />
        <div className="flex flex-col gap-8 lg:col-span-8"><h2 className="t-h2">{c.rules.title}</h2><Rows items={c.rules.items} /></div>
      </section>
      <Closing {...servicesPage.closing} second={{ href: "/company/research", label: "Read our research" }} />
    </>
  );
}

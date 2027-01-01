import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Offerings } from "@/components/services/Offerings";
import { ScoreDemo } from "@/components/services/ScoreDemo";
import { Closing, Head, PageTitle, Rows } from "@/components/ui/Blocks";
import { SmartLink } from "@/components/ui/Button";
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
        <ScoreDemo note={c.demo.note} />
        <div className="mt-10"><Head title={c.demo.title} lead={c.demo.lead} /></div>
      </section>
      <Offerings items={s.offerings} />
      <section className="shell sec">
        <Head title={c.where.title} lead={c.where.lead} />
        <ul className="mt-12 list-none border-b border-line p-0">
          {c.where.rows.map((r) => (
            <li key={r.title}>
              <SmartLink href={r.href} className="group grid gap-x-8 gap-y-1.5 border-t border-line py-5 md:grid-cols-[130px_4fr_6fr] md:items-baseline">
                <span className="flex items-center gap-2.5 text-dim"><span aria-hidden="true" className={`size-2 rounded-full ${r.status === "Live" ? "bg-fg" : "border border-dim"}`} />{r.status}</span>
                <span className="t-h3 link">{r.title}</span>
                <span className="t-body text-dim">{r.body}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell grid12 items-start gap-y-10 pb-[clamp(60px,7.5vw,120px)]">
        <Picture src="/media/agents/banner.jpg" alt="A robot arm at rest in a dark room." ratio="4 / 5" mono sizes="(min-width: 1024px) 40vw, 100vw" position="78% 50%" className="arrive max-lg:!aspect-[3/2] lg:col-span-5" />
        <div className="flex flex-col gap-10 lg:col-span-7 lg:pl-8"><h2 className="t-h2">{c.rules.title}</h2><Rows items={c.rules.items} /></div>
      </section>
      <Closing {...servicesPage.closing} second={{ href: "/company/research", label: "Read our research" }} />
    </>
  );
}

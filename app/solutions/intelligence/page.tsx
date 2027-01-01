import type { Metadata } from "next";
import { ProductIntelligenceArt } from "@/components/solutions/Art";
import { JsonLd } from "@/components/site/JsonLd";
import { Decide } from "@/components/solutions/Decide";
import { Offerings } from "@/components/solutions/Offerings";
import { ScoreDemo } from "@/components/solutions/ScoreDemo";
import { Closing, Faq, Head, LinkRows, PageTitle, Rows, Side, TextLink } from "@/components/ui/Blocks";
import { getSolution, intelligencePage as c, solutionsPage } from "@/content/solutions";
import { faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const s = getSolution("intelligence");
export const metadata: Metadata = pageMetadata({ ...s.meta, path: s.href });

export default function IntelligencePage() {
  return (
    <>
      <JsonLd data={serviceJsonLd({ name: "AI development", description: s.meta.description, path: s.href, items: s.offerings })} />
      <JsonLd data={faqJsonLd(s.faq)!} />
      <PageTitle title={s.title} lead={s.lead} trail={[{ name: "Solutions", path: "/solutions" }, { name: s.name, path: s.href }]} />
      <section className="shell pb-[clamp(64px,8vw,128px)]">
        <Head title={c.demo.title} lead={c.demo.lead} />
        <div className="mt-[clamp(28px,3vw,44px)]"><ScoreDemo note={c.demo.note} /></div>
      </section>
      <section id="products" className="shell scroll-mt-28 pb-[clamp(60px,7.5vw,120px)]">
        <Head title={c.products.title} lead={c.products.lead} />
        <div className="pairs mt-[clamp(32px,4vw,56px)] gap-y-10">
          {c.products.items.map((p) => (
            <article key={p.id} className="flex flex-col items-start gap-4">
              <div className="w-full"><ProductIntelligenceArt id={p.id} /></div>
              <h3 className="t-side mt-2">{p.title}</h3>
              <p className="t-body max-w-[60ch] text-dim">{p.body}</p>
              <TextLink href={p.href} label={p.action} />
            </article>
          ))}
        </div>
      </section>
      <Offerings items={s.offerings} />
      <section className="shell sec-t">
        <Head title={c.choose.title} lead={c.choose.lead} />
        <div className="mt-12"><Decide ask={c.choose.ask} steps={c.choose.steps} label={c.choose.askLabel} /></div>
      </section>
      <section className="shell sec">
        <Head title={c.where.title} lead={c.where.lead} />
        <div className="mt-10"><LinkRows items={c.where.rows.map((r) => ({ ...r, note: r.status }))} /></div>
      </section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]"><Side title={c.rules.title}><Rows items={c.rules.items} /></Side></section>
      <section className="shell"><Head title={c.reading.title} lead={c.reading.lead} /><div className="mt-10"><LinkRows items={c.reading.items} /></div></section>
      <Faq items={s.faq} />
      <Closing scene="network" {...solutionsPage.closing} second={{ href: "/company/research", label: "Read our research" }} />
    </>
  );
}

import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Rows, Steps } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { areaPath, type Area } from "@/content/areas";
import { breadcrumbJsonLd } from "@/lib/seo";

/** One research area: how we think about it, how it works and how far it has got. */
export function AreaPage({ area: a }: { area: Area }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Research", path: "/company/research" }, { name: a.title, path: areaPath(a) }])} />
      <div className="shell pt-6"><Link href="/company/research#areas" className="link t-small inline-flex min-h-11 items-center text-dim">Research areas</Link></div>
      <PageTitle title={a.title} lead={a.lead}><p className="t-small flex items-center gap-2.5"><span aria-hidden="true" className={`size-2 rounded-full ${a.status.startsWith("Live") ? "bg-fg" : "border border-dim"}`} />{a.status}</p></PageTitle>
      <Picture first src={a.image} alt="" mono className="h-[clamp(300px,60svh,660px)]" />
      <section className="shell sec grid12 gap-y-8"><h2 className="t-h2 lg:col-span-6">{a.intro.title}</h2><p className="t-lead text-dim lg:col-span-5 lg:col-start-8">{a.intro.body}</p></section>
      <section aria-label="What it covers" className="shell">
        <ul className="grid list-none gap-x-6 gap-y-12 p-0 md:grid-cols-3">
          {a.cards.map((x) => <li key={x.title} className="flex flex-col gap-4">{x.image && <Picture src={x.image} alt={x.alt ?? ""} ratio="4 / 3" mono sizes="(min-width: 768px) 33vw, 100vw" />}<h3 className="t-h3">{x.title}</h3><p className="t-body text-dim">{x.body}</p></li>)}
        </ul>
      </section>
      <section className="shell sec"><h2 className="t-h2 mb-12">{a.process.title}</h2><div className="[&_ol]:lg:grid-cols-3"><Steps items={a.process.steps} /></div></section>
      <section className="bg-bg-2"><div className="shell sec grid12 gap-y-10"><h2 className="t-h2 lg:col-span-4">{a.principles.title}</h2><div className="lg:col-span-8"><Rows items={a.principles.cards} /></div></div></section>
      <section className="shell sec">
        <h2 className="t-h2 mb-10">Where it connects</h2>
        <ul className="list-none border-b border-line p-0">
          {a.related.map((r) => <li key={r.href}><Link href={r.href} className="group grid gap-x-8 gap-y-1.5 border-t border-line py-6 md:grid-cols-2"><span className="t-h3 link">{r.name}</span><span className="t-body text-dim">{r.desc}</span></Link></li>)}
        </ul>
      </section>
      <Closing title="Have a problem shaped like this?" href="/contact?topic=project" action="Talk to us" second={{ href: "/services/intelligence", label: "See what we offer" }} />
    </>
  );
}

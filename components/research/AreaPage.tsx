import Link from "next/link";
import type { SceneName } from "@/components/scenes/Scene";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, LinkRows, PageTitle, Rows, Side, Steps } from "@/components/ui/Blocks";
import { Picture } from "@/components/ui/Picture";
import { areaPath, type Area } from "@/content/areas";
import { breadcrumbJsonLd } from "@/lib/seo";

const SCENE: Record<string, SceneName> = { spatial: "terrain", "trust-score": "network", workflow: "code", automation: "tower", experiments: "galaxy", systems: "network" };

/** One research area: how we think about it, how it works and how far it has got. */
export function AreaPage({ area: a }: { area: Area }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Research", path: "/company/research" }, { name: a.title, path: areaPath(a) }])} />
      <div className="shell pt-6"><Link href="/company/research#areas" className="link t-small inline-flex min-h-11 items-center text-dim">Research areas</Link></div>
      <PageTitle title={a.title} lead={a.lead}><p className="t-small flex items-center gap-2.5"><span aria-hidden="true" className={`size-2 rounded-full ${a.status.startsWith("Live") ? "bg-violet" : "border border-dim"}`} />{a.status}</p></PageTitle>
      <Picture first src={a.image} alt="" mono className="h-[clamp(300px,60svh,660px)]" />
      <section className="shell sec"><Side title={a.intro.title}><p className="t-lead max-w-[46rem] text-dim">{a.intro.body}</p></Side></section>
      <section aria-label="What it covers" className="shell">
        <ul data-reveal="list" className="thirds list-none gap-y-12 p-0">
          {a.cards.map((x) => <li key={x.title} className="flex flex-col gap-4">{x.image && <Picture src={x.image} alt={x.alt ?? ""} ratio="4 / 3" mono sizes="(min-width: 768px) 33vw, 100vw" />}<h3 className="t-h3">{x.title}</h3><p className="t-body text-dim">{x.body}</p></li>)}
        </ul>
      </section>
      <section className="shell sec"><h2 className="t-h2 mb-12">{a.process.title}</h2><Steps items={a.process.steps} /></section>
      <section className="bg-bg-2"><div className="shell sec"><Side title={a.principles.title}><Rows items={a.principles.cards} /></Side></div></section>
      <section className="shell sec">
        <h2 className="t-h2 mb-10">Where it connects</h2>
        <LinkRows items={a.related.map((r) => ({ href: r.href, title: r.name, body: r.desc }))} />
      </section>
      <Closing scene={SCENE[a.slug] ?? "network"} title="Have a problem shaped like this?" href="/contact?topic=project" action="Talk to us" second={{ href: "/solutions/intelligence", label: "See what we offer" }} />
    </>
  );
}

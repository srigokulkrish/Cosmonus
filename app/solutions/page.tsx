import type { Metadata } from "next";
import Link from "next/link";
import { ProofArt, SolutionArt } from "@/components/solutions/Art";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, Head, PageTitle, Side, Steps } from "@/components/ui/Blocks";
import { ButtonLink, SmartLink } from "@/components/ui/Button";
import { solutions, solutionsPage as c } from "@/content/solutions";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/solutions" });

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Solutions", path: "/solutions" }])} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      <PageTitle title={c.title} lead={c.lead}><ButtonLink href="/contact?topic=project">Start a project</ButtonLink></PageTitle>
      <section aria-label="Solution areas" className="shell flex flex-col gap-y-[clamp(40px,5vw,72px)]">
        {solutions.map((s, i) => (
          <article key={s.id}>
            <div className="grid12 gap-y-6">
              <Link href={s.href} tabIndex={-1} aria-hidden="true" className={`lg:col-span-8 ${i % 2 ? "lg:order-2" : ""}`}>
                <div className="h-[clamp(400px,38vw,560px)] overflow-hidden rounded-[4px]"><SolutionArt id={s.id} /></div>
              </Link>
              <div className="flex flex-col items-start justify-between gap-8 lg:col-span-4">
                <div className="flex flex-col gap-4">
                  <h2 className="t-h2"><Link href={s.href}>{s.name}</Link></h2>
                  <p className="t-lead text-dim">{s.line}</p>
                </div>
                <div className="flex w-full flex-col items-start gap-8">
                  <ul className="w-full list-none border-b border-line p-0 t-body">{s.offerings.map((o) => <li key={o.name} className="border-t border-line py-3">{o.name}</li>)}</ul>
                  <ButtonLink href={s.href} variant="secondary">{`More on ${s.name.toLowerCase()}`}</ButtonLink>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="shell sec">
        <Head title={c.proof.title} lead={c.proof.lead} />
        <ul data-reveal="list" className="mt-12 thirds list-none gap-y-12 p-0">
          {c.proof.items.map((p) => (
            <li key={p.title}>
              <SmartLink href={p.href} className="group flex flex-col gap-4">
                <div className="relative h-[clamp(300px,24vw,380px)] overflow-hidden rounded-[4px]"><ProofArt art={p.art} /></div>
                <h3 className="t-h3 link">{p.title}</h3>
                <p className="t-body text-dim">{p.body}</p>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell"><Side title={c.process.title}><Steps items={c.process.steps} /></Side></section>
      <Faq items={c.faq} />
      <Closing scene="tower" {...c.closing} />
    </>
  );
}

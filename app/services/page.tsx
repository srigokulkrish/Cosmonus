import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Faq, Head, PageTitle, Steps } from "@/components/ui/Blocks";
import { ButtonLink, SmartLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { services, servicesPage as c } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/services" });

const pictures: Record<string, { src: string; alt: string }> = {
  design: { src: "/media/web/step-1.jpg", alt: "A paper sketch of a phone screen with a pen beside it." },
  development: { src: "/media/web/step-2.jpg", alt: "A developer working across two monitors at dusk." },
  intelligence: { src: "/media/systems/band.jpg", alt: "Two operators in front of a wall-sized map of a city's traffic." },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Services", path: "/services" }])} />
      <JsonLd data={faqJsonLd(c.faq)!} />
      <PageTitle title={c.title} lead={c.lead}><ButtonLink href="/contact?topic=project">Start a project</ButtonLink></PageTitle>
      <section aria-label="Service areas" className="border-b border-line">
        {services.map((s, i) => (
          <article key={s.id} className="border-t border-line">
            <div className="grid lg:grid-cols-2">
              <Link href={s.href} tabIndex={-1} aria-hidden="true" className={i % 2 ? "lg:order-2" : ""}>
                <Picture {...pictures[s.id]} first={i === 0} mono sizes="(min-width: 1024px) 50vw, 100vw" className="h-full min-h-[300px] lg:min-h-[560px]" />
              </Link>
              <div className="flex flex-col items-start justify-between gap-10 px-[clamp(20px,4vw,60px)] py-12 lg:py-16">
                <div className="flex flex-col gap-4">
                  <h2 className="t-h1"><Link href={s.href}>{s.name}</Link></h2>
                  <p className="t-lead max-w-[30ch] text-dim">{s.line}</p>
                </div>
                <div className="flex w-full flex-col items-start gap-8">
                  <ul className="w-full list-none border-b border-line p-0 text-[19px] tracking-[-0.015em]">{s.offerings.map((o) => <li key={o.name} className="border-t border-line py-3.5">{o.name}</li>)}</ul>
                  <ButtonLink href={s.href} variant="secondary">{`More on ${s.name.toLowerCase()}`}</ButtonLink>
                </div>
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="shell sec">
        <Head title={c.proof.title} lead={c.proof.lead} />
        <ul className="mt-12 grid list-none gap-x-6 gap-y-12 p-0 lg:grid-cols-3">
          {c.proof.items.map((p) => (
            <li key={p.title}>
              <SmartLink href={p.href} className="group flex flex-col gap-4">
                <Picture src={p.image} alt={p.alt} ratio="4 / 3" sizes="(min-width: 1024px) 33vw, 100vw" />
                <h3 className="t-h3 link">{p.title}</h3>
                <p className="t-body text-dim">{p.body}</p>
              </SmartLink>
            </li>
          ))}
        </ul>
      </section>
      <section className="shell"><h2 className="t-h2 mb-12">{c.process.title}</h2><Steps items={c.process.steps} /></section>
      <Faq items={c.faq} />
      <Closing {...c.closing} />
    </>
  );
}

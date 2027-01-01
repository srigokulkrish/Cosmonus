import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Rows, TextLink } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { home } from "@/content/home";
import { productsPage as c } from "@/content/products";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { happenousOnPlay } from "@/lib/site";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/product" });

const pair = [
  { name: "StayOnMap", href: "/product/stayonmap", ...home.products.stayonmap, image: "/media/stayonmap/step-2.jpg", alt: "Two people arriving at the gate of an apartment building at dusk.", out: "https://www.stayonmap.com", action: "Open StayOnMap" },
  { name: "Happenous", href: "/product/happenous", ...home.products.happenous, image: "/media/happenous/band.jpg", alt: "Friends sitting together on a rooftop under a red evening sky.", out: happenousOnPlay("product-index"), action: "Get it on Google Play" },
];

export default function ProductsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Products", path: "/product" }])} />
      <PageTitle title={c.title} lead={c.lead} />
      {/* One picture for each question: where you live, and what you do there. */}
      <section aria-label="The two products" className="grid md:grid-cols-2">
        {pair.map((p, i) => (
          <article key={p.name} className="relative isolate flex min-h-[clamp(520px,86svh,860px)] flex-col justify-end overflow-hidden">
            <Picture src={p.image} alt={p.alt} first={i === 0} sizes="(min-width: 768px) 50vw, 100vw" className="!absolute inset-0 -z-10" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/45 to-black/5" />
            <div className="flex flex-col items-start gap-4 px-[clamp(20px,4vw,60px)] py-12">
              <h2 className="t-h2"><Link href={p.href}>{p.name}</Link></h2>
              <p className="t-lead max-w-[38ch] text-fg">{p.body}</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-3">
                <ButtonLink href={p.out}>{p.action}</ButtonLink>
                <TextLink href={p.href} label={`About ${p.name}`} />
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="shell sec">
        <h2 className="t-h2 mb-10">{c.compare.title}</h2>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="StayOnMap and Happenous compared">
          <table className="w-full min-w-[620px] border-b border-line text-left text-[17px]">
            <thead>
              <tr>
                <td className="w-[22%]" />
                {c.compare.columns.map((n) => <th key={n} scope="col" className="t-h3 w-[39%] pr-6 pb-5">{n}</th>)}
              </tr>
            </thead>
            <tbody>
              {c.compare.rows.map(([k, a, b]) => (
                <tr key={k} className="border-t border-line align-top">
                  <th scope="row" className="py-5 pr-6 font-normal text-dim">{k}</th>
                  <td className="py-5 pr-6">{a}</td>
                  <td className="py-5">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="shell grid12 gap-y-10 pb-[clamp(60px,7.5vw,120px)]">
        <h2 className="t-h2 lg:col-span-4">{c.shared.title}</h2>
        <div className="lg:col-span-8"><Rows items={c.shared.items} /></div>
      </section>
      <Closing title="Questions about our products?" href="/contact?topic=support" action="Ask the team" second={{ href: "/company/research", label: "Read the research behind them" }} />
    </>
  );
}

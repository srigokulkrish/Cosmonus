import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Rows } from "@/components/ui/Blocks";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { careers as c } from "@/content/company";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/company/careers" });

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Careers", path: "/company/careers" }])} />
      <PageTitle title={c.title} lead={c.lead}><ButtonLink href="/contact?topic=careers">Introduce yourself</ButtonLink></PageTitle>
      <section aria-label="At work" className="shell grid12 items-end gap-y-4">
        <Picture first src="/media/careers/step-3.jpg" alt="Hands, laptops and sketches around one table, seen from above." ratio="16 / 10" mono sizes="(min-width: 1024px) 66vw, 100vw" className="lg:col-span-8" />
        <Picture src="/media/company/index-blog.jpg" alt="Someone writing on a whiteboard in a sunlit room." ratio="4 / 5" mono sizes="(min-width: 1024px) 33vw, 100vw" position="75% 50%" className="max-lg:!aspect-[3/2] lg:col-span-4" />
      </section>
      <section className="shell sec grid12 gap-y-10"><h2 className="t-h2 lg:col-span-4">What we care about</h2><div className="lg:col-span-8"><Rows items={c.values} /></div></section>
      {/* Said out loud, one after another. */}
      <section className="bg-bg-2">
        <div className="shell sec grid12 gap-y-10">
          <div className="flex flex-col gap-5 lg:col-span-4"><h2 className="t-h3">{c.people.title}</h2><p className="t-body text-dim">{c.people.lead}</p></div>
          <ul className="list-none p-0 lg:col-span-8">{c.people.items.map((p) => <li key={p} className="t-h2 py-1.5">{p}</li>)}</ul>
        </div>
      </section>
      <section className="shell sec">
        <h2 className="t-h2 mb-12">{c.hiring.title}</h2>
        <ol className="grid list-none gap-x-8 gap-y-10 p-0 md:grid-cols-3">{c.hiring.steps.map((s, i) => <li key={s.title} className="flex flex-col gap-3 border-t border-edge pt-5"><span className="t-small text-dim">{i + 1}</span><h3 className="t-h3">{s.title}</h3><p className="t-body text-dim">{s.body}</p></li>)}</ol>
      </section>
      <Closing {...c.closing} />
    </>
  );
}

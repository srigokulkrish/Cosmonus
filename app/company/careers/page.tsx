import type { Metadata } from "next";
import { People } from "@/components/company/People";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Rows, Side, Steps } from "@/components/ui/Blocks";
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
        <Picture first src="/media/careers/step-3.jpg" alt="Hands, laptops and sketches around one table, seen from above." mono sizes="(min-width: 1024px) 66vw, 100vw" className="h-[clamp(240px,38vw,580px)] lg:col-span-8" />
        <Picture src="/media/company/index-blog.jpg" alt="Someone writing on a whiteboard in a sunlit room." mono sizes="(min-width: 1024px) 33vw, 100vw" position="75% 50%" className="h-[clamp(240px,38vw,580px)] lg:col-span-4" />
      </section>
      <section className="shell sec"><Side title={"What we care about"}><Rows items={c.values} /></Side></section>
      {/* Each sentence draws its own small picture. */}
      <section className="bg-bg-2">
        <div className="shell sec grid12 gap-y-10">
          <div className="flex flex-col gap-5 lg:col-span-4"><h2 className="t-side">{c.people.title}</h2><p className="t-body text-dim">{c.people.lead}</p></div>
          <div className="lg:col-span-8"><People items={c.people.items} /></div>
        </div>
      </section>
      <section className="shell sec">
        <h2 className="t-h2 mb-12">{c.hiring.title}</h2>
        <Steps items={c.hiring.steps} />
      </section>
      <Closing scene="people" {...c.closing} />
    </>
  );
}

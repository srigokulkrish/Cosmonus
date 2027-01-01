import type { Metadata } from "next";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, PageTitle, Rows, Side, Steps } from "@/components/ui/Blocks";
import { Film } from "@/components/ui/Film";
import { contentPage as c } from "@/content/studio";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ ...c.meta, path: "/studio/content" });

export default function ContentPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Studio", path: "/studio" }, { name: "Content creation", path: "/studio/content" }])} />
      <PageTitle title={c.title} lead={c.lead} />
      {/* The brand's own orange, because this is its film. */}
      <section className="bg-[#fc4c02] text-black">
        <div className="shell grid12 items-center gap-y-12 py-[clamp(48px,6vw,96px)]">
          <Film first src={c.launch.film.src} poster="/media/happenous/launch-poster.jpg" label={c.launch.film.label} className="aspect-[9/16] w-full max-lg:max-w-[380px] lg:col-span-4" />
          <div className="flex flex-col gap-6 lg:col-span-8"><h2 className="t-h1">{c.launch.title}</h2><p className="t-lead max-w-[46rem]">{c.launch.body}</p></div>
        </div>
      </section>
      <section className="shell sec"><Side title={c.plan.title} lead={c.plan.lead}><Steps items={c.plan.weeks} numbered={false} /></Side></section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]"><Side title={c.receive.title}><Rows items={c.receive.items} /></Side></section>
      <Closing {...c.closing} second={{ href: "/studio/photography", label: "See photography" }} />
    </>
  );
}

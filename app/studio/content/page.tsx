import type { Metadata } from "next";
import Image from "next/image";
import { JsonLd } from "@/components/site/JsonLd";
import { Closing, Head, PageTitle, Rows, Side } from "@/components/ui/Blocks";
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
      <section className="shell sec">
        <Head title={c.plan.title} lead={c.plan.lead} />
        <ol className="mt-12 list-none border-b border-line p-0">
          {c.plan.weeks.map((w) => (
            <li key={w.title} className="grid12 items-center gap-y-5 border-t border-line py-5">
              <div className="flex flex-col gap-2 lg:col-span-4"><h3 className="t-h3">{w.title}</h3><p className="t-body text-dim">{w.body}</p></div>
              <div aria-hidden="true" className="grid grid-cols-7 gap-1 lg:col-span-8 lg:gap-2">
                {"MTWTFSS".split("").map((day, i) => {
                  const d = w.days.find((x) => x.on === i);
                  return (
                    <div key={i} className="flex flex-col gap-1.5">
                      <div className="relative aspect-[3/4] overflow-hidden rounded-[3px] bg-bg-2">{d && <Image src={d.src} alt="" fill sizes="(min-width: 1024px) 130px, 14vw" className="object-cover" />}</div>
                      <span className={`text-sm ${d ? "" : "text-dim"}`}>{d ? <><span className="max-lg:hidden">{d.what}</span><span className="lg:hidden">{day}</span></> : day}</span>
                    </div>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell pb-[clamp(60px,7.5vw,120px)]"><Side title={c.receive.title}><Rows items={c.receive.items} /></Side></section>
      <Closing {...c.closing} second={{ href: "/studio/photography", label: "See photography" }} />
    </>
  );
}

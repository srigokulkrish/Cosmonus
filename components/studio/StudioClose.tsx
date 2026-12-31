import Link from "next/link";
import type { FaqItem } from "@/components/product/Faq";
import { ButtonLink, Arrow } from "@/components/ui/Button";
import { Dot } from "@/components/ui/Dot";
import { MeshBackdrop } from "@/components/ui/MeshBackdrop";
import { site } from "@/lib/site";

/** The four practice pages, as large ruled links. */
export function Craft({ label, items }: { label: string; items: { name: string; href: string; desc: string }[] }) {
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="mb-10 flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
        <Dot />
        <span>{label}</span>
      </div>
      <div className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((c) => (
          <Link key={c.href} href={c.href} className="row group flex flex-col gap-2 border-t border-white/25 pt-5 pb-8">
            <span className="flex items-center justify-between">
              <span className="rowname text-2xl font-medium tracking-[-0.02em]">{c.name}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <Arrow />
              </span>
            </span>
            <span className="text-[15px] text-white/60">{c.desc}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}

/** FAQ on the dark page: title in the first third, native disclosures across the other two. */
export function StudioFaq({ title, items }: { title: string; items: FaqItem[] }) {
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="grid grid-cols-1 gap-x-5 gap-y-8 lg:grid-cols-3">
        <h2 className="m-0 text-[32px] leading-[1.1] font-normal tracking-[-0.02em] text-balance xl:text-[40px]">{title}</h2>
        <div className="border-b border-white/15 lg:col-span-2">
          {items.map((item) => (
            <details key={item.q} className="group border-t border-white/15">
              <summary className="flex min-h-[72px] cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-medium tracking-[-0.015em] [&::-webkit-details-marker]:hidden">
                <span className="text-pretty">{item.q}</span>
                <span
                  aria-hidden
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-lg transition-transform duration-300 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="m-0 max-w-[680px] pb-6 text-base leading-normal text-pretty text-white/65 lg:text-lg">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Closing panel: the Cosmonus mesh, an oversized line, the button to the contact form and the email. */
export function StudioCta({ title, body, href, action }: { title: string[]; body: string; href: string; action: string }) {
  return (
    <section className="frame pt-8 pb-5">
      <div className="relative isolate flex min-h-[560px] flex-col justify-between gap-16 overflow-hidden rounded-hero px-6 py-12 md:px-[6.25%] lg:min-h-[720px] lg:py-16">
        <MeshBackdrop palette="cosmonus" dim lively />
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/80 uppercase">
          <Dot />
          <span>Start a project</span>
        </div>
        <div className="flex flex-col gap-10">
          <h2 className="m-0 text-[clamp(44px,8vw,136px)] leading-[0.95] font-normal tracking-[-0.045em]">
            {title.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h2>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <p className="m-0 max-w-[520px] text-lg leading-normal text-pretty text-white/85 lg:text-xl">{body}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={href} variant="inverse" icon={<Arrow />}>
                {action}
              </ButtonLink>
              <a href={`mailto:${site.contactEmail}`} className="row flex min-h-11 items-center text-base font-medium text-white">
                <span className="rowname">{site.contactEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

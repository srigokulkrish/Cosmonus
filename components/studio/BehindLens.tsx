import Image from "next/image";
import { Dot } from "@/components/ui/Dot";
import type { Photo } from "@/content/studio";

/** The photographer with the camera: statement on the left, two portrait frames (with their settings) on the right. */
export function BehindLens({ label, title, body, photos }: { label: string; title: string; body: string; photos: Photo[] }) {
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="grid grid-cols-1 items-end gap-x-5 gap-y-12 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:pr-10 lg:pb-4">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
            <Dot />
            <span>{label}</span>
          </div>
          <h2 className="m-0 text-[clamp(36px,4.4vw,72px)] leading-[1] font-normal tracking-[-0.04em] text-balance">{title}</h2>
          <p className="m-0 text-lg leading-normal text-pretty text-white/65">{body}</p>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:col-span-2 lg:gap-5">
          {photos.map((p, n) => (
            <figure key={p.src} className={`m-0 flex flex-col gap-3 ${n === 1 ? "lg:translate-y-12" : ""}`}>
              <div className="relative aspect-[2/3] overflow-hidden rounded-media bg-panel-card">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" style={{ objectPosition: p.position }} />
              </div>
              <figcaption className="font-mono text-[12px] text-white/70">{p.specs}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

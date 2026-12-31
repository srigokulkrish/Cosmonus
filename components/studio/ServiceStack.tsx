import Image from "next/image";
import { LoopVideo } from "@/components/ui/LoopVideo";
import type { StudioService } from "@/content/studio";

/**
 * One card per service. On desktop the cards are sticky and pile on top of each other as the page scrolls (each
 * one stops a little lower than the last, so their top edges stay visible). Text on one half, media on the other;
 * a photograph carries its exposure settings in a chip.
 */
export function ServiceStack({ items }: { items: StudioService[] }) {
  return (
    <section className="frame flex flex-col gap-6 pb-16 lg:gap-0 lg:pb-24">
      {items.map((s, n) => (
        <article key={s.id} id={s.id} className="scroll-mt-24 lg:sticky lg:mb-[12vh]" style={{ top: `calc(84px + ${n * 28}px)` }}>
          <div className="grid grid-cols-1 overflow-hidden rounded-hero border border-white/10 bg-[#141413] shadow-[0_-30px_80px_rgba(0,0,0,0.5)] lg:min-h-[min(640px,calc(100svh-200px))] lg:grid-cols-2">
            <div className="flex flex-col justify-between gap-10 p-7 sm:p-10 lg:p-14">
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between font-mono text-xs tracking-[0.08em] text-white/55 uppercase">
                  <span>{s.name}</span>
                  <span>
                    {String(n + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="m-0 text-[clamp(32px,3.6vw,56px)] leading-[1.02] font-normal tracking-[-0.035em] text-balance">{s.title}</h2>
                <p className="m-0 max-w-[540px] text-lg leading-normal text-pretty text-white/70">{s.body}</p>
              </div>
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs tracking-[0.08em] text-white/50 uppercase">What you get</span>
                  <ul className="m-0 list-none p-0">
                    {s.deliverables.map((d) => (
                      <li key={d} className="border-t border-white/12 py-3 text-[15px] leading-snug text-white/85">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-xs tracking-[0.08em] text-white/50 uppercase">Technique</span>
                  <ul className="m-0 list-none p-0">
                    {s.technique.map((t) => (
                      <li key={t} className="flex gap-3 border-t border-white/12 py-3 text-[15px] leading-snug text-white/85">
                        <span aria-hidden className="mt-[7px] size-1.5 shrink-0 rounded-full bg-[#8fb0ff]" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="relative min-h-[420px] bg-panel-card lg:min-h-0">
              {s.photo ? (
                <>
                  <Image
                    src={s.photo.src}
                    alt={s.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: s.photo.position }}
                  />
                  <span className="absolute right-4 bottom-4 left-4 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg bg-black/60 px-3.5 py-2.5 font-mono text-[12px] text-white backdrop-blur-md sm:right-auto">
                    <span className="text-white/60 uppercase">{s.photo.title}</span>
                    <span>{s.photo.specs}</span>
                    {s.photo.time && <span className="text-[#f5c27a]">{s.photo.time}</span>}
                  </span>
                </>
              ) : s.video ? (
                <div className={`absolute inset-0 ${s.videoFit === "contain" ? "bg-white" : ""}`}>
                  <LoopVideo src={s.video} label={s.videoLabel ?? s.name} className={s.videoFit === "contain" ? "!object-contain" : ""} />
                  {s.caption && (
                    <span className="absolute right-4 bottom-4 left-4 rounded-lg bg-black/70 px-3.5 py-2.5 font-mono text-[12px] text-white backdrop-blur-md sm:right-auto">
                      {s.caption}
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

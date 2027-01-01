"use client";

import Image from "next/image";
import { useRef } from "react";

export type Work = { src: string; alt: string; ratio: number; title: string; note: string; position?: string; /** The file's own shape, when it is wider than the box it is cropped to. */ shape?: number };

/** A gallery that scrolls sideways. Every picture keeps its own shape, at one height. */
export function Gallery({ items, label }: { items: Work[]; label: string }) {
  const ref = useRef<HTMLUListElement>(null);
  const go = (way: 1 | -1) => ref.current?.scrollBy({ left: way * ref.current.clientWidth * 0.7, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <div>
      <ul ref={ref} tabIndex={0} aria-label={label} className="rail m-0 list-none gap-4 px-[clamp(20px,4vw,60px)] [scroll-padding-inline:clamp(20px,4vw,60px)] lg:gap-6">
        {items.map((w) => (
          <li key={w.src} className="flex shrink-0 snap-start flex-col gap-4" style={{ width: `calc(clamp(340px, 62vh, 640px) * ${w.ratio})`, maxWidth: "84vw" }}>
            <div data-reveal="image" className="zoom relative h-[clamp(340px,62vh,640px)] w-full bg-bg-2">
              <Image src={w.src} alt={w.alt} fill quality={85} sizes={w.shape ? `max(${Math.round(340 * w.shape)}px, ${Math.round(62 * w.shape)}vh)` : `(min-width: 700px) ${Math.round(640 * w.ratio)}px, 84vw`} className="object-cover" style={{ objectPosition: w.position }} />
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="text-[19px] tracking-[-0.015em]">{w.title}</h3>
              <p className="t-small text-dim">{w.note}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="shell mt-8 flex gap-3">
        {([[-1, "Previous", "M9 2 4 7l5 5"], [1, "Next", "M5 2l5 5-5 5"]] as const).map(([way, name, d]) => (
          <button key={name} type="button" onClick={() => go(way)} aria-label={name} className="flex size-12 items-center justify-center btn rounded-full border border-edge hover:border-fg">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={d} /></svg>
          </button>
        ))}
      </div>
    </div>
  );
}

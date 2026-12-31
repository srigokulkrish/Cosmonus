"use client";

import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "@/components/ui/Button";
import { Dot } from "@/components/ui/Dot";

/**
 * A horizontal carousel: heading row with prev/next buttons and a counter, then a track that scrolls sideways with
 * snap points (swipe, trackpad, keyboard or the buttons). Slides are rendered by the caller (on the server) and keep
 * their own width, so portrait frames stay portrait beside landscape ones.
 */
export function Carousel({ label, title, lead, children }: { label: string; title: string; lead?: string; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const count = Children.count(children);
  const [index, setIndex] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    const left = el.scrollLeft;
    const pos = (s: HTMLElement) => s.offsetLeft - slides[0].offsetLeft;
    let nearest = 0;
    slides.forEach((s, i) => {
      if (Math.abs(pos(s) - left) < Math.abs(pos(slides[nearest]) - left)) nearest = i;
    });
    setIndex(nearest);
    setEdge({ start: left <= 4, end: left + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const slides = Array.from(el.children) as HTMLElement[];
    const next = Math.max(0, Math.min(count - 1, index + dir));
    // Relative to the first slide, so the track's left padding stays visible as a margin.
    el.scrollTo({ left: slides[next].offsetLeft - slides[0].offsetLeft, behavior: "smooth" });
  };

  const btn =
    "flex size-12 items-center justify-center rounded-full border border-white/25 text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-30";

  return (
    <section className="py-16 lg:py-24" aria-roledescription="carousel" aria-label={title}>
      <div className="wrap flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
            <Dot />
            <span>{label}</span>
          </div>
          <h2 className="m-0 text-[clamp(40px,5.6vw,92px)] leading-[0.98] font-normal tracking-[-0.04em] text-balance">{title}</h2>
          {lead && <p className="m-0 max-w-[560px] text-lg leading-normal text-pretty text-white/65">{lead}</p>}
        </div>
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-white/60" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <button type="button" className={btn} onClick={() => go(-1)} disabled={edge.start} aria-label="Previous">
            <span className="rotate-180">
              <Arrow />
            </span>
          </button>
          <button type="button" className={btn} onClick={() => go(1)} disabled={edge.end} aria-label="Next">
            <Arrow />
          </button>
        </div>
      </div>
      {/* The track starts on the content column's left edge and runs to the screen edge. */}
      <div
        ref={track}
        tabIndex={0}
        className="mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] md:scroll-px-[calc(20px+6.25%)] md:px-[calc(20px+6.25%)] lg:mt-16 lg:gap-5 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
    </section>
  );
}

/** One slide: a media box `ratio` wide for its height, then a title, specs line and note. */
export function Slide({
  ratio,
  title,
  specs,
  time,
  note,
  children,
}: {
  ratio: number;
  title: string;
  specs: string;
  time?: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <figure className="m-0 flex shrink-0 snap-start flex-col gap-4" style={{ width: `min(calc((min(64vh, 560px)) * ${ratio}), 86vw)` }}>
      <div className="relative w-full overflow-hidden rounded-media bg-panel-card" style={{ aspectRatio: String(ratio) }}>
        {children}
      </div>
      <figcaption className="flex flex-col gap-2">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="text-xl font-medium tracking-[-0.01em]">{title}</span>
          {time && <span className="font-mono text-xs text-[#f5c27a]">{time}</span>}
        </span>
        <span className="font-mono text-[13px] text-white/80">{specs}</span>
        <span className="max-w-[460px] text-[15px] leading-normal text-pretty text-white/55">{note}</span>
      </figcaption>
    </figure>
  );
}

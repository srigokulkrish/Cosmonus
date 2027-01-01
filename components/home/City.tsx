"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CityEngine } from "./city-engine";

/** The hero's city of light. Loads after the words, stops off screen, and holds still under reduced motion. */
export function City() {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useRef<CityEngine | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const held = useRef(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let gone = false;
    let seen = true;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const run = () => (seen && !document.hidden && !held.current ? engine.current?.start() : engine.current?.stop());

    void import("./city-engine").then(({ CityEngine: Engine }) => {
      if (gone) return;
      setStill(calm);
      try {
        engine.current = new Engine(canvas, { share: coarse ? 0.45 : 1, maxDpr: coarse ? 1.5 : 1.75, still: calm });
        engine.current.resize();
        run();
        canvas.style.opacity = "1";
      } catch {
        setFailed(true);
      }
    });

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = canvas.getBoundingClientRect();
      const x = ((e.clientX - b.left) / b.width) * 2 - 1, y = 1 - ((e.clientY - b.top) / b.height) * 2;
      engine.current?.point(Math.abs(x) <= 1 && Math.abs(y) <= 1 ? { x, y } : null);
    };
    const leave = () => engine.current?.point(null);
    const scroll = () => engine.current?.scrolled(Math.min(1, window.scrollY / canvas.clientHeight));
    const view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); });
    const size = new ResizeObserver(() => engine.current?.resize());
    view.observe(canvas);
    size.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", run);
    return () => {
      gone = true;
      view.disconnect();
      size.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", run);
      engine.current?.destroy();
      engine.current = undefined;
    };
  }, []);

  const toggle = () => {
    held.current = !held.current;
    setPaused(held.current);
    if (held.current) engine.current?.stop();
    else engine.current?.start();
  };

  return (
    <>
      {failed ? (
        <Image src="/media/home/poster.avif" alt="" fill unoptimized className="mono object-cover opacity-60" />
      ) : (
        <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />
      )}
      {!failed && !still && (
        <button type="button" onClick={toggle} aria-label={paused ? "Play the city animation" : "Pause the city animation"} className="absolute top-3 right-[clamp(20px,4vw,60px)] z-10 flex size-11 items-center justify-center rounded-full text-dim transition-colors duration-200 hover:text-fg">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M3.5 1.5v11l8.5-5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} />
          </svg>
        </button>
      )}
    </>
  );
}

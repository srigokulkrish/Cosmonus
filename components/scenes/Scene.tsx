"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SceneEngine } from "./engine";

export type SceneName = "globe" | "homes" | keyof typeof import("./scenes").scenes;

/**
 * A scene made of light. Loads after the words, stops off screen, and holds still under reduced motion. At the top of the page
 * scrolling lifts away from it. With `arrive`, at the end, scrolling comes down to it and it is built as it is reached.
 */
export function Scene({ name = "globe", arrive = false }: { name?: SceneName; arrive?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const engine = useRef<SceneEngine | undefined>(undefined);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const held = useRef(false);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let gone = false;
    let seen = !arrive;
    let loading = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const run = () => (seen && !document.hidden && !held.current ? engine.current?.start() : engine.current?.stop());

    const height = () => {
      if (!arrive) return Math.min(1, window.scrollY / canvas.clientHeight);
      return Math.max(-0.3, Math.min(1, canvas.getBoundingClientRect().top / window.innerHeight));
    };
    const load = () => {
      if (loading) return;
      loading = true;
      const plan = name === "globe" ? import("./globe").then((m) => m.load()) : name === "homes" ? import("./streets").then((m) => m.load()) : import("./scenes").then((m) => m.scenes[name]);
      void Promise.all([import("./engine"), plan]).then(([{ SceneEngine: Engine }, scene]) => {
        if (gone) return;
        setStill(calm);
        try {
          engine.current = new Engine(canvas, scene, { share: coarse ? 0.5 : arrive && !scene.fine ? 0.85 : 1, maxDpr: coarse ? 1.5 : 2, still: calm });
          engine.current.scrolled(calm && arrive ? 0 : height());
          engine.current.resize();
          run();
          canvas.style.opacity = "1";
        } catch {
          setFailed(true);
        }
      }).catch(() => { if (!gone) setFailed(true); });
    };
    // At the top of a page the words, the form and everything else come first.
    let wait = 0;
    const idle = () => { wait = window.setTimeout(load, 300); };
    if (!arrive) {
      if (document.readyState === "complete") idle();
      else window.addEventListener("load", idle, { once: true });
    }

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = canvas.getBoundingClientRect();
      const x = ((e.clientX - b.left) / b.width) * 2 - 1, y = 1 - ((e.clientY - b.top) / b.height) * 2;
      engine.current?.point(Math.abs(x) <= 1 && Math.abs(y) <= 1 ? { x, y } : null);
    };
    const leave = () => engine.current?.point(null);
    const scroll = () => engine.current?.scrolled(height());
    // Arriving: fetched a little early, but nothing is built until a third of it can be seen.
    let built = !arrive;
    const view = new IntersectionObserver(([e]) => {
      if (arrive && e.isIntersecting) load();
      built ||= e.intersectionRatio > 0.3;
      seen = e.isIntersecting && built;
      run();
    }, arrive ? { rootMargin: "200px 0px", threshold: [0, 0.3, 0.5] } : undefined);
    const size = new ResizeObserver(() => engine.current?.resize());
    view.observe(canvas);
    size.observe(canvas);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("visibilitychange", run);
    return () => {
      gone = true;
      window.clearTimeout(wait);
      window.removeEventListener("load", idle);
      view.disconnect();
      size.disconnect();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("visibilitychange", run);
      engine.current?.destroy();
      engine.current = undefined;
    };
  }, [arrive, name]);

  const toggle = () => {
    held.current = !held.current;
    setPaused(held.current);
    if (held.current) engine.current?.stop();
    else engine.current?.start();
  };

  return (
    <>
      {failed ? name === "globe" && (
        <Image src="/media/home/poster.avif" alt="" fill unoptimized className="mono object-cover opacity-60" />
      ) : (
        <canvas ref={ref} aria-hidden="true" className="turn absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />
      )}
      {!failed && !still && (
        <button type="button" onClick={toggle} aria-label={paused ? "Play the background animation" : "Pause the background animation"} className={`absolute ${arrive ? "top-21" : "top-3"} right-[clamp(20px,4vw,60px)] z-10 flex size-11 items-center justify-center rounded-full text-dim transition-colors duration-200 hover:text-fg`}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M3.5 1.5v11l8.5-5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} />
          </svg>
        </button>
      )}
    </>
  );
}

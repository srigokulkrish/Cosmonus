"use client";

import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/**
 * The site's motion, in one place (rules: wiki/design-system.md, Motion). Pages are complete without it: only what is still below
 * the screen is held back, and it is shown once, as it arrives. Nothing here runs under reduced motion.
 *   data-reveal         rises into place            data-reveal="list"   its children do, one after another
 *   data-reveal="words" a title, word by word       data-reveal="image"  uncovered from the top, settling from a slight zoom
 *   data-reveal="play"  CSS animations inside wait until it is seen (also every drawn map, for its pins)
 */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function show(el: HTMLElement) {
  const kind = el.dataset.wait;
  el.removeAttribute("data-wait");
  if (kind === "play") return; // the stylesheet takes over
  if (kind === "image") {
    el.animate({ clipPath: ["inset(0 0 100% 0)", "inset(0)"] }, { duration: 600, easing: EASE });
    el.querySelectorAll("img, video").forEach((m) => m.animate({ scale: [1.08, 1] }, { duration: 600, easing: EASE }));
    return;
  }
  const parts = kind === "list" || kind === "words" ? [...el.children] : [el];
  const step = Math.min(kind === "words" ? 45 : 70, 360 / parts.length);
  parts.forEach((p, i) => p.animate({ opacity: [0, 1], transform: [`translateY(${kind === "words" ? "0.35em" : "18px"})`, "none"] }, { duration: 560, delay: i * step, easing: EASE, fill: "backwards" }));
}

export function Motion() {
  const pathname = usePathname();
  const first = useRef(true);

  // A new page comes up out of the dark; the header stays where it is.
  useLayoutEffect(() => {
    if (first.current) first.current = false;
    else if (!calm()) document.getElementById("main")?.animate({ opacity: [0, 1] }, { duration: 380, easing: "ease-out" });
  }, [pathname]);

  useEffect(() => {
    if (calm()) return;
    const held = new Set<HTMLElement>();
    const seen = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        seen.unobserve(el);
        held.delete(el);
        show(el);
      }
    }, { rootMargin: "0px 0px -3% 0px" });
    // Whatever a fast scroll or a jump has passed is simply there, without a performance.
    let frame = 0;
    const passed = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const el of held) {
          if (el.getBoundingClientRect().bottom > 0) continue;
          seen.unobserve(el);
          held.delete(el);
          el.removeAttribute("data-wait");
        }
      });
    };
    window.addEventListener("scrollend", passed);
    for (const el of document.querySelectorAll<HTMLElement>("main [data-reveal], main .sx-map")) {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.97) continue;
      el.dataset.wait = el.dataset.reveal === undefined ? "play" : el.dataset.reveal || "rise";
      held.add(el);
      seen.observe(el);
    }
    const all = () => held.forEach((el) => el.removeAttribute("data-wait"));
    window.addEventListener("beforeprint", all);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scrollend", passed);
      all();
      window.removeEventListener("beforeprint", all);
    };
  }, [pathname]);

  // Buttons lean a few pixels toward a mouse, and light up under it.
  useEffect(() => {
    if (calm() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let on: HTMLElement | null = null;
    const let_go = () => {
      if (on) on.style.translate = "";
      on = null;
    };
    const move = (e: PointerEvent) => {
      const btn = (e.target as Element).closest?.<HTMLElement>(".btn") ?? null;
      if (btn !== on) let_go();
      if (!btn) return;
      on = btn;
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      btn.style.setProperty("--mx", `${x}px`);
      btn.style.setProperty("--my", `${y}px`);
      if (btn.dataset.still === undefined) btn.style.translate = `${((x / r.width - 0.5) * 8).toFixed(1)}px ${((y / r.height - 0.5) * 6).toFixed(1)}px`;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", let_go);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", let_go);
    };
  }, []);
  return null;
}

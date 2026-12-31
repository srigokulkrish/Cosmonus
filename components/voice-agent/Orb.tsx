"use client";

import { useEffect, useRef } from "react";
import type { OrbEngine, OrbSignal } from "./orb-engine";

type Size = "full" | "compact" | "mini";

/** Particle budgets by use; phones get fewer, and the engine lowers them again if frames run long. */
const PRESETS: Record<Size, { particles: number; phone: number; fit: number; maxDpr: number; maxFps?: number }> = {
  full: { particles: 30000, phone: 12000, fit: 0.5, maxDpr: 1.75 },
  compact: { particles: 11000, phone: 7000, fit: 0.56, maxDpr: 2 },
  mini: { particles: 1500, phone: 1100, fit: 0.66, maxDpr: 2, maxFps: 30 },
};

/**
 * The living orb on a transparent canvas; place it on something dark. Fills its parent. The shader code loads only
 * when the orb is near the screen, and it stops drawing off screen and in hidden tabs.
 */
export function Orb({ signal, size = "full", lift = 0, className = "" }: { signal: OrbSignal; size?: Size; lift?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let engine: OrbEngine | undefined;
    let gone = false;
    let loading = false;
    let near = false;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const phone = window.matchMedia("(pointer: coarse)").matches || (navigator.hardwareConcurrency ?? 8) <= 4;
    const { particles, phone: fewer, ...preset } = PRESETS[size];

    const update = () => (near && !document.hidden ? engine?.start() : engine?.stop());
    const load = async () => {
      if (loading) return;
      loading = true;
      const { OrbEngine: Engine, drawStillOrb } = await import("./orb-engine");
      if (gone) return;
      try {
        engine = new Engine(canvas, signal, { ...preset, particles: phone ? fewer : particles, maxDpr: phone ? Math.min(1.5, preset.maxDpr) : preset.maxDpr, lift, calm });
        update();
      } catch {
        drawStillOrb(canvas, preset.fit, lift);
      }
      canvas.style.opacity = "1";
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) void load();
        update();
      },
      { rootMargin: "120px" },
    );
    const sized = new ResizeObserver(() => engine?.resize());
    seen.observe(canvas);
    sized.observe(canvas);
    document.addEventListener("visibilitychange", update);
    return () => {
      gone = true;
      seen.disconnect();
      sized.disconnect();
      document.removeEventListener("visibilitychange", update);
      engine?.destroy();
    };
  }, [signal, size, lift]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-0 transition-opacity duration-[1600ms] ${className}`}
    />
  );
}

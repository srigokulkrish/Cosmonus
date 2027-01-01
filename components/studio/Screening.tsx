"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Film } from "@/components/ui/Film";
import type { Clip } from "@/content/studio";

/** One screen and a choice of films. */
export function Screening({ clips }: { clips: Clip[] }) {
  const [at, setAt] = useState(0);
  const [look, setLook] = useState<number | null>(null);
  const wait = useRef(0);
  const peek = (i: number | null) => {
    clearTimeout(wait.current);
    if (i === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches) setLook(null);
    else wait.current = window.setTimeout(() => setLook(i), 220);
  };
  const clip = clips[at];
  return (
    <div>
      <Film key={clip.src} first src={clip.src} poster={clip.poster} label={clip.label} className="fade-in h-[clamp(260px,76svh,900px)] w-full" />
      <div className="shell grid12 gap-y-8 pt-8">
        <div key={at} aria-live="polite" className="swap flex flex-col gap-2 lg:col-span-4">
          <h2 className="t-h3">{clip.title}</h2>
          <p className="t-body text-dim">{clip.note}</p>
          <p className="t-small text-dim tabular-nums">{clip.specs}</p>
        </div>
        <ul className="grid list-none grid-cols-3 gap-3 p-0 sm:grid-cols-5 lg:col-span-8">
          {clips.map((c, i) => (
            <li key={c.src}>
              <button type="button" aria-pressed={i === at} aria-label={`Show ${c.title}`} onClick={() => setAt(i)} onPointerEnter={(e) => e.pointerType === "mouse" && peek(i)} onPointerLeave={() => peek(null)} className={`relative block aspect-video w-full overflow-hidden transition-opacity duration-200 ${i === at ? "outline-2 outline-offset-4 outline-fg" : "opacity-55 hover:opacity-100"}`}>
                <Image src={c.poster} alt="" fill sizes="240px" className="object-cover" />
                {/* A look at the film before choosing it. */}
                {look === i && i !== at && <video src={c.src} muted autoPlay loop playsInline aria-hidden="true" className="fade-in absolute inset-0 h-full w-full object-cover" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

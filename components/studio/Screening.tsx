"use client";

import Image from "next/image";
import { useState } from "react";
import { Film } from "@/components/ui/Film";
import type { Clip } from "@/content/studio";

/** One screen and a choice of films. */
export function Screening({ clips }: { clips: Clip[] }) {
  const [at, setAt] = useState(0);
  const clip = clips[at];
  return (
    <div>
      <Film key={clip.src} first src={clip.src} poster={clip.poster} label={clip.label} className="h-[clamp(260px,76svh,900px)] w-full" />
      <div className="shell grid12 gap-y-8 pt-8">
        <div aria-live="polite" className="flex flex-col gap-2 lg:col-span-4">
          <h2 className="t-h3">{clip.title}</h2>
          <p className="t-body max-w-[40ch] text-dim">{clip.note}</p>
          <p className="t-small text-dim tabular-nums">{clip.specs}</p>
        </div>
        <ul className="grid list-none grid-cols-3 gap-3 p-0 sm:grid-cols-5 lg:col-span-8">
          {clips.map((c, i) => (
            <li key={c.src}>
              <button type="button" aria-pressed={i === at} aria-label={`Show ${c.title}`} onClick={() => setAt(i)} className={`relative block aspect-video w-full overflow-hidden transition-opacity duration-200 ${i === at ? "outline-2 outline-offset-4 outline-fg" : "opacity-55 hover:opacity-100"}`}>
                <Image src={c.poster} alt="" fill sizes="240px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

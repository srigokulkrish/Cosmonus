"use client";

import Image from "next/image";
import { useState } from "react";
import type { City } from "@/content/cities";

// The map is public/media/maps/india.webp: coast, rivers, roads and towns from Natural Earth (public domain), covering exactly this
// box, so a city's latitude and longitude put it in its place. It draws no borders on purpose.
const W = [67, 94.5], N = [6.5, 33];
const SQUASH = Math.cos((20 * Math.PI) / 180);
const WIDE = (W[1] - W[0]) * SQUASH, TALL = N[1] - N[0];

/**
 * Where a product is open: its cities as points, each where it really is, beside the same cities by name. Pointing at a group or a
 * name lights it on the map.
 */
export function CityMap({ groups, tone, named }: { groups: { state?: string; cities: City[] }[]; /** Point colour, a CSS colour. */ tone: string; /** Cities always named on the map, and which side the name sits. */ named: Record<string, "left" | "right"> }) {
  const [on, setOn] = useState<string | null>(null);
  const lit = (state: string | undefined, name: string) => on === null || on === state || on === name;
  return (
    <div className="grid12 items-center gap-y-10">
      <div aria-hidden="true" className="relative w-full overflow-hidden rounded-[4px] bg-bg-2 max-sm:-mx-[clamp(20px,4vw,60px)] max-sm:w-auto max-sm:rounded-none lg:col-span-8" style={{ aspectRatio: WIDE / TALL }}>
        <Image src="/media/maps/india.webp" alt="" fill quality={85} sizes="(width >= 64rem) 66vw, 100vw" className="turn object-cover" />
        {groups.flatMap((g) => g.cities.map(([name, lat, lng]) => {
          const bright = lit(g.state, name), side = named[name];
          const say = on === name || (side && bright) || (on !== null && on === g.state && g.cities.length < 5);
          return (
            <span key={name} onPointerEnter={() => setOn(name)} onPointerLeave={(e) => e.pointerType === "mouse" && setOn(null)} className={`absolute size-4 -translate-1/2 transition-opacity duration-300 ${say ? "z-10" : ""}`} style={{ left: `${((lng - W[0]) * SQUASH * 100) / WIDE}%`, top: `${((N[1] - lat) * 100) / TALL}%`, opacity: bright ? 1 : 0.3 }}>
              <span className={`absolute top-1/2 left-1/2 size-1.5 -translate-1/2 rounded-full ring-2 ring-(color:--ring) transition-transform duration-300 lg:size-2 ${on !== null && bright ? "scale-150" : ""}`} style={{ background: tone }} />
              {say && <span className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-[12px] font-medium whitespace-nowrap [text-shadow:0_0_3px_var(--halo),0_0_3px_var(--halo),0_0_8px_var(--halo)] lg:text-[14px] ${side === "left" ? "right-4" : "left-4"}`}>{name}</span>}
            </span>
          );
        }))}
      </div>
      <div className="lg:col-span-4" onPointerLeave={() => setOn(null)}>
        {groups.length > 1 ? (
          <ul className="list-none border-b border-line p-0">
            {groups.map((g) => (
              <li key={g.state} onPointerEnter={() => setOn(g.state!)} className="border-t border-line py-4">
                <p className="flex items-baseline justify-between gap-4"><span className="text-[19px] tracking-[-0.015em]">{g.state}</span><span className="text-dim tabular-nums">{g.cities.length}</span></p>
                <p className="t-small mt-1 text-dim">{g.cities.map(([c]) => c).join(", ")}</p>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="grid list-none grid-cols-2 gap-x-(--gut) border-b border-line p-0">
            {groups[0].cities.map(([name]) => <li key={name} onPointerEnter={() => setOn(name)} className="border-t border-line py-2.5 text-dim transition-colors duration-200 hover:text-fg">{name}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}

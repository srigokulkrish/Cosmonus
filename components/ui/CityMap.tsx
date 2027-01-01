"use client";

import { useState } from "react";
import type { City } from "@/content/cities";

// Cities are plotted from their latitude and longitude. No coastline or border is drawn.
const W = [68.5, 92.5], N = [8, 31.6];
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
      <div aria-hidden="true" className="relative mx-auto w-full max-w-[640px] lg:col-span-8" style={{ aspectRatio: WIDE / TALL }}>
        {groups.flatMap((g) => g.cities.map(([name, lat, lng]) => {
          const bright = lit(g.state, name), side = named[name];
          const say = on === name || (side && bright) || (on !== null && on === g.state && g.cities.length < 5);
          return (
            <span key={name} className={`absolute transition-opacity duration-300 ${say ? "z-10" : ""}`} style={{ left: `${((lng - W[0]) * SQUASH * 100) / WIDE}%`, top: `${((N[1] - lat) * 100) / TALL}%`, opacity: bright ? 1 : 0.22 }}>
              <span className={`absolute size-2.5 -translate-1/2 rounded-full transition-transform duration-300 lg:size-3 ${on !== null && bright ? "scale-150" : ""}`} style={{ background: tone, boxShadow: `0 0 0 5px color-mix(in srgb, ${tone} 22%, transparent)` }} />
              {say && <span className={`absolute z-10 -translate-y-1/2 text-[13px] [text-shadow:0_0_4px_#070707,0_0_4px_#070707,0_0_8px_#070707] whitespace-nowrap lg:text-[15px] ${side === "left" ? "right-3.5" : "left-3.5"}`}>{name}</span>}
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

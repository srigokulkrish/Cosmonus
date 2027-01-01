"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import { ICONS } from "./icons";

type Home = { x: number; y: number; type: string; icon: keyof typeof ICONS; pin: string; rent: string; deposit: string; title: string; spec: string; wide?: boolean };

// Examples, as the page says: no real listing, owner or address.
const homes: Home[] = [
  { x: 22, y: 38, type: "apartment", icon: "building-2", pin: "₹18K · 2BHK", rent: "₹18,000", deposit: "₹60K dep.", title: "2 BHK flat on a quiet street", spec: "Apartment, unfurnished" },
  { x: 44, y: 32, type: "pg", icon: "bed-double", pin: "₹8.5K", rent: "₹8,500", deposit: "₹10K dep.", title: "Room in a PG, meals included", spec: "PG, furnished" },
  { x: 62, y: 46, type: "apartment", icon: "building-2", pin: "₹24K · 3BHK", rent: "₹24,000", deposit: "₹1L dep.", title: "3 BHK flat near the metro", spec: "Apartment, semi-furnished" },
  { x: 30, y: 60, type: "house", icon: "house", pin: "₹32K · 3BHK", rent: "₹32,000", deposit: "₹1.5L dep.", title: "3 BHK house with a terrace", spec: "House, semi-furnished" },
  { x: 80, y: 60, type: "short", icon: "luggage", pin: "₹2.2K", rent: "₹2,200", deposit: "per night", title: "Studio for a short stay", spec: "Short stay, furnished" },
  { x: 50, y: 72, type: "commercial", icon: "store", pin: "₹45K", rent: "₹45,000", deposit: "₹3L dep.", title: "Shop on a main road", spec: "Commercial, ground floor", wide: true },
  { x: 15, y: 82, type: "land", icon: "land-plot", pin: "₹12K", rent: "₹12,000", deposit: "₹50K dep.", title: "Open plot beside the road", spec: "Plot", wide: true },
];

/** The map on the StayOnMap page, with pins that open. `base` is the drawn map under them. */
export function LiveMap({ base }: { base: ReactNode }) {
  const [at, setAt] = useState(2);
  const home = homes[at];
  return (
    <>
      {base}
      <div role="group" aria-label="Example homes on the map. Choose one to see it." className="sx-map !absolute inset-0 z-[3] !bg-transparent">
        {homes.map((h, i) => (
          <button key={h.pin} type="button" aria-pressed={i === at} aria-label={`${h.title}, ${h.rent}`} onClick={() => setAt(i)} style={{ left: `${h.x}%`, top: `${h.y}%`, "--i": i } as CSSProperties} className={`pin t-${h.type} cursor-pointer transition-[scale,box-shadow,background-color] duration-200 before:absolute before:-inset-2 hover:scale-110 ${i === at ? "sel" : ""} ${h.wide ? "max-sm:!hidden" : ""}`}>
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[h.icon] }} />
            {h.pin}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="absolute right-5 bottom-5 left-5 z-[4] sm:left-auto sm:w-[340px] lg:top-8 lg:right-[clamp(20px,4vw,60px)] lg:bottom-auto">
        <div className="panel !w-full !max-w-none">
          <div key={at} className="swap">
            <p className="flex items-baseline justify-between gap-4"><b className="text-[22px] tracking-[-0.02em]">{home.rent}</b><span className="text-sm text-[var(--s-500)]">{home.deposit}</span></p>
            <p className="mt-2 text-[17px] font-semibold">{home.title}</p>
            <p className="mt-1 text-sm text-[var(--s-500)]">{home.spec}. Example</p>
          </div>
        </div>
      </div>
    </>
  );
}

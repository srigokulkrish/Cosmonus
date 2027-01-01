"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ICONS, type IconName } from "./icons";
import { TALL_M, WIDE_M, areas, groceries, hospitals, schools, stations } from "./places";

type Home = { x: number; y: number; type: string; icon: IconName; pin: string; rent: string; deposit: string; title: string; spec: string };

// Examples, as the page says: no real listing, owner or address. The streets, stations and places round them are real.
const homes: Home[] = [
  { x: 62, y: 66, type: "apartment", icon: "building-2", pin: "₹24K · 2BHK", rent: "₹24,000", deposit: "₹1L deposit", title: "2 BHK flat in Adyar", spec: "Apartment, semi-furnished" },
  { x: 53.5, y: 42, type: "apartment", icon: "building-2", pin: "₹32K · 3BHK", rent: "₹32,000", deposit: "₹1.5L deposit", title: "3 BHK flat in Kotturpuram", spec: "Apartment, unfurnished" },
  { x: 68.5, y: 26, type: "house", icon: "house", pin: "₹28K · 2BHK", rent: "₹28,000", deposit: "₹1.2L deposit", title: "2 BHK house in Mandaveli", spec: "House, semi-furnished" },
  { x: 74, y: 69, type: "short", icon: "luggage", pin: "₹2.2K", rent: "₹2,200", deposit: "per night", title: "Studio in Besant Nagar", spec: "Short stay, furnished" },
  { x: 31, y: 31, type: "pg", icon: "bed-double", pin: "₹8.5K", rent: "₹8,500", deposit: "₹10K deposit", title: "PG room in Saidapet", spec: "PG, meals included" },
];

const layers = [
  { id: "stations", name: "Stations", icon: "train-front", at: stations.map(([, x, y]) => [x, y]) },
  { id: "groceries", name: "Groceries", icon: "shopping-basket", at: groceries },
  { id: "hospitals", name: "Hospitals", icon: "shield-check", at: hospitals },
  { id: "schools", name: "Schools", icon: "landmark", at: schools },
] satisfies { id: string; name: string; icon: IconName; at: number[][] }[];

const metres = (a: { x: number; y: number }, x: number, y: number) => Math.hypot(((a.x - x) / 100) * WIDE_M, ((a.y - y) / 100) * TALL_M);
const say = (m: number) => (m < 1000 ? `${Math.round(m / 50) * 50} m` : `${(m / 1000).toFixed(1)} km`);
const near = (h: Home, at: number[][]) => at.filter(([x, y]) => metres(h, x, y) <= 1000).length;
const Icon = ({ name }: { name: IconName }) => <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />;

/** The map always fills its box. */
function clamp(x: number, y: number, box: HTMLElement, stage: HTMLElement) {
  const mx = (stage.offsetWidth - box.clientWidth) / 2, my = (stage.offsetHeight - box.clientHeight) / 2;
  return { x: Math.max(-mx, Math.min(mx, x)), y: Math.max(-my, Math.min(my, y)) };
}
/** Where the map has to be for a home to sit in the middle of the part its card does not cover. */
function centred(h: Home, box: HTMLElement, stage: HTMLElement) {
  const wide = box.clientWidth >= 1024;
  return clamp((0.5 - h.x / 100) * stage.offsetWidth - (wide ? box.clientWidth * 0.06 : 0), (0.5 - h.y / 100) * stage.offsetHeight - (wide ? 0 : box.clientHeight * 0.16), box, stage);
}

/** South Chennai as it is, with example homes on it. Drag to look around, choose a pin to open it, choose a layer to see what is there. */
export function LiveMap() {
  const [at, setAt] = useState(0);
  const [layer, setLayer] = useState("stations");
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
  const home = homes[at];
  const [name, sx, sy] = stations.reduce((a, b) => (metres(home, b[1], b[2]) < metres(home, a[1], a[2]) ? b : a));

  useEffect(() => {
    const again = () => setPan(centred(homes[at], box.current!, stage.current!));
    again();
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
  }, [at]);

  const down = (e: PointerEvent) => {
    if (e.button === 0) drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, px: pan.x, py: pan.y, moved: false };
  };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) < 6) return;
    if (!d.moved) { d.moved = true; setHeld(true); box.current!.setPointerCapture(e.pointerId); }
    setPan(clamp(d.px + dx, d.py + dy, box.current!, stage.current!));
  };
  const up = () => { drag.current = null; setHeld(false); };

  return (
    <div ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onScroll={(e) => e.currentTarget.scrollTo(0, 0)} className={`sx-map !absolute inset-0 !h-full touch-pan-y !rounded-none select-none [container-type:size] ${held ? "cursor-grabbing" : "cursor-grab"}`}>
      <div ref={stage} className={`absolute top-1/2 left-1/2 aspect-[2/1] w-[max(118cqw,300cqh)] lg:w-[max(118cqw,236cqh)] ${held ? "" : "transition-transform duration-700 ease-out"}`} style={{ transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))` }}>
        <Image src="/media/maps/chennai.webp" alt="" fill preload quality={85} sizes="(width >= 64rem) max(118vw, 1700px), 1000px" draggable={false} className="turn object-cover" />
        {areas.map(([n, x, y]) => <span key={n} aria-hidden="true" style={{ left: `${x}%`, top: `${y}%` }} className="area">{n}</span>)}
        <span aria-hidden="true" style={{ left: "36.5%", top: "76%" }} className="area wood">Guindy National Park</span>
        <span aria-hidden="true" style={{ left: "90%", top: "58%" }} className="area sea">Bay of Bengal</span>
        {layers.map((l) => (
          <div key={l.id} aria-hidden="true" className={`transition-opacity duration-300 ${l.id === layer ? "" : "opacity-0"}`}>
            {l.at.map(([x, y], i) => <span key={i} className="spot" style={{ left: `${x}%`, top: `${y}%` }}>{l.id === "stations" && <Icon name="train-front" />}</span>)}
          </div>
        ))}
        <svg aria-hidden="true" viewBox="0 0 200 100" className="pointer-events-none absolute inset-0 h-full w-full"><path key={at} pathLength={1} d={`M${home.x * 2} ${home.y}L${sx * 2} ${sy}`} className="route" fill="none" stroke="var(--brand-700)" strokeWidth={2} vectorEffect="non-scaling-stroke" /></svg>
        <div role="group" aria-label="Example homes on a map of Chennai. Choose one to see it.">
          {homes.map((h, i) => (
            <button key={h.pin} type="button" aria-pressed={i === at} aria-label={`${h.pin}, ${h.title}`} onClick={() => setAt(i)} style={{ left: `${h.x}%`, top: `${h.y}%`, "--i": i } as CSSProperties} className={`pin t-${h.type} cursor-pointer transition-[scale,box-shadow,background-color] duration-200 before:absolute before:-inset-2 hover:scale-110 ${i === at ? "sel" : ""}`}>
              <Icon name={h.icon} />
              {h.pin}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="What to show around the homes" onPointerDown={(e) => e.stopPropagation()} className="absolute top-4 right-4 left-4 z-[4] rail cursor-default gap-2 lg:top-8 lg:right-auto lg:left-[clamp(20px,4vw,60px)]">
        {layers.map((l) => (
          <button key={l.id} type="button" aria-pressed={l.id === layer} onClick={() => setLayer(l.id)} className={`chip min-h-11 shrink-0 ${l.id === layer ? "on" : ""}`}><Icon name={l.icon} />{l.name}</button>
        ))}
      </div>

      <div aria-live="polite" onPointerDown={(e) => e.stopPropagation()} className="absolute right-4 bottom-10 left-4 z-[4] cursor-default select-text sm:left-auto sm:w-[360px] lg:top-8 lg:right-[clamp(20px,4vw,60px)] lg:bottom-auto">
        <div className="panel !w-full">
          <div key={at} className="swap">
            <p className="flex items-baseline justify-between gap-4"><b className="text-[22px] tracking-[-0.02em]">{home.rent}</b><span className="text-sm text-[var(--s-500)]">{home.deposit}</span></p>
            <p className="mt-1.5 text-[17px] font-semibold">{home.title}</p>
            <p className="mt-0.5 text-sm text-[var(--s-500)]">{home.spec}. Example home</p>
            <dl className="mt-3.5 border-t border-[var(--s-100)] pt-3 text-sm [&>div]:flex [&>div]:justify-between [&>div]:gap-4 [&>div]:py-1 [&_dd]:m-0 [&_dd]:font-semibold [&_dt]:text-[var(--s-500)]">
              <div><dt>{name} station</dt><dd>{say(metres(home, sx, sy))}</dd></div>
              <div><dt>Groceries within 1 km</dt><dd>{near(home, groceries)}</dd></div>
              <div><dt>Hospitals within 1 km</dt><dd>{near(home, hospitals)}</dd></div>
            </dl>
          </div>
        </div>
      </div>
      <p className="absolute bottom-2 left-4 z-[4] text-[12px] text-[var(--s-500)] lg:left-[clamp(20px,4vw,60px)]">Example homes on a real map. © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap contributors</a></p>
    </div>
  );
}

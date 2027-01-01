import type { CSSProperties } from "react";
import { Icon, type Colour } from "./Happenous";
import type { IconName } from "./icons";

/** The map behind the Happenous header, after the one on happenous.com, at night. Drawn, and of no real place. */
export function HeaderMap() {
  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      <svg viewBox="0 0 1440 760" preserveAspectRatio="xMaxYMid slice" className="h-full w-full" fill="none">
        <path d="M0 0h1440v760H0z" fill="#24140c" />
        <path d="M1345 0c-40 120 34 190 8 300s-62 170-22 280 40 120 30 180h79V0z" fill="#12252f" />
        <ellipse cx="742" cy="610" rx="150" ry="92" fill="#1c2a17" /><ellipse cx="1210" cy="640" rx="130" ry="76" fill="#1c2a17" /><ellipse cx="330" cy="110" rx="170" ry="80" fill="#1c2a17" />
        <g stroke="#3d2517" strokeLinecap="round">
          <path strokeWidth="15" d="M-20 236C300 210 560 262 860 226s340-30 620-64M-20 590c340 40 640-34 920-8s360-28 560-70M836-20c-22 220 34 420 4 800M1196-20c30 240-36 470 6 800M420-20c-26 260 40 520 6 800" />
          <path strokeWidth="6" d="M-20 400c420-26 760 34 1380-20M630-20c16 260-24 560 10 800M1020-20c-14 260 24 520-6 800M210-20c20 250-20 520 8 800M-20 90c460 24 900-26 1370 6M-20 700c420-30 900 30 1380-10" />
        </g>
        <path d="M560 742c70-40 62-150 140-196s150 26 226-30 60-150 150-206 128-26 190-110 50-110 92-160" stroke="#fc4c02" strokeWidth="4" strokeLinecap="round" className="route" pathLength={1} />
        <g fill="#fc4c02" stroke="#fff" strokeWidth="4"><circle cx="700" cy="546" r="9" /><circle cx="1266" cy="200" r="9" /></g>
      </svg>
      <div className="absolute inset-0 bg-linear-to-r from-happenous via-happenous/80 via-35% to-transparent to-75% max-lg:bg-none max-lg:bg-happenous/60" />
    </div>
  );
}

const around: { c: Colour; icon: IconName; name: string; note: string; at: CSSProperties; side: "left" | "right" }[] = [
  { c: "sun", icon: "footprints", name: "Running", note: "6:30 AM", at: { right: "calc(100% - 30px)", top: "13%" }, side: "left" },
  { c: "mint", icon: "camera", name: "Photo walk", note: "Today", at: { left: "calc(100% - 30px)", top: "21%" }, side: "right" },
  { c: "peach", icon: "coffee", name: "Coffee", note: "4 going", at: { right: "calc(100% - 30px)", top: "42%" }, side: "left" },
  { c: "grass", icon: "feather", name: "Badminton", note: "Tonight", at: { right: "calc(100% - 30px)", top: "72%" }, side: "left" },
  { c: "sky", icon: "bike", name: "Cycling", note: "Sunday", at: { left: "calc(100% - 30px)", top: "54%" }, side: "right" },
  { c: "blush", icon: "hand", name: "Pottery", note: "1 spot left", at: { left: "calc(100% - 30px)", top: "80%" }, side: "right" },
];

/** What is on around you, pinned about the phone. Examples. */
export function Around() {
  return around.map((a) => (
    <span key={a.name} style={a.at} className={`c-${a.c} absolute z-10 items-center gap-2.5 rounded-full border border-white/10 bg-[#1a1a1b] py-1.5 pr-4 pl-1.5 text-sm whitespace-nowrap shadow-[0_14px_32px_-10px_rgb(0_0_0/0.8)] hidden ${a.side === "left" ? "sm:flex" : "sm:flex lg:hidden xl:flex"}`}>
      <span className="flex size-8 items-center justify-center rounded-full bg-(--c) text-base text-(--ci)"><Icon name={a.icon} /></span>
      <b className="font-semibold">{a.name}</b><span className="text-[#a6a6ac]">{a.note}</span>
    </span>
  ));
}

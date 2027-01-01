import type { CSSProperties } from "react";
import { Icon, type Colour } from "./Happenous";
import type { IconName } from "./icons";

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

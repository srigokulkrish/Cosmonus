"use client";

import { useState } from "react";
import { ICONS, type IconName } from "./icons";

const icons: IconName[] = ["footprints", "coffee", "bike", "feather", "book-open", "camera", "mountain", "palette", "dices", "flower-2"];

/** The cities Happenous is live in, moving left to right on its orange. Stops under the pointer, on the button and under reduced motion. */
export function CityStrip({ cities }: { cities: string[] }) {
  const [still, setStill] = useState(false);
  const row = (copy: boolean) => (
    <ul aria-hidden={copy || undefined} className={`m-0 flex shrink-0 list-none items-center p-0 ${copy ? "strip-copy" : ""}`}>
      {cities.map((city, i) => (
        <li key={city} className="flex items-center gap-3 pr-10 text-[22px] font-semibold tracking-[-0.02em] whitespace-nowrap lg:gap-4 lg:pr-14 lg:text-[30px]">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-6 lg:size-8" dangerouslySetInnerHTML={{ __html: ICONS[icons[i % icons.length]] }} />
          {city}
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Cities where Happenous is live" className="strip relative bg-happenous-brand text-white" data-still={still}>
      <div className="strip-window"><div className="strip-track py-5 lg:py-6">{row(false)}{row(true)}</div></div>
      <div className="strip-button absolute inset-y-0 left-0 flex items-center bg-linear-to-l from-transparent to-happenous-brand to-40% pr-12 pl-3 lg:pl-[calc(clamp(20px,4vw,60px)-15px)]">
        <button type="button" onClick={() => setStill(!still)} aria-label={still ? "Move the list of cities" : "Stop the list of cities"} className="flex size-11 items-center justify-center rounded-full hover:bg-black/15">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true"><path d={still ? "M3.5 1.5v11l8.5-5.5z" : "M3 2h3v10H3zM8 2h3v10H8z"} /></svg>
        </button>
      </div>
    </section>
  );
}

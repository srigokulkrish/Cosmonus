"use client";

import { useEffect, useRef, useState } from "react";
import { Gallery, type Work } from "./Gallery";

/** An example month: every piece in its own shape, in a row, under a line of its twenty-eight days. Choosing a day goes to its piece. */
export function MonthReel({ pieces, label }: { pieces: (Work & { day: number })[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  /** True while the row travels to a chosen day, so the days it passes do not light up instead. */
  const travelling = useRef(false);
  const rail = () => ref.current?.querySelector("ul");

  useEffect(() => {
    const ul = rail();
    if (!ul) return;
    // The reading point moves from the left edge to the right one, so the first and the last piece both get their turn.
    const read = () => {
      if (travelling.current) return;
      const x = ul.scrollLeft + ul.clientWidth * Math.min(0.98, ul.scrollLeft / Math.max(1, ul.scrollWidth - ul.clientWidth));
      setAt(Math.max(0, [...ul.children].findLastIndex((li) => (li as HTMLElement).offsetLeft - ul.offsetLeft <= x + 80)));
    };
    const arrive = () => { travelling.current = false; };
    ul.addEventListener("scroll", read, { passive: true });
    ul.addEventListener("scrollend", arrive);
    return () => {
      ul.removeEventListener("scroll", read);
      ul.removeEventListener("scrollend", arrive);
    };
  }, []);

  const go = (i: number) => {
    const ul = rail();
    const li = ul?.children[i] as HTMLElement | undefined;
    if (!ul || !li) return;
    const left = Math.max(0, Math.min(li.offsetLeft - ul.offsetLeft - parseFloat(getComputedStyle(ul).paddingLeft), ul.scrollWidth - ul.clientWidth));
    travelling.current = Math.abs(left - ul.scrollLeft) > 2;
    ul.scrollTo({ left, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    setAt(i);
  };

  return (
    <div ref={ref}>
      <div className="shell mt-10 mb-7 grid grid-cols-4 gap-x-3 lg:gap-x-6">
        {[0, 1, 2, 3].map((w) => (
          <div key={w}>
            <p className={`t-small transition-colors duration-300 ${Math.floor(pieces[at].day / 7) === w ? "" : "text-dim"}`}>Week {w + 1}</p>
            <div className="flex">
              {[0, 1, 2, 3, 4, 5, 6].map((d) => {
                const i = pieces.findIndex((p) => p.day === w * 7 + d);
                if (i < 0) return <span key={d} aria-hidden="true" className="flex h-11 flex-1 items-center"><span className="h-[3px] w-full bg-line" /></span>;
                return (
                  <button key={d} type="button" onClick={() => go(i)} aria-label={`${pieces[i].note}: ${pieces[i].title}`} aria-current={at === i || undefined} className="group flex h-11 flex-1 items-center">
                    <span className={`w-full transition-[height,background-color] duration-300 ease-out ${at === i ? "h-5 bg-violet" : "h-2.5 bg-silver group-hover:h-4"}`} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Gallery items={pieces} label={label} />
    </div>
  );
}

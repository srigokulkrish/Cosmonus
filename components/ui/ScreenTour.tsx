"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Device } from "./Device";

export type TourStep = { title: string; body: string; src: string; label: string };

/**
 * A journey through an app, on its real screens. Wide screens: the steps beside one phone; choosing a step slides the phone to it, and
 * the first time it is seen it walks through once by itself and stops. Small screens: one phone per step, in a row to swipe.
 */
export function ScreenTour({ steps, ground }: { steps: TourStep[]; /** Background class behind the phone. */ ground: string }) {
  const [at, setAt] = useState(0);
  const [walking, setWalking] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(width >= 64rem) and (prefers-reduced-motion: no-preference)").matches) return;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      setWalking(true);
    }, { threshold: 0.55 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!walking || at === steps.length - 1) return;
    const id = setTimeout(() => setAt(at + 1), 2400);
    return () => clearTimeout(id);
  }, [walking, at, steps.length]);

  const stop = () => setWalking(false);
  return (
    <>
      <div ref={ref} onPointerDown={stop} onPointerEnter={(e) => e.pointerType === "mouse" && stop()} className="grid12 items-stretch max-lg:hidden">
        <ol className="list-none self-center border-b border-line p-0 lg:col-span-4">
          {steps.map((s, i) => (
            <li key={s.title} className="border-t border-line">
              <h3>
                <button type="button" aria-expanded={at === i} onFocus={stop} onClick={() => { stop(); setAt(i); }} className={`t-h3 w-full py-5 text-left transition-colors duration-300 hover:text-fg ${at === i ? "text-fg" : "text-dim"}`}>
                  {i + 1}. {s.title}
                </button>
              </h3>
              <div inert={at !== i} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${at === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                <p className="t-body overflow-hidden text-dim"><span className="block pb-6">{s.body}</span></p>
              </div>
            </li>
          ))}
        </ol>
        <div className={`flex min-h-[760px] items-center justify-center overflow-hidden rounded-[4px] py-14 lg:col-span-8 ${ground}`}>
          <Device label={steps[at].label} className="w-[300px]">
            <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${at * 100}%)` }}>
              {steps.map((s, i) => (
                <div key={s.src} className={`relative h-full w-full shrink-0 transition-opacity duration-500 ${at === i ? "" : "opacity-30"}`}>
                  <Image src={s.src} alt="" fill sizes="300px" quality={85} className="object-cover object-top" />
                </div>
              ))}
            </div>
          </Device>
        </div>
      </div>
      <div className="lg:hidden">
      <ol aria-label="Steps, in order" tabIndex={0} className="rail -mx-[clamp(20px,4vw,60px)] gap-3 px-[clamp(20px,4vw,60px)]">
        {steps.map((s, i) => (
          <li key={s.title} className="flex w-[300px] shrink-0 snap-center flex-col gap-3">
            <div className={`flex h-[440px] justify-center overflow-hidden rounded-[4px] pt-8 ${ground}`}><Device src={s.src} label={s.label} className="w-[236px] self-start" /></div>
            <h3 className="t-h3 mt-2">{i + 1}. {s.title}</h3>
            <p className="t-body text-dim">{s.body}</p>
          </li>
        ))}
      </ol>
      </div>
    </>
  );
}

"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Three steps beside the phone they happen on. Choosing a step slides the phone to its screen. Seen for the first time, it walks
 * through once by itself and stops; choosing, pointing or reduced motion ends the walk.
 */
export function PhoneDemo({ steps, screens, scope, className = "" }: { steps: { title: string; body: string }[]; screens: { label: string; art: ReactNode }[]; /** The Happenous class names, for the phone only: the words beside it are ours. */ scope: string; className?: string }) {
  const [at, setAt] = useState(0);
  const [walking, setWalking] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Below 1024px the phone sits under the words, which would push it about.
    if (!el || !window.matchMedia("(width >= 64rem) and (prefers-reduced-motion: no-preference)").matches) return;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      setWalking(true);
    }, { threshold: 0.45 });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!walking || at === steps.length - 1) return;
    const id = setTimeout(() => setAt(at + 1), 2400);
    return () => clearTimeout(id);
  }, [walking, at, steps.length]);

  return (
    <div ref={ref} onPointerDown={() => setWalking(false)} onPointerEnter={(e) => e.pointerType === "mouse" && setWalking(false)} className={`grid12 items-center gap-y-10 ${className}`}>
      <ol className="list-none border-b border-line p-0 lg:col-span-8">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t border-line">
            <h3>
              <button type="button" aria-expanded={at === i} onFocus={() => setWalking(false)} onClick={() => { setWalking(false); setAt(i); }} className={`t-side w-full py-6 text-left transition-colors duration-300 hover:text-fg ${at === i ? "text-fg" : "text-dim"}`}>
                {i + 1}. {s.title}
              </button>
            </h3>
            <div inert={at !== i} className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${at === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <p className="t-lead max-w-[40rem] overflow-hidden text-dim"><span className="block pb-7">{s.body}</span></p>
            </div>
          </li>
        ))}
      </ol>
      <div role="img" aria-label={screens[at].label} className={`${scope} flex justify-center rounded-[4px] bg-happenous py-10 lg:col-span-4`}>
        <div className="phone" aria-hidden="true">
          <div className="screen">
            <div className="flex h-full transition-transform duration-500 ease-out" style={{ transform: `translateX(-${at * 100}%)` }}>
              {screens.map((s, i) => <div key={i} className={`flex h-full w-full shrink-0 flex-col transition-opacity duration-500 ${at === i ? "" : "opacity-30"}`}>{s.art}</div>)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";

type Step = { title: string; body: string };

/** Pick a request and see who should answer it: the route from the question to a rule, a model or a person lights up. */
export function Decide({ ask, steps, label }: { ask: { text: string; to: number; why: string }[]; steps: Step[]; label: string }) {
  const [at, setAt] = useState(0);
  const { to, why } = ask[at];
  const x = [200, 600, 1000];
  return (
    <div>
      <div role="group" aria-label={label} className="flex flex-wrap justify-center gap-3 max-lg:flex-col">
        {ask.map((a, i) => (
          <button key={a.text} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`btn min-h-12 rounded-full border px-5 py-2.5 ${i === at ? "border-violet bg-violet text-white" : "border-edge hover:border-fg"}`}>
            {a.text}
          </button>
        ))}
      </div>
      <svg viewBox="0 0 1200 120" preserveAspectRatio="none" fill="none" aria-hidden="true" className="h-[clamp(70px,8vw,120px)] w-full max-lg:hidden">
        {x.map((to_x, i) => <path key={to_x} d={`M600 6C600 76 ${to_x} 44 ${to_x} 120`} stroke="var(--color-line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" data-i={i} />)}
        <path key={at} d={`M600 6C600 76 ${x[to]} 44 ${x[to]} 120`} className="path-on" stroke="var(--color-fg)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="thirds list-none gap-y-4 p-0 max-lg:mt-6">
        {steps.map((s, i) => (
          <li key={s.title} className={`flex flex-col gap-3 rounded-[4px] border p-6 transition-colors duration-300 lg:min-h-[250px] ${i === to ? "border-fg bg-bg-2" : "border-line"}`}>
            <h3 className="t-h3">{s.title}</h3>
            <p className="t-body text-dim">{s.body}</p>
            {i === to && <p key={at} className="t-body fade-in">{why}</p>}
          </li>
        ))}
      </ol>
      <p role="status" className="sr-only">{ask[at].text} {steps[to].title}. {why}</p>
    </div>
  );
}

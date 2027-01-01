"use client";

import { useState, type CSSProperties } from "react";

const start = { Safety: 4.5, Cleanliness: 4, Water: 2.5, Owner: 5 };
type Key = keyof typeof start;

/** A score that shows its working: move a rating and both the number and its reason change. */
export function ScoreDemo({ note }: { note: string }) {
  const [r, setR] = useState(start);
  const keys = Object.keys(r) as Key[];
  const score = keys.reduce((n, k) => n + r[k], 0) / keys.length;
  const low = keys.reduce((a, b) => (r[b] < r[a] ? b : a));
  const high = keys.reduce((a, b) => (r[b] > r[a] ? b : a));
  const even = r[low] === r[high];
  return (
    <div className="grid12 gap-y-9 border-y border-line py-[clamp(28px,4vw,56px)]">
      <output htmlFor={keys.map((k) => `score-${k}`).join(" ")} className="flex flex-col justify-between gap-6 lg:col-span-4">
        <span className="font-display font-bold text-[clamp(104px,13vw,200px)] leading-[0.8] tracking-[-0.04em] tabular-nums">{score.toFixed(1)}</span>
        <span className="t-body text-dim">
          {even ? "Every rating is the same, so nothing is pulling the score either way." : <>{high} is lifting this score. {low} is holding it back.</>}
        </span>
      </output>
      <div className="flex flex-col justify-center gap-5 lg:col-span-8">
        {keys.map((k) => (
          <div key={k} className="flex flex-col gap-2">
            <label htmlFor={`score-${k}`} className="flex justify-between text-[19px]"><span>{k}</span><span className="tabular-nums text-dim">{r[k].toFixed(1)}</span></label>
            <input id={`score-${k}`} type="range" min={1} max={5} step={0.5} value={r[k]} onChange={(e) => setR({ ...r, [k]: +e.target.value })} style={{ "--v": `${((r[k] - 1) / 4) * 100}%` } as CSSProperties} className="slider h-8 w-full cursor-pointer" />
          </div>
        ))}
        <p className="t-small text-dim">{note}</p>
      </div>
    </div>
  );
}

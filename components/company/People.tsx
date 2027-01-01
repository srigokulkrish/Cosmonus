import type { CSSProperties, ReactNode } from "react";

const line = (d: string) => <path key={d} d={d} pathLength={1} />;
/** One small drawing per person, in the order of `careers.people.items`. */
const drawings: ReactNode[] = [
  // brackets with a slash: code, drawn by hand
  ["M17 13 6 24l11 11", "M31 13l11 11-11 11", "M28 9 20 39"].map(line),
  // a spring settling: how it feels
  ["M4 41h40", "M5 41C15 41 15 8 22 8s6 24 11 24 4-10 10-10"].map(line),
  // a model turned in the hand
  ["M24 5 41 14.500v19L24 43 7 33.500v-19z", "M7 14.500 24 24l17-9.500", "M24 24v19"].map(line),
  // a clapperboard that claps
  [line("M7 20h34v21H7z"), <g key="clap" className="clap">{line("M7 18 40 11")}{line("M15 16.300 13 11M25 14.200 23 9M35 12 33 7")}</g>],
  // a tangle that becomes a line
  [line("M4 26c1-14 14-17 14-5S5 36 8 24 25 10 24 24 12 36 17 27s9-3 13-3h14")],
];

/** Five sentences about the people here. Each draws its own picture as it arrives, and again under the pointer. */
export function People({ items }: { items: string[] }) {
  return (
    <ul data-reveal="play" className="people list-none border-b border-line p-0">
      {items.map((text, i) => (
        <li key={text} style={{ "--i": i } as CSSProperties} className="flex items-center justify-between gap-6 border-t border-line py-6 lg:py-7">
          <span className="t-side">{text}</span>
          <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-11 shrink-0 lg:size-16">{drawings[i]}</svg>
        </li>
      ))}
    </ul>
  );
}

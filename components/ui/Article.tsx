import type { ReactNode } from "react";
import { SmartLink } from "./Button";

export type ArticleSection = { heading?: string; paragraphs: string[]; points?: { name: string; body: string }[] };

/** Copy may hold links written `[text](href)`, so a post can credit a source in the sentence that uses it. */
function withLinks(text: string): ReactNode {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(<SmartLink key={m.index} href={m[2]} className="link text-fg">{m[1]}</SmartLink>);
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return out;
}

/** The reading column for research notes and blog posts. */
export function Article({ sections }: { sections: ArticleSection[] }) {
  return (
    <div className="flex max-w-[42rem] flex-col gap-6 text-[19px] leading-[1.62] tracking-[-0.008em] text-[#cfcfd4]">
      {sections.map((s, i) => (
        <section key={i} className="flex flex-col gap-6">
          {s.heading && <h2 className="t-h3 mt-8 text-fg lg:!text-[32px]">{s.heading}</h2>}
          {s.paragraphs.map((p, j) => <p key={j} className={`text-pretty ${i === 0 && j === 0 ? "t-lead text-fg" : ""}`}>{withLinks(p)}</p>)}
          {s.points && (
            <dl className="border-b border-line">
              {s.points.map((pt) => <div key={pt.name} className="grid gap-x-6 gap-y-1 border-t border-line py-5 sm:grid-cols-[110px_1fr]"><dt className="text-fg">{pt.name}</dt><dd className="t-body">{withLinks(pt.body)}</dd></div>)}
            </dl>
          )}
        </section>
      ))}
    </div>
  );
}

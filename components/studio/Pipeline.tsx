import { Dot } from "@/components/ui/Dot";
import type { PipelineStage } from "@/content/studio";

/**
 * Five stages across one rule. A light sweeps along the rule (CSS, `studio-sweep`), and the stage where AI does the
 * work is marked with a gradient chip, so the page says plainly where AI is used and where people are.
 */
export function Pipeline({ label, title, lead, stages }: { label: string; title: string; lead: string; stages: PipelineStage[] }) {
  return (
    <section className="wrap py-24 lg:py-36">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
            <Dot />
            <span>{label}</span>
          </div>
          <h2 className="m-0 max-w-[900px] text-[clamp(40px,5.6vw,92px)] leading-[0.98] font-normal tracking-[-0.04em] text-balance">{title}</h2>
        </div>
        <p className="m-0 max-w-[380px] text-lg leading-normal text-pretty text-white/65">{lead}</p>
      </div>

      <ol className="relative m-0 mt-16 grid list-none grid-cols-1 gap-y-10 p-0 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5 lg:gap-x-5">
        {/* The rule and its travelling light (desktop). */}
        <span aria-hidden className="absolute top-0 right-0 left-0 hidden h-px overflow-hidden bg-white/15 lg:block">
          <span className="studio-sweep absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#8fb0ff] to-transparent" />
        </span>
        {stages.map((s, n) => {
          const ai = s.who !== "People";
          return (
            <li key={s.title} className="relative flex flex-col gap-4 border-t border-white/15 pt-6 lg:border-t-0 lg:pt-10">
              <span
                aria-hidden
                className={`absolute top-0 left-0 hidden size-2.5 -translate-y-1/2 rounded-full lg:block ${ai ? "bg-[#8fb0ff] shadow-[0_0_24px_6px_rgba(99,91,255,0.6)]" : "bg-white/70"}`}
              />
              <span className="font-mono text-sm text-white/45">{String(n + 1).padStart(2, "0")}</span>
              <h3 className="m-0 text-[32px] leading-none font-normal tracking-[-0.03em]">{s.title}</h3>
              <span
                className={`self-start rounded-full px-3 py-1 font-mono text-[11px] tracking-[0.06em] uppercase ${
                  ai ? "bg-gradient-to-r from-[#2f6bff] to-[#635bff] text-white" : "border border-white/20 text-white/70"
                }`}
              >
                {s.who}
              </span>
              <p className="m-0 text-base leading-normal text-pretty text-white/65">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

import { Arrow } from "@/components/ui/Button";
import { Dot } from "@/components/ui/Dot";
import type { StudioService } from "@/content/studio";

/**
 * The services as giant rows (number, name, one line, arrow). Each row jumps to its card below. On hover the other
 * rows dim and the name slides a little. No pictures here: each picture appears once on the page, in its card.
 */
export function ServiceList({ label, items }: { label: string; items: StudioService[] }) {
  return (
    <section className="wrap py-16 lg:py-24">
      <div className="mb-10 flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
        <Dot />
        <span>{label}</span>
      </div>
      <ul className="group/list m-0 list-none border-b border-white/15 p-0">
        {items.map((s, n) => (
          <li key={s.id} className="border-t border-white/15">
            <a
              href={`#${s.id}`}
              className="group/row flex flex-col gap-3 py-8 transition-opacity duration-500 group-hover/list:opacity-35 hover:!opacity-100 focus-visible:!opacity-100 lg:flex-row lg:items-center lg:gap-10 lg:py-10"
            >
              <span className="font-mono text-sm text-white/50 lg:w-16">{String(n + 1).padStart(2, "0")}</span>
              <span className="text-[clamp(40px,6.6vw,108px)] leading-[0.95] font-normal tracking-[-0.04em] transition-transform duration-500 group-hover/row:translate-x-3 lg:flex-1">
                {s.name}
              </span>
              <span className="flex items-center justify-between gap-6 lg:w-[340px]">
                <span className="text-base leading-normal text-pretty text-white/65 lg:text-lg">{s.line}</span>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-white/25 transition-colors duration-300 group-hover/row:border-white group-hover/row:bg-white group-hover/row:text-ink">
                  <span className="rotate-90">
                    <Arrow />
                  </span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

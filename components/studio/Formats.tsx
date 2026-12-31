import { Dot } from "@/components/ui/Dot";
import { LoopVideo } from "@/components/ui/LoopVideo";

const WIDTH: Record<string, string> = {
  "16:9": "w-full lg:w-[52%]",
  "9:16": "w-[60%] sm:w-[40%] lg:w-[17%]",
  "1:1": "w-[80%] sm:w-[60%] lg:w-[27%]",
};

/** Three clips framed wide, tall and square, bottom-aligned like screens on a desk. Each clip is a different one. */
export function Formats({
  label,
  title,
  lead,
  frames,
}: {
  label: string;
  title: string;
  lead: string;
  frames: { ratio: string; where: string; video: string; label: string }[];
}) {
  return (
    <section className="wrap py-24 lg:py-36">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
            <Dot />
            <span>{label}</span>
          </div>
          <h2 className="m-0 text-[clamp(40px,5.6vw,92px)] leading-[0.98] font-normal tracking-[-0.04em] text-balance">{title}</h2>
        </div>
        <p className="m-0 max-w-[380px] text-lg leading-normal text-pretty text-white/65">{lead}</p>
      </div>
      <div className="mt-16 flex flex-col items-start gap-10 lg:mt-24 lg:flex-row lg:items-end lg:justify-between lg:gap-5">
        {frames.map((f) => (
          <figure key={f.ratio} className={`m-0 flex flex-col gap-4 ${WIDTH[f.ratio]}`}>
            <div className="relative w-full overflow-hidden rounded-media bg-panel-card ring-1 ring-white/10" style={{ aspectRatio: f.ratio.replace(":", "/") }}>
              <LoopVideo src={f.video} label={f.label} className="absolute inset-0" />
            </div>
            <figcaption className="flex items-baseline justify-between gap-4">
              <span className="font-mono text-sm text-white">{f.ratio}</span>
              <span className="text-sm text-white/55">{f.where}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

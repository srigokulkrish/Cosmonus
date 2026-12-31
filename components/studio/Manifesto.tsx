"use client";

import { LazyMotion, domAnimation, m, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Dot } from "@/components/ui/Dot";

function Word({ word, progress, from, to }: { word: string; progress: MotionValue<number>; from: number; to: number }) {
  const opacity = useTransform(progress, [from, to], [0.18, 1]);
  return <m.span style={{ opacity }}>{word} </m.span>;
}

/** A large statement that lights up word by word as it scrolls through the screen. Fully lit under reduced motion. */
export function Manifesto({ label, text }: { label: string; text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <section className="wrap py-24 lg:py-40">
      <div className="mb-10 flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/60 uppercase">
        <Dot />
        <span>{label}</span>
      </div>
      <LazyMotion features={domAnimation}>
        <p ref={ref} className="m-0 max-w-[1280px] text-[clamp(30px,4.4vw,72px)] leading-[1.08] font-normal tracking-[-0.03em] text-balance">
          {reduce
            ? text
            : words.map((w, n) => <Word key={n} word={w} progress={scrollYProgress} from={n / words.length} to={(n + 1) / words.length} />)}
        </p>
      </LazyMotion>
    </section>
  );
}

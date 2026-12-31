"use client";

import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { BannerVideo } from "@/components/ui/BannerVideo";
import { ButtonLink, Arrow } from "@/components/ui/Button";
import { Dot } from "@/components/ui/Dot";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Studio banner: a full-height film with an oversized two-line title, a line that cycles through the three services
 * (every 2.6 s; static under reduced motion), the lead, and the one button. Copy sits bottom-left like every banner.
 */
export function StudioHero({
  video,
  poster,
  eyebrow,
  title,
  rotating,
  lead,
  href,
  action,
}: {
  video: string;
  /** The film's first frame (`posterFor`, read on the server). */
  poster?: string;
  eyebrow: string;
  title: string[];
  rotating: string[];
  lead: string;
  href: string;
  action: string;
}) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % rotating.length), 2600);
    return () => window.clearInterval(t);
  }, [reduce, rotating.length]);

  return (
    <section className="frame pt-2 pb-5">
      <div className="relative isolate flex min-h-[640px] flex-col justify-end overflow-hidden rounded-hero bg-panel-dark px-6 pt-32 pb-10 text-white md:px-[6.25%] lg:h-[calc(100svh-84px)] lg:max-h-[1000px] lg:pb-14">
        <BannerVideo src={video} poster={poster} tone="dark" />
        {/* Extra shade under the oversized type, on top of the banner's own. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        <LazyMotion features={domAnimation}>
          <div className="relative flex flex-col gap-8">
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="flex items-center gap-2.5 font-mono text-xs tracking-[0.08em] text-white/70 uppercase"
            >
              <Dot />
              <span>{eyebrow}</span>
            </m.div>

            <h1 className="m-0 text-[clamp(44px,8.4vw,140px)] leading-[0.95] font-normal tracking-[-0.045em]">
              {title.map((line, n) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <m.span
                    className="block"
                    initial={reduce ? false : { y: "105%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.9, delay: 0.1 + n * 0.12, ease: EASE }}
                  >
                    {line}
                  </m.span>
                </span>
              ))}
            </h1>

            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-5">
                {/* The cycling line. Screen readers get all three at once. */}
                <p className="sr-only">{rotating.join(" ")}</p>
                <div aria-hidden className="relative h-[1.25em] overflow-hidden text-[clamp(24px,2.6vw,40px)] leading-[1.2] tracking-[-0.02em]">
                  {reduce ? (
                    <span className="block text-white/90">{rotating[0]}</span>
                  ) : (
                    <AnimatePresence mode="popLayout" initial={false}>
                      <m.span
                        key={i}
                        className="block bg-gradient-to-r from-white via-[#c9c6ff] to-[#8fb0ff] bg-clip-text text-transparent"
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "-100%", opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                      >
                        {rotating[i]}
                      </m.span>
                    </AnimatePresence>
                  )}
                </div>
                <m.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                  className="m-0 max-w-[560px] text-lg leading-[1.5] text-pretty text-white/80 lg:text-xl"
                >
                  {lead}
                </m.p>
              </div>
              <m.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7, ease: EASE }}>
                <ButtonLink href={href} variant="inverse" icon={<Arrow />}>
                  {action}
                </ButtonLink>
              </m.div>
            </div>
          </div>
        </LazyMotion>
      </div>
    </section>
  );
}

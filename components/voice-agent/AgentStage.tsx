"use client";

import { useEffect, useRef, useState } from "react";
import { voiceAgent as copy } from "@/content/voice-agent";
import { useAgent } from "./AgentProvider";
import { Caption, Chat, Controls, IconButton, OrbButton, PrivacyNote } from "./controls";
import { Orb } from "./Orb";

/** The full-size experience: a dark band where the orb leads, with one line and one button until a conversation starts. */
export function AgentStage() {
  const { agent, setStageVisible } = useAgent();
  const [chat, setChat] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // While the stage is on screen the floating assistant steps aside.
  useEffect(() => {
    if (!ref.current) return;
    const seen = new IntersectionObserver(([e]) => setStageVisible(e.isIntersecting), { threshold: 0.35 });
    seen.observe(ref.current);
    return () => {
      seen.disconnect();
      setStageVisible(false);
    };
  }, [setStageVisible]);

  return (
    <section id="speak" aria-labelledby="speak-title" className="frame sec scroll-mt-20">
      <div ref={ref} className="relative isolate flex h-[520px] flex-col justify-end overflow-hidden rounded-hero bg-[#0a0908] text-white lg:h-[580px]">
        {/* With the chat open on a wide screen, the orb and its controls move over to make room. */}
        <div className={`absolute inset-0 -z-10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${chat ? "sm:-translate-x-[170px]" : ""}`}>
          <Orb signal={agent.signal} size="full" lift={0.27} />
          {/* Keeps the words readable when loosened particles drift behind them */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] bg-linear-to-t from-[#0a0908] from-60% to-transparent" />
        </div>
        <OrbButton className={`absolute top-[36.5%] left-1/2 size-[250px] -translate-x-1/2 -translate-y-1/2 lg:size-[290px] ${chat ? "sm:ml-[-170px]" : ""}`} />
        <div className={`relative flex flex-col items-center gap-5 px-5 pb-5 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${chat ? "sm:-translate-x-[170px]" : ""}`}>
          <h2 id="speak-title" className="sr-only">
            {copy.title}
          </h2>
          <Caption idle={<p aria-hidden="true" className="m-0 text-[28px] leading-[1.15] tracking-[-0.02em] sm:text-[34px]">{copy.title}</p>} className="min-h-[76px]" />
          <Controls chat={chat} onChat={() => setChat(!chat)} />
          <PrivacyNote />
        </div>
        {chat && (
          <div className="page-in absolute inset-0 flex flex-col bg-[#12100e] sm:inset-y-3 sm:right-3 sm:left-auto sm:w-[340px] sm:rounded-card sm:border sm:border-white/10">
            <IconButton name="close" label="Close chat" onClick={() => setChat(false)} className="absolute top-1.5 right-1.5 z-10" />
            <Chat />
          </div>
        )}
      </div>
    </section>
  );
}

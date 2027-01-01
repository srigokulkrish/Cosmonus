"use client";

import { useEffect, useRef, useState } from "react";
import { voiceAgent as copy } from "@/content/voice-agent";
import { useAgent } from "./AgentProvider";
import { Caption, Chat, Controls, IconButton, OrbButton, PrivacyNote } from "./controls";
import { Orb } from "./Orb";

/**
 * The assistant as the third card beside the two products: the orb, what it is, and the controls to use it on the spot. It takes
 * the same three rows as its neighbours (picture, words, actions), so give it a parent with those rows.
 */
export function AgentCard() {
  const { agent, messages, status, setStageVisible } = useAgent();
  const [chat, setChat] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // While the card is on screen the floating assistant steps aside.
  useEffect(() => {
    if (!ref.current) return;
    const seen = new IntersectionObserver(([e]) => setStageVisible(e.isIntersecting), { threshold: 0.35 });
    seen.observe(ref.current);
    return () => {
      seen.disconnect();
      setStageVisible(false);
    };
  }, [setStageVisible]);

  const fresh = status === "idle" && !messages.length;
  return (
    <article ref={ref} id="speak" aria-labelledby="speak-title" className="relative grid overflow-hidden rounded-[4px] bg-bg-2 lg:row-span-3 lg:grid-rows-subgrid">
      <div className="relative h-(--card-art) overflow-hidden bg-bg">
        <Orb signal={agent.signal} size="full" />
        <OrbButton className="absolute inset-0 m-auto size-[62%]" />
      </div>
      <div className="flex flex-col gap-3 p-6 lg:p-7">
        <h3 id="speak-title" className="t-side">{copy.card.title}</h3>
        {fresh && <p className="t-body text-dim">{copy.card.body}</p>}
        <Caption className={fresh ? "empty:hidden !items-start !text-left" : "min-h-[76px] !items-start !justify-start !text-left"} />
      </div>
      <div className="flex flex-col gap-3 p-6 pt-0 lg:p-7 lg:pt-0 [&>div]:justify-start">
        <Controls chat={chat} onChat={() => setChat(!chat)} />
        <PrivacyNote className="!text-left" />
      </div>
      {chat && (
        <div className="fade-in absolute inset-x-0 top-0 bottom-[126px] z-10 flex flex-col bg-bg-2">
          <IconButton name="close" label="Close chat" onClick={() => setChat(false)} className="absolute top-1.5 right-1.5 z-10" />
          <Chat />
        </div>
      )}
    </article>
  );
}

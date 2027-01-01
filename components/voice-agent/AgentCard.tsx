"use client";

import { useEffect, useRef, useState } from "react";
import { voiceAgent as copy } from "@/content/voice-agent";
import { useAgent } from "./AgentProvider";
import { AskBar, Caption, Chat, Controls, Icon, IconButton, OrbButton, PrivacyNote } from "./controls";
import { Orb } from "./Orb";

/**
 * The assistant as the third card beside the two products. The orb's light fills the whole card and the words stand in it:
 * two questions to tap, and one field to type in or talk to. It takes the same three rows as its neighbours (picture, words,
 * actions), so give it a parent with those rows.
 */
export function AgentCard() {
  const { agent, messages, status, notice, setStageVisible } = useAgent();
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

  /** What was pressed is about to be replaced by the conversation's controls: keep the keyboard in the card. */
  const ask = (text: string) => {
    agent.send(text);
    ref.current?.focus({ preventScroll: true });
  };

  const last = messages.at(-1);
  const idle = status === "idle";
  const fresh = idle && !messages.length && !notice;
  return (
    <article ref={ref} id="speak" tabIndex={-1} aria-labelledby="speak-title" className="on-dark relative isolate grid grid-cols-[minmax(0,1fr)] overflow-hidden rounded-[4px] bg-black outline outline-1 -outline-offset-1 outline-line lg:row-span-3 lg:grid-rows-subgrid">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(#000_56%,rgb(0_0_0/0.35)_72%)]"><Orb signal={agent.signal} size="full" lift={0.36} /></div>
      <div className="relative h-(--card-art)">
        <OrbButton className="absolute inset-0 m-auto size-[62%]" />
      </div>
      <div className="flex flex-col gap-3 p-6 lg:p-7">
        <h3 id="speak-title" className="t-side">{copy.card.title}</h3>
        {fresh && (
          <ul className="list-none divide-y divide-white/15 p-0">
            {copy.card.questions.map((q) => (
              <li key={q}>
                <button type="button" onClick={() => ask(q)} onPointerEnter={() => agent.near(true)} onPointerLeave={() => agent.near(false)} className="group flex min-h-12 w-full items-center justify-between gap-4 text-left text-silver transition-colors duration-200 hover:text-fg">
                  {q}<span className="sr-only"> {copy.card.aloud}</span>
                  <span className="shrink-0 text-dim transition-colors duration-200 group-hover:text-fg"><Icon name="sound" /></span>
                </button>
              </li>
            ))}
          </ul>
        )}
        <Caption
          // The answer stays once it has been said.
          idle={last?.role === "model" && <p className="line-clamp-2 text-[17px] leading-[1.45] text-white">{last.text}</p>}
          className={fresh ? "hidden" : "min-h-[98px] !items-start !justify-start !text-left"}
        />
      </div>
      <div className="flex flex-col gap-3 p-6 pt-0 lg:p-7 lg:pt-0 [&>div]:justify-start">
        {idle ? <AskBar onAsk={ask} onChat={messages.length ? () => setChat(!chat) : undefined} /> : <Controls chat={chat} onChat={() => setChat(!chat)} />}
        <PrivacyNote className="!text-left" />
      </div>
      {chat && (
        <div className="fade-in absolute inset-x-0 top-0 bottom-[126px] z-10 flex flex-col bg-black">
          <IconButton name="close" label="Close chat" onClick={() => setChat(false)} className="absolute top-1.5 right-1.5 z-10" />
          <Chat input={!idle} />
        </div>
      )}
    </article>
  );
}

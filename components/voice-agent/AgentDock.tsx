"use client";

import { useEffect, useRef, useState } from "react";
import { voiceAgent as copy } from "@/content/voice-agent";
import { useAgent } from "./AgentProvider";
import { Caption, Chat, Controls, IconButton, OrbButton, PrivacyNote } from "./controls";
import { Orb } from "./Orb";

/** The compact experience: a small orb in the corner of every page that opens into a panel. */
export function AgentDock() {
  const { agent, stageVisible, status } = useAgent();
  const [open, setOpen] = useState(false);
  const [chat, setChat] = useState(false);
  const [ready, setReady] = useState(false);
  const [atEnd, setAtEnd] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Arrives once the page has settled, so it never competes with the banner for the first paint.
  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 1800);
    return () => clearTimeout(id);
  }, []);

  // The footer's last row (email, privacy, terms) sits in this corner: leave it clear at the end of the page.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const seen = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting && e.intersectionRatio > 0.75), { threshold: [0, 0.75, 1] });
    seen.observe(footer);
    return () => seen.disconnect();
  }, []);

  const close = () => {
    agent.end();
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus({ preventScroll: true }));
  };

  if (!ready || stageVisible) return null;

  if (!open && status === "idle") {
    return (
      <button
        ref={launcher}
        type="button"
        onClick={() => {
          setOpen(true);
          agent.press();
          requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
        }}
        aria-label={copy.launcher}
        className={`page-in group fixed right-4 bottom-4 z-30 flex items-center rounded-full border border-white/15 bg-[#0a0908] text-white transition-opacity duration-300 sm:right-6 sm:bottom-6 ${atEnd ? "invisible opacity-0" : ""}`}
      >
        <span className="max-w-0 overflow-hidden text-[15px] font-medium whitespace-nowrap transition-[max-width,padding] duration-500 group-hover:max-w-[180px] group-hover:pl-6 group-focus-visible:max-w-[180px] group-focus-visible:pl-6">
          {copy.launcher}
        </span>
        <span className="relative block size-16 overflow-hidden rounded-full sm:size-[72px]">
          <Orb signal={agent.signal} size="mini" />
        </span>
      </button>
    );
  }

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label={copy.launcher}
      tabIndex={-1}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
      className="page-in fixed inset-x-3 bottom-3 z-30 flex max-h-[calc(100svh-84px)] flex-col overflow-hidden rounded-hero border border-white/15 bg-[#0a0908] text-white outline-none sm:right-6 sm:bottom-6 sm:left-auto sm:w-[340px]"
    >
      <IconButton name="close" label="Close the assistant" onClick={close} className="absolute top-1.5 right-1.5 z-10" />
      {chat && (
        <div className="flex h-[340px] min-h-0 shrink flex-col border-b border-white/10">
          <Chat onNavigate={close} />
        </div>
      )}
      <div className={`relative shrink-0 transition-[height] duration-500 ${chat ? "h-[110px]" : "h-[230px]"}`}>
        <Orb signal={agent.signal} size="compact" />
        <OrbButton className="absolute inset-0 m-auto aspect-square h-[62%]" />
      </div>
      <div className="flex shrink-0 flex-col items-center gap-3 px-4 pb-4">
        {!chat && <Caption onNavigate={close} className="min-h-[52px] justify-center" />}
        <Controls chat={chat} onChat={() => setChat(!chat)} canEnd={false} />
        <PrivacyNote />
      </div>
    </div>
  );
}

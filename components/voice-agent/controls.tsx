"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { voiceAgent as copy } from "@/content/voice-agent";
import { MAX_INPUT, type PageLink } from "./agent";
import { useAgent } from "./AgentProvider";

const PATHS = {
  mic: "M10 2.500a2.500 2.500 0 0 0-2.500 2.500v4.500a2.500 2.500 0 0 0 5 0V5A2.500 2.500 0 0 0 10 2.500zM4.500 9.500a5.500 5.500 0 0 0 11 0M10 15v2.500",
  check: "M4.500 10.500l3.500 3.500 7.500-8",
  stop: "M6 6h8v8H6z",
  sound: "M3.500 8v4H6l4 3.500v-11L6 8zM13 7.500a3.500 3.500 0 0 1 0 5M15 5a7 7 0 0 1 0 10",
  muted: "M3.500 8v4H6l4 3.500v-11L6 8zM13 8l4 4M17 8l-4 4",
  type: "M3 5.500h14v9H3zM6 8.500h.01M10 8.500h.01M14 8.500h.01M7 11.500h6",
  close: "M5 5l10 10M15 5L5 15",
  send: "M10 16V4M5 9l5-5 5 5",
};

export function Icon({ name, size = 20 }: { name: keyof typeof PATHS; size?: number }) {
  return (
    <svg className="swap" width={size} height={size} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

export function IconButton({ name, label, onClick, pressed, className = "" }: { name: keyof typeof PATHS; label: string; onClick: () => void; pressed?: boolean; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      aria-pressed={pressed}
      className={`flex size-11 shrink-0 items-center justify-center rounded-full text-white/75 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-white aria-pressed:bg-white/15 aria-pressed:text-white ${className}`}
    >
      <Icon name={name} />
    </button>
  );
}

export function PageLinks({ links, onNavigate }: { links: PageLink[]; onNavigate?: () => void }) {
  if (!links.length) return null;
  return (
    <span className="flex flex-wrap gap-2">
      {links.map((l) => (
        <Link
          key={l.href}
          href={l.href}
          onClick={onNavigate}
          className="flex min-h-9 items-center rounded-full border border-white/30 px-3.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-white"
        >
          {l.name}
        </Link>
      ))}
    </span>
  );
}

function TextInput({ autoFocus }: { autoFocus: boolean }) {
  const { agent } = useAgent();
  const [text, setText] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (autoFocus) ref.current?.focus({ preventScroll: true });
  }, [autoFocus]);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    agent.send(text);
    setText("");
  };
  return (
    <form onSubmit={submit} className="flex w-full items-center gap-1 rounded-full border border-white/30 bg-black/40 pr-1 pl-4 focus-within:border-white">
      <input
        ref={ref}
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={MAX_INPUT}
        aria-label={copy.placeholder}
        placeholder={copy.placeholder}
        autoComplete="off"
        enterKeyHint="send"
        className="h-12 min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/60"
      />
      <button type="submit" aria-label="Send" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white transition-colors duration-200 hover:bg-white/25 focus-visible:outline-white">
        <Icon name="send" size={18} />
      </button>
    </form>
  );
}

/**
 * One quiet place for words: what is being heard or said, the state when there is nothing to show, or something the
 * visitor should know. `idle` fills it before a conversation.
 */
export function Caption({ idle, onNavigate, className = "" }: { idle?: ReactNode; onNavigate?: () => void; className?: string }) {
  const { status, caption, notice, messages, muted } = useAgent();
  const last = messages.at(-1);
  const quiet = status === "idle";
  return (
    <div className={`flex w-full flex-col items-center justify-end gap-3 text-center ${className}`}>
      {/* Only the state is announced: the words are already being spoken aloud, unless the voice is muted. */}
      <p role="status" className={quiet || caption ? "sr-only" : "text-[17px] text-white/70"}>
        {quiet ? (messages.length ? copy.status.idle : "") : copy.status[status]}
      </p>
      {notice ? (
        <p role="alert" className="max-w-[420px] text-base leading-[1.45] text-pretty text-fg">
          {notice}
        </p>
      ) : caption ? (
        <p aria-live={muted && status === "speaking" ? "polite" : "off"} className="line-clamp-3 max-w-[520px] text-[17px] leading-[1.45] text-balance text-white sm:text-lg">
          {caption}
        </p>
      ) : (
        quiet && idle
      )}
      {/* Once the sentence has been said: words and buttons together would crowd the orb. */}
      {last?.role === "model" && !caption && status !== "thinking" && <PageLinks links={last.links} onNavigate={onNavigate} />}
    </div>
  );
}

/** Before a conversation: one button, and a quiet way to type. During it: mute, the main action, chat and end. */
export function Controls({ chat, onChat, canEnd = true }: { chat: boolean; onChat: () => void; canEnd?: boolean }) {
  const { agent, status, muted, canListen, messages } = useAgent();

  if (status === "idle") {
    return (
      <div className="flex h-14 items-center justify-center gap-2">
        {canListen && (
          <button
            type="button"
            onClick={agent.press}
            className="btn flex h-12 items-center gap-2.5 rounded-full bg-violet pr-5 pl-4 text-white hover:bg-violet-deep focus-visible:outline-white"
          >
            <Icon name="mic" />
            {messages.length ? copy.resume : copy.start}
          </button>
        )}
        <button
          type="button"
          onClick={onChat}
          aria-pressed={chat}
          className="h-12 rounded-full px-4 text-base font-medium text-white/80 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-white"
        >
          {copy.type}
        </button>
      </div>
    );
  }

  const label = canListen ? copy.press[status] : copy.stop;
  return (
    <div className="flex h-14 items-center justify-center gap-2">
      <IconButton name={muted ? "muted" : "sound"} label={muted ? "Turn the voice on" : "Mute the voice"} pressed={muted} onClick={() => agent.setMuted(!muted)} />
      <button
        type="button"
        onClick={agent.press}
        aria-label={label}
        title={label}
        className="btn mx-1 flex size-14 items-center justify-center rounded-full bg-violet text-white hover:bg-violet-deep focus-visible:outline-white"
      >
        <Icon key={status} name={status === "listening" ? "check" : canListen && status === "speaking" ? "mic" : "stop"} size={22} />
      </button>
      <IconButton name="type" label="Chat and transcript" pressed={chat} onClick={onChat} />
      {canEnd && <IconButton name="close" label="End the conversation" onClick={agent.end} />}
    </div>
  );
}

/** One field for both ways of asking: the round button talks until there is something typed, then sends it. */
export function AskBar({ onAsk, onChat }: { onAsk: (text: string) => void; onChat?: () => void }) {
  const { agent, canListen } = useAgent();
  const [text, setText] = useState("");
  const typed = !!text.trim();
  const talk = canListen && !typed;
  return (
    <div className="flex h-14 items-center gap-1">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (typed) onAsk(text);
        }}
        className="flex h-14 min-w-0 flex-1 items-center gap-2 rounded-full border border-white/30 bg-black/60 pr-1.5 pl-5 transition-colors duration-200 focus-within:border-white hover:border-white/60"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          onFocus={() => agent.near(true)}
          onBlur={() => agent.near(false)}
          maxLength={MAX_INPUT}
          aria-label={copy.placeholder}
          placeholder={canListen ? copy.card.placeholder : copy.placeholder}
          autoComplete="off"
          enterKeyHint="send"
          className="h-full min-w-0 flex-1 bg-transparent text-base text-white outline-none placeholder:text-white/65"
        />
        <button
          type={talk ? "button" : "submit"}
          onClick={talk ? agent.press : undefined}
          aria-label={talk ? copy.start : "Send"}
          title={talk ? copy.start : "Send"}
          className="btn flex size-11 shrink-0 items-center justify-center rounded-full bg-violet text-white hover:bg-violet-deep focus-visible:outline-white"
        >
          <Icon key={talk ? "mic" : "send"} name={talk ? "mic" : "send"} />
        </button>
      </form>
      {onChat && <IconButton name="type" label="Chat and transcript" onClick={onChat} />}
    </div>
  );
}

/** The conversation in writing, with a place to type unless there is one beside it. */
export function Chat({ onNavigate, input = true }: { onNavigate?: () => void; input?: boolean }) {
  const { agent, messages } = useAgent();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight });
  }, [messages]);
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <div className="flex h-14 shrink-0 items-center gap-3 pr-14 pl-5 text-base font-medium">
        Chat
        {messages.length > 0 && (
          <button type="button" onClick={agent.clear} className="min-h-11 px-1 text-sm font-normal text-white/60 hover:text-white focus-visible:outline-white">
            Clear
          </button>
        )}
      </div>
      <div ref={ref} tabIndex={0} role="region" aria-label="Transcript" className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain px-4 pb-3 focus-visible:outline-white">
        {messages.map((m) => (
          <div key={m.id} className={`flex max-w-[88%] flex-col gap-2 ${m.role === "user" ? "self-end rounded-[14px] bg-white/12 px-3.5 py-2.5" : "self-start px-1"}`}>
            <p className="text-base leading-[1.5] text-pretty text-white/90">
              <span className="sr-only">{m.role === "user" ? "You: " : "Cosmonus: "}</span>
              {m.text}
            </p>
            <PageLinks links={m.links} onNavigate={onNavigate} />
          </div>
        ))}
      </div>
      {input && (
        <div className="shrink-0 p-3">
          <TextInput autoFocus />
        </div>
      )}
    </div>
  );
}

export function PrivacyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-center text-sm leading-[1.5] text-white/60 ${className}`}>
      {copy.privacy}{" "}
      <Link href="/privacy" className="underline underline-offset-2 hover:text-white focus-visible:outline-white">
        {copy.privacyLink}
      </Link>
    </p>
  );
}

/** An unseen round button over the orb, so the light itself can be pressed. */
export function OrbButton({ className }: { className: string }) {
  const { agent, status } = useAgent();
  return (
    <button
      type="button"
      onClick={agent.press}
      onPointerEnter={() => agent.near(true)}
      onPointerLeave={() => agent.near(false)}
      aria-label={copy.press[status]}
      // The button below does the same: one stop is enough for the keyboard.
      tabIndex={-1}
      className={`rounded-full bg-transparent ${className}`}
    />
  );
}

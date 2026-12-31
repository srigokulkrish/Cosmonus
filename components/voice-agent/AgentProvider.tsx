"use client";

import { createContext, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { VoiceAgent } from "./agent";

type Value = { agent: VoiceAgent; stageVisible: boolean; setStageVisible: (v: boolean) => void };

const Context = createContext<Value | null>(null);

/** One conversation for the whole site: it carries on between pages, and between the stage and the floating assistant. */
export function AgentProvider({ children }: { children: ReactNode }) {
  const [agent] = useState(() => new VoiceAgent());
  const [stageVisible, setStageVisible] = useState(false);

  // Never keep a microphone open, or talk, in a tab nobody is looking at.
  useEffect(() => {
    const onHide = () => {
      if (document.hidden && agent.getSnapshot().status !== "idle") agent.end();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      agent.end();
    };
  }, [agent]);

  const value = useMemo(() => ({ agent, stageVisible, setStageVisible }), [agent, stageVisible]);
  return <Context value={value}>{children}</Context>;
}

export function useAgent() {
  const value = useContext(Context);
  if (!value) throw new Error("useAgent needs an AgentProvider above it");
  const snapshot = useSyncExternalStore(value.agent.subscribe, value.agent.getSnapshot, value.agent.getSnapshot);
  return { ...value, ...snapshot };
}

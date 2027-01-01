"use client";

import { useAgent } from "./AgentProvider";
import { Orb } from "./Orb";

/** The assistant's orb as a picture, for pages that talk about it. */
export function OrbPicture() {
  const { agent } = useAgent();
  return (
    <div role="img" aria-label="The Cosmonus assistant: an orb of light particles." className="relative h-full bg-black">
      <Orb signal={agent.signal} size="compact" />
    </div>
  );
}

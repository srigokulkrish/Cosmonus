import { voiceAgent } from "@/content/voice-agent";

/** Text as the voice should say it: no markup, and names spelled the way they sound. Never shown on screen. */
export function spoken(text: string): string {
  let t = text
    .replace(/^\s*HEARD:.*(\n|$)/, "")
    .replace(/\bLINKS:[\s\S]*$/, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_#`]+/g, "");
  for (const [written, said] of voiceAgent.pronunciation) t = t.replace(written, said);
  return t.replace(/\s+/g, " ").trim();
}

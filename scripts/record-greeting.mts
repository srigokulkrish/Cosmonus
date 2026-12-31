/**
 * Records the voice agent's greeting to public/media/voice-agent/greeting.mp3 (needs ffmpeg). Run after changing the greeting,
 * the pronunciation list or the voice:  node --env-file=.env.local scripts/record-greeting.mts
 */
import { spawnSync } from "node:child_process";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";

// Resolves the project's "@/…" imports outside Next.
registerHooks({
  resolve: (name, context, next) => next(name.startsWith("@/") ? pathToFileURL(`${process.cwd()}/${name.slice(2)}.ts`).href : name, context),
});
const { voiceAgent } = await import("../content/voice-agent.ts");
const { spoken } = await import("../lib/agent/spoken.ts");

const model = (process.env.GEMINI_VOICE_MODEL || "gemini-3.8-flash-tts").split(",")[0];
const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: "POST",
  headers: { "Content-Type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY ?? "" },
  body: JSON.stringify({
    contents: [{ role: "user", parts: [{ text: spoken(voiceAgent.greeting) }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.GEMINI_VOICE || "Sulafat" } } },
    },
  }),
});
const data = (await res.json()) as { candidates?: { content?: { parts?: { inlineData?: { data: string } }[] } }[] };
const audio = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData?.data;
if (!audio) throw new Error(`No audio: ${res.status} ${JSON.stringify(data).slice(0, 400)}`);
let pcm = Buffer.from(audio, "base64");
if (pcm.toString("latin1", 0, 4) === "RIFF") {
  // A WAV file is a row of labelled blocks. Take only "data": Google adds others after it, and played as sound they are a
  // loud burst of noise at the very end.
  let at = 12;
  while (pcm.toString("latin1", at, at + 4) !== "data") {
    if (at + 8 > pcm.length) throw new Error("WAV without a data block");
    at += 8 + pcm.readUInt32LE(at + 4) + (pcm.readUInt32LE(at + 4) % 2);
  }
  pcm = pcm.subarray(at + 8, at + 8 + pcm.readUInt32LE(at + 4));
}
const out = process.argv[2] ?? "public/media/voice-agent/greeting.mp3";
const ffmpeg = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", "-", "-af", "volume=-3dB,areverse,afade=d=0.04,areverse", "-b:a", "64k", out], { input: pcm });
if (ffmpeg.status !== 0) throw new Error(ffmpeg.error?.message ?? ffmpeg.stderr.toString());
console.log(`${out}: ${(pcm.length / 48000).toFixed(1)} s`);

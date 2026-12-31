import { fail, fromEvents, readBody, sameOrigin, visitorOf } from "@/lib/agent/http";
import { checkLimit } from "@/lib/agent/limits";
import { signed } from "@/lib/agent/sign";
import { spoken } from "@/lib/agent/spoken";

/**
 * POST /api/agent/voice { text, signature, voice? } — a reply from /api/agent, spoken. Streams raw 24 kHz mono 16-bit PCM. When
 * this fails for any reason the browser's own voice takes over, so the visitor always gets an answer aloud.
 */
export const runtime = "nodejs";
export const maxDuration = 45;

const API = "https://generativelanguage.googleapis.com/v1beta/models";
/**
 * Tried in order for a new conversation; each has its own small free quota and sounds slightly different, so the browser sends
 * back the X-Voice it was given and the whole conversation stays with it. The 3.1 preview shuts down on 30 January 2027.
 */
const DEFAULT_MODELS = "gemini-3.8-flash-tts,gemini-3.8-flash-lite-tts,gemini-3.1-flash-tts-preview";
/** A warm woman's voice. Others to try: Vindemiatrix (gentle), Achernar (soft), Aoede (breezy). */
const DEFAULT_VOICE = "Sulafat";

/** Models that have run out, and when to try them again: saves a wasted second on every answer. */
const resting = new Map<string, number>();

type Chunk = { candidates?: { content?: { parts?: { inlineData?: { data?: string; mimeType?: string } }[] } }[] };

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("forbidden", 403);
  const key = process.env.GEMINI_API_KEY;
  if (!key) return fail("not_configured", 503);

  let body: { text?: unknown; signature?: unknown; voice?: unknown } | null;
  try {
    body = JSON.parse((await readBody(request, 16_000)) ?? "null");
  } catch {
    body = null;
  }
  const { text, signature, voice } = body ?? {};
  if (typeof text !== "string" || typeof signature !== "string") return fail("bad_request", 400);
  if (!signed(text, signature, key)) return fail("forbidden", 403);
  const words = spoken(text).slice(0, 1500);
  if (!words) return fail("bad_request", 400);
  const wait = checkLimit(visitorOf(request), "voice");
  if (wait) return fail("rate_limited", 429, wait);

  const all = (process.env.GEMINI_VOICE_MODEL || DEFAULT_MODELS).split(",").map((m) => m.trim()).filter(Boolean);
  const models = typeof voice === "string" && all.includes(voice) ? [voice] : all;
  for (const model of models) {
    if ((resting.get(model) ?? 0) > Date.now()) continue;
    const slow = new AbortController();
    const timer = setTimeout(() => slow.abort(), 5_000);
    try {
      const res = await fetch(`${API}/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        cache: "no-store",
        signal: AbortSignal.any([request.signal, slow.signal]),
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: words }] }],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: process.env.GEMINI_VOICE || DEFAULT_VOICE } } },
          },
        }),
      });
      if (res.ok && res.body) {
        // Raw sound only: any other kind of part would be heard as a burst of noise.
        const audio = fromEvents<Chunk>(res.body, (e) => {
          const parts = e.candidates?.[0]?.content?.parts?.flatMap((p) => (p.inlineData?.data && /^audio\/l16/i.test(p.inlineData.mimeType ?? "") ? [Buffer.from(p.inlineData.data, "base64")] : [])) ?? [];
          return parts.length ? new Uint8Array(Buffer.concat(parts)) : undefined;
        });
        return new Response(audio, { headers: { "Content-Type": "audio/l16; rate=24000; channels=1", "Cache-Control": "no-store", "X-Voice": model } });
      }
      const problem = await res.text();
      if (res.status === 429) resting.set(model, Date.now() + (/per day/i.test(problem) ? 30 : 1) * 60_000);
      console.error(`[agent voice] ${model} answered ${res.status}: ${problem.replace(/\s+/g, " ").slice(0, 600)}`);
    } catch (e) {
      if (request.signal.aborted) return fail("unavailable", 502);
      console.error(`[agent voice] ${model} did not answer`, e instanceof Error ? e.name : e);
    } finally {
      clearTimeout(timer);
    }
  }
  return fail("busy", 429, 60);
}

import { fail, fromEvents, readBody, sameOrigin, visitorOf } from "@/lib/agent/http";
import { checkLimit } from "@/lib/agent/limits";
import { systemPrompt } from "@/lib/agent/prompt";
import { sign } from "@/lib/agent/sign";

/**
 * POST /api/agent — the voice agent's only server endpoint. Takes the recent conversation, and a WAV
 * recording when the browser could not turn speech into text. Answers with a plain-text
 * stream written by Gemini. The API key stays here. Errors are JSON: { error, retryAfter? }. See wiki/voice-agent.md.
 */
export const runtime = "nodejs";
export const maxDuration = 30;

const API = "https://generativelanguage.googleapis.com/v1beta/models";
/** Tried in order: each model has its own free quota, so the second covers the first when it runs out. */
const DEFAULT_MODELS = "gemini-3.5-flash-lite,gemini-3.8-flash";

/** Text alone needs little; a recording is at most 20 s of 16 kHz WAV, about 860 KB in base64. */
const MAX_BODY = 920_000;
const MAX_TEXT = 24_000;
const MAX_MESSAGE = 600;
const MAX_REPLY = 2_000;
const MAX_TURNS = 16;

type Turn = { role: "user" | "model"; text: string };
type Conversation = { turns: Turn[]; audio?: string };

function parse(body: string): Conversation | null {
  let data: unknown;
  try {
    data = JSON.parse(body);
  } catch {
    return null;
  }
  const { messages, audio } = (data ?? {}) as { messages?: unknown; audio?: unknown };
  // "UklGR" is base64 for the "RIFF" that opens every WAV file.
  if (audio !== undefined && (typeof audio !== "string" || !audio.startsWith("UklGR") || !/^[A-Za-z0-9+/]+={0,2}$/.test(audio))) return null;
  if (!Array.isArray(messages) || body.length - (audio?.length ?? 0) > MAX_TEXT) return null;
  const turns: Turn[] = [];
  for (const m of messages.slice(-MAX_TURNS) as unknown[]) {
    const { role, text } = (m ?? {}) as { role?: unknown; text?: unknown };
    if ((role !== "user" && role !== "model") || typeof text !== "string") return null;
    const clean = text.trim();
    if (!clean) continue;
    if (clean.length > (role === "user" ? MAX_MESSAGE : MAX_REPLY)) return null;
    const last = turns.at(-1);
    // Gemini expects roles to alternate; an interrupted answer can leave two visitor turns in a row.
    if (last?.role === role) last.text += `\n${clean}`;
    else turns.push({ role, text: clean });
  }
  while (turns[0]?.role === "model") turns.shift();
  if (audio) return { turns, audio };
  return turns.at(-1)?.role === "user" ? { turns } : null;
}

async function askGemini(key: string, { turns, audio }: Conversation, signal: AbortSignal): Promise<Response | { status: number }> {
  const models = (process.env.GEMINI_MODEL || DEFAULT_MODELS).split(",").map((m) => m.trim()).filter(Boolean);
  let status = 502;
  for (const model of models) {
    // Give up on a model that has not started answering in 10 s; once it streams, only `signal` can stop it.
    const slow = new AbortController();
    const timer = setTimeout(() => slow.abort(), 10_000);
    try {
      const res = await fetch(`${API}/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        cache: "no-store",
        signal: AbortSignal.any([signal, slow.signal]),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt(!!audio) }] },
          contents: [
            ...turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
            ...(audio ? [{ role: "user", parts: [{ inlineData: { mimeType: "audio/wav", data: audio } }] }] : []),
          ],
          generationConfig: {
            maxOutputTokens: 800,
            // Speed matters most in speech. Only the Lite models accept MINIMAL.
            thinkingConfig: { thinkingLevel: model.includes("lite") ? "MINIMAL" : "LOW" },
          },
        }),
      });
      if (res.ok && res.body) return res;
      status = res.status;
      // Google's message names the problem (bad key, retired model, quota) and never contains the key.
      console.error(`[agent] ${model} answered ${status}: ${(await res.text()).slice(0, 300)}`);
    } catch (e) {
      if (signal.aborted) throw e;
      status = 504;
      console.error(`[agent] ${model} did not answer`, e instanceof Error ? e.name : e);
    } finally {
      clearTimeout(timer);
    }
  }
  return { status };
}

type Chunk = { candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[] };

/** Gemini's events → just the words, then a signature that lets /api/agent/voice speak them. */
function wordsOnly(upstream: ReadableStream<Uint8Array>, key: string) {
  const encoder = new TextEncoder();
  let all = "";
  return fromEvents<Chunk>(
    upstream,
    (chunk) => {
      const text = chunk.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text ?? "").join("") ?? "";
      all += text;
      return encoder.encode(text);
    },
    () => encoder.encode(`\u0000${sign(all, key)}`),
  );
}

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("forbidden", 403);
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    console.error("[agent] GEMINI_API_KEY is not set");
    return fail("not_configured", 503);
  }

  const wait = checkLimit(visitorOf(request), "text");
  if (wait) return fail("rate_limited", 429, wait);

  const body = await readBody(request, MAX_BODY);
  const conversation = body ? parse(body) : null;
  if (!conversation) return fail("bad_request", 400);

  try {
    const res = await askGemini(key, conversation, request.signal);
    if (!(res instanceof Response)) return res.status === 429 ? fail("busy", 429, 60) : fail("unavailable", 502);
    return new Response(wordsOnly(res.body!, key), {
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
    });
  } catch {
    return fail("unavailable", 502);
  }
}

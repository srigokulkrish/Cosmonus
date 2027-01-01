/**
 * Request limits for /api/agent, its voice and /api/contact, held in memory. Each server instance counts on its own, so this stops casual abuse and
 * runaway tabs rather than a distributed attack; wiki/voice-agent.md describes the Vercel Firewall rule that covers that.
 * No addresses are written anywhere: they live in this map until their window passes.
 */
type Window = { count: number; resetAt: number };

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const windows = new Map<string, Window>();

function positive(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : fallback;
}

const PER_MINUTE = positive(process.env.AGENT_LIMIT_PER_MINUTE, 10);
const PER_DAY = positive(process.env.AGENT_LIMIT_PER_DAY, 80);
const SITE_PER_DAY = positive(process.env.AGENT_LIMIT_SITE_PER_DAY, 450);

/** Requests allowed per visitor each minute and day, and by the whole site each day. Resend's free plan sends 100 emails a day. */
const LIMITS = {
  text: [PER_MINUTE, PER_DAY, SITE_PER_DAY],
  voice: [PER_MINUTE, PER_DAY, SITE_PER_DAY],
  contact: [3, 10, 80],
} as const;

/** Seconds until the visitor may ask again, or 0 when this request is allowed (and counted). */
export function checkLimit(visitor: string, kind: keyof typeof LIMITS): number {
  const now = Date.now();
  if (windows.size > 5000) for (const [k, w] of windows) if (w.resetAt <= now) windows.delete(k);
  const [perMinute, perDay, sitePerDay] = LIMITS[kind];
  const rules: [string, number, number][] = [
    [`${kind}:m:${visitor}`, perMinute, MINUTE],
    [`${kind}:d:${visitor}`, perDay, DAY],
    [`${kind}:site`, sitePerDay, DAY],
  ];
  for (const [key, max] of rules) {
    const w = windows.get(key);
    if (w && w.resetAt > now && w.count >= max) return Math.ceil((w.resetAt - now) / 1000);
  }
  for (const [key, , length] of rules) {
    const w = windows.get(key);
    if (w && w.resetAt > now) w.count += 1;
    else windows.set(key, { count: 1, resetAt: now + length });
  }
  return 0;
}

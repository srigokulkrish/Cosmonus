import { createHmac, timingSafeEqual } from "node:crypto";

/**
 * Proof that a reply was written by our own agent. /api/agent signs each one and /api/agent/voice speaks only signed text,
 * so nobody can use the voice (and its quota) to read out words of their own.
 */
export function sign(text: string, key: string): string {
  return createHmac("sha256", `voice:${key}`).update(text).digest("base64url");
}

export function signed(text: string, signature: string, key: string): boolean {
  const a = Buffer.from(sign(text, key));
  const b = Buffer.from(signature);
  return a.length === b.length && timingSafeEqual(a, b);
}

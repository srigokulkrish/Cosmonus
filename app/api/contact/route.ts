import { toTopic, topics } from "@/components/contact/topics";
import { fail, readBody, sameOrigin, visitorOf } from "@/lib/agent/http";
import { checkLimit } from "@/lib/agent/limits";
import { enquiryEmail, enquiryFields, enquiryProblems, type Enquiry } from "@/lib/contact";

/**
 * POST /api/contact — sends the contact form to CONTACT_TO_EMAIL through Resend, with the visitor as the reply address.
 * Nothing is stored or logged here. Errors are JSON: { error, retryAfter? }. See wiki/deploy.md for the settings.
 */
export const runtime = "nodejs";
export const maxDuration = 15;

const oneLine = (v: string) => v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

export async function POST(request: Request) {
  if (!sameOrigin(request)) return fail("forbidden", 403);
  const body = await readBody(request, 32_000);
  let data: Record<string, unknown>;
  try {
    data = Object(JSON.parse(body ?? ""));
  } catch {
    return fail("bad_request", 400);
  }
  const text = (k: string) => (typeof data[k] === "string" ? (data[k] as string) : "");
  const enquiry = Object.fromEntries(enquiryFields.map((k) => [k, k === "message" ? text(k).trim() : oneLine(text(k))])) as Enquiry;
  // Only the choices the form offers are ever repeated in the email.
  const needs = Array.isArray(data.needs) ? data.needs.filter((n) => typeof n === "string") : [];
  if (enquiryProblems(enquiry).length) return fail("bad_request", 400);
  // A field people never see: whatever fills it in is a script, and is told nothing.
  if (text("extra")) return Response.json({ ok: true });

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    console.error("[contact] not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL");
    return fail("not_configured", 503);
  }
  const wait = checkLimit(visitorOf(request), "contact");
  if (wait) return fail("rate_limited", 429, wait);

  const topic = topics.find((t) => t.value === toTopic(text("topic")))!;
  const email = enquiryEmail(enquiry, needs, text("when"), topic.label);
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL || "Cosmonus website <onboarding@resend.dev>",
        to: [to],
        reply_to: enquiry.email,
        ...email,
      }),
    });
    if (res.ok) return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
    // The status is enough to find the cause; Resend's message can repeat addresses.
    console.error(`[contact] Resend answered ${res.status}`);
  } catch (e) {
    console.error("[contact] Resend did not answer", e instanceof Error ? e.name : "");
  }
  return fail("unavailable", 502);
}

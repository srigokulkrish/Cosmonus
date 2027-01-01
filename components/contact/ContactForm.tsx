"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { contact as copy } from "@/content/contact";
import { enquiryMax, enquiryProblems, type Enquiry, type EnquiryField } from "@/lib/contact";
import { site } from "@/lib/site";
import { toTopic, topics, type Topic } from "./topics";

const control = "w-full rounded-[4px] border border-edge bg-bg-2 px-4 text-[17px] text-fg transition-colors duration-200 hover:border-dim focus:border-fg focus:outline-1 focus:outline-offset-0 focus:outline-fg aria-[invalid=true]:border-fg";

type State = "ready" | "sending" | "failed" | "limited";

function read(form: HTMLFormElement): Enquiry {
  const data = new FormData(form);
  const text = (k: string) => String(data.get(k) ?? "").trim();
  return { name: text("name"), email: text("email"), phone: text("phone"), message: text("message") };
}

/**
 * Name, email, an optional phone number and a message, sent by /api/contact. The link that brought someone here (?topic=)
 * sets the subject and the question above the message. If sending fails, the same words can go from their own email.
 */
export function ContactForm({ topic = "general" }: { topic?: Topic }) {
  const uid = useId();
  const chosen = topics.find((t) => t.value === topic)!;
  const [wrong, setWrong] = useState<EnquiryField[]>([]);
  const [state, setState] = useState<State>("ready");
  const [mail, setMail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sentTo) thanks.current?.focus();
  }, [sentTo]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const v = read(form);
    const problems = enquiryProblems(v);
    setWrong(problems);
    if (problems.length) {
      setState("ready");
      (form.elements.namedItem(problems[0]) as HTMLElement).focus();
      return;
    }
    setState("sending");
    let status = 0;
    try {
      const extra = new FormData(form).get("extra");
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, topic, extra }) });
      status = res.status;
    } catch {
      // Offline, or the connection dropped: handled as a failure below.
    }
    if (status === 200) {
      setState("ready");
      setSentTo(v.email);
      return;
    }
    const text = [v.message, "", v.name, v.email, v.phone].join("\n").trim();
    setMail(`mailto:${site.contactEmail}?subject=${encodeURIComponent(`${chosen.label}, from ${v.name}`)}&body=${encodeURIComponent(text)}`);
    setState(status === 429 ? "limited" : "failed");
  }

  if (sentTo) {
    return (
      <div className="fade-in flex flex-col items-start gap-5">
        <h2 ref={thanks} tabIndex={-1} className="t-h2 outline-none">{copy.sent.title}</h2>
        <p className="t-lead text-dim">{copy.sent.body} <span className="break-all text-fg">{sentTo}</span>.</p>
        <button type="button" onClick={() => setSentTo("")} className={buttonClass("secondary")}>{copy.sent.again}</button>
      </div>
    );
  }

  const field = (k: EnquiryField, hint = false) => ({
    id: `${uid}-${k}`,
    name: k,
    maxLength: enquiryMax[k],
    onChange: () => wrong.includes(k) && setWrong(wrong.filter((w) => w !== k)),
    "aria-invalid": wrong.includes(k) || undefined,
    "aria-describedby": [hint && `${uid}-${k}-hint`, wrong.includes(k) && `${uid}-${k}-error`].filter(Boolean).join(" ") || undefined,
  });
  const shell = (k: EnquiryField, input: ReactNode, hint?: string) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={`${uid}-${k}`} className="text-[17px]">
        {copy.labels[k]}{k === "phone" && <span className="text-dim"> ({copy.labels.optional})</span>}
      </label>
      {hint && <p id={`${uid}-${k}-hint`} className="t-small text-dim">{hint}</p>}
      {input}
      {wrong.includes(k) && <p id={`${uid}-${k}-error`} className="t-small font-medium">{copy.errors[k]}</p>}
    </div>
  );

  return (
    <form noValidate method="post" onSubmit={onSubmit} className="flex flex-col gap-6">
      {shell("name", <input type="text" autoComplete="name" required className={`${control} h-14`} {...field("name")} />)}
      <div className="pairs gap-y-6">
        {shell("email", <input type="email" inputMode="email" autoComplete="email" spellCheck={false} required className={`${control} h-14`} {...field("email")} />)}
        {shell("phone", <input type="tel" inputMode="tel" autoComplete="tel" className={`${control} h-14`} {...field("phone")} />)}
      </div>
      {shell("message", <textarea rows={5} required className={`${control} min-h-36 resize-y py-3.5 leading-normal`} {...field("message", topic !== "general")} />, topic === "general" ? undefined : chosen.ask)}
      <div aria-hidden="true" className="hidden"><input type="text" name="extra" tabIndex={-1} autoComplete="off" /></div>
      <div className="mt-2 flex flex-col items-start gap-5">
        <button type="submit" aria-disabled={state === "sending"} className={`${buttonClass()} aria-disabled:opacity-60`}>{state === "sending" ? copy.sending : copy.send}</button>
        <p role="status" className="t-body empty:hidden">
          {(state === "failed" || state === "limited") && <>{copy[state]} <a href={mail} className="underline underline-offset-4">{copy.fallback}</a>.</>}
        </p>
      </div>
    </form>
  );
}

/** Reads ?topic=. Render inside <Suspense> so the page still prerenders. */
export function ContactFormFromQuery() {
  return <ContactForm topic={toTopic(useSearchParams().get("topic"))} />;
}

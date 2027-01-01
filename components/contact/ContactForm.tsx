"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { contact as copy } from "@/content/contact";
import { track } from "@/lib/analytics";
import { enquiryEmail, enquiryFields, enquiryMax, enquiryProblems, needs, times, type Enquiry, type EnquiryField, type Need } from "@/lib/contact";
import { site } from "@/lib/site";
import { toTopic, topics, type Topic } from "./topics";

/** The label sits inside the box, above what is typed, and the whole box can be pressed. */
const box = "field flex cursor-text flex-col gap-1 rounded-[10px] border border-edge bg-(--box) px-4 pt-3 pb-2.5 transition-[border-color,background-color,box-shadow] duration-200 hover:border-dim";
const control = "w-full bg-transparent text-[18px] text-fg outline-none placeholder:text-hint";
const Star = () => <span aria-hidden="true" className="text-violet-text"> *</span>;
const chip = "flex min-h-11 cursor-pointer items-center rounded-full border border-edge px-5 text-base transition-colors duration-200 hover:border-fg has-checked:border-violet has-checked:bg-violet has-checked:text-white has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-fg";

/** What the link that brought someone here already tells us. */
const START: Partial<Record<Topic, Need[]>> = { support: ["support"], careers: ["careers"], partnership: ["other"], press: ["other"] };

type State = "ready" | "sending" | "failed" | "limited";

/**
 * What they need, then a message, then who they are, sent by /api/contact. Questions about dates and budget appear only when
 * there is a project to ask about. Only the message, name and email are required. If sending fails, the same words can go
 * from their own email.
 */
export function ContactForm({ topic = "general" }: { topic?: Topic }) {
  const uid = useId();
  const arrived = topics.find((t) => t.value === topic)!;
  const [chosen, setChosen] = useState<Need[]>(START[topic] ?? []);
  const [wrong, setWrong] = useState<EnquiryField[]>([]);
  const [state, setState] = useState<State>("ready");
  const [mail, setMail] = useState("");
  const [sentTo, setSentTo] = useState("");
  const thanks = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sentTo) thanks.current?.focus();
  }, [sentTo]);

  const project = chosen.length ? needs.some((n) => n.work && chosen.includes(n.id)) : topic === "project" || topic === "studio";
  const studio = (["photography", "film", "content"] as Need[]).some((n) => chosen.includes(n));
  const technology = (["design", "website", "app", "ai"] as Need[]).some((n) => chosen.includes(n));
  /** The question above the message follows the latest answer. */
  const asking: Topic = technology ? "project" : studio ? "studio" : chosen.includes("support") ? "support" : chosen.includes("careers") ? "careers" : topic;
  const hint = topics.find((t) => t.value === asking)!.ask;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = Object.fromEntries(enquiryFields.map((k) => [k, String(data.get(k) ?? "").trim()])) as Enquiry;
    const problems = enquiryProblems(v);
    setWrong(problems);
    if (problems.length) {
      setState("ready");
      (form.elements.namedItem(problems[0]) as HTMLElement).focus();
      return;
    }
    setState("sending");
    const when = String(data.get("when") ?? "");
    let status = 0;
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...v, needs: chosen, when, topic, extra: data.get("extra") }) });
      status = res.status;
    } catch {
      // Offline, or the connection dropped: handled as a failure below.
    }
    if (status === 200) {
      setState("ready");
      setSentTo(v.email);
      // What was asked for, never who asked or what they wrote.
      track("generate_lead", { kind: asking, needs: chosen.join(",") || "none" });
      return;
    }
    const own = enquiryEmail(v, chosen, when, arrived.label);
    setMail(`mailto:${site.contactEmail}?subject=${encodeURIComponent(own.subject)}&body=${encodeURIComponent(own.text)}`);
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

  const field = (k: EnquiryField, hinted = false) => ({
    id: `${uid}-${k}`,
    name: k,
    maxLength: enquiryMax[k],
    placeholder: copy.examples[k],
    onChange: () => wrong.includes(k) && setWrong(wrong.filter((w) => w !== k)),
    "aria-invalid": wrong.includes(k) || undefined,
    "aria-describedby": [hinted && `${uid}-${k}-hint`, wrong.includes(k) && `${uid}-${k}-error`].filter(Boolean).join(" ") || undefined,
  });
  const shell = (k: EnquiryField, input: ReactNode, needed = false) => (
    <div className="flex flex-col gap-2">
      <label htmlFor={`${uid}-${k}`} data-wrong={wrong.includes(k) || undefined} className={box}>
        <span className="text-[15px] text-silver">{copy.labels[k]}{needed && <Star />}</span>
        {input}
      </label>
      {wrong.includes(k) && <p id={`${uid}-${k}-error`} className="t-small font-medium">{copy.errors[k]}</p>}
    </div>
  );
  const text = `${control} h-8`;
  const link = (project || chosen.includes("careers")) && shell("link", <input type="text" inputMode="url" autoComplete="url" autoCapitalize="none" spellCheck={false} className={text} {...field("link")} />);

  return (
    <form noValidate method="post" onSubmit={onSubmit} className="flex flex-col gap-12">
      <p className="t-small -mb-4 text-dim">{copy.needed}<Star /><span className="sr-only"> as required</span>. {copy.neededRest}</p>
      <fieldset className="m-0 min-w-0 border-0 p-0">
        <legend className="t-h3 p-0">{copy.needs}</legend>
        <p className="t-small mt-1 mb-5 text-dim">{copy.needsHint}</p>
        <div className="flex flex-wrap gap-2">
          {needs.map((n) => (
            <label key={n.id} className={chip}>
              <input type="checkbox" name="needs" value={n.id} checked={chosen.includes(n.id)} onChange={(e) => setChosen(e.target.checked ? [...chosen, n.id] : chosen.filter((c) => c !== n.id))} className="sr-only" />
              {n.label}
            </label>
          ))}
        </div>
      </fieldset>

      <section aria-labelledby={`${uid}-about`} className="flex flex-col gap-6">
        <div>
          <h2 id={`${uid}-about`} className="t-h3">{copy.about}</h2>
          <p id={`${uid}-message-hint`} className="t-small mt-1 text-dim">{hint}</p>
        </div>
        {shell("message", <textarea rows={5} required className={`${control} min-h-32 resize-y leading-normal`} {...field("message", true)} />, true)}
        {project && (
          <fieldset className="fade-in m-0 min-w-0 border-0 p-0">
            <legend className="mb-3 p-0 text-[17px]">{copy.when}</legend>
            <div className="flex flex-wrap gap-2">
              {times.map((t) => <label key={t} className={chip}><input type="radio" name="when" value={t} className="sr-only" />{t}</label>)}
            </div>
          </fieldset>
        )}
        {project ? (
          <div className="fade-in pairs gap-y-5">
            {shell("budget", <input type="text" autoComplete="off" className={text} {...field("budget")} />)}
            {link}
          </div>
        ) : link}
      </section>

      <section aria-labelledby={`${uid}-you`} className="flex flex-col gap-6">
        <h2 id={`${uid}-you`} className="t-h3">{copy.you}</h2>
        <div className="pairs gap-y-5">
          {shell("name", <input type="text" autoComplete="name" required className={text} {...field("name")} />, true)}
          {shell("company", <input type="text" autoComplete="organization" className={text} {...field("company")} />)}
          {shell("email", <input type="email" inputMode="email" autoComplete="email" spellCheck={false} required className={text} {...field("email")} />, true)}
          {shell("phone", <input type="tel" inputMode="tel" autoComplete="tel" className={text} {...field("phone")} />)}
        </div>
      </section>

      <div aria-hidden="true" className="hidden"><input type="text" name="extra" tabIndex={-1} autoComplete="off" /></div>
      <div className="flex flex-col items-start gap-5">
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
  const topic = toTopic(useSearchParams().get("topic"));
  return <ContactForm key={topic} topic={topic} />;
}

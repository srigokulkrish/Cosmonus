"use client";

import { useSearchParams } from "next/navigation";
import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { site } from "@/lib/site";
import { toTopic, topics, type Topic } from "./topics";

type Field = "name" | "email" | "message";
type Errors = Partial<Record<Field, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const control = "w-full rounded-[4px] border border-edge bg-bg-2 px-4 text-[17px] text-fg focus:border-fg focus:outline-1 focus:outline-offset-0 focus:outline-fg aria-[invalid=true]:border-fg";

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {};
  if (!v.name.trim()) e.name = "Enter your name.";
  if (!v.email.trim()) e.email = "Enter your email address so we can reply.";
  else if (!EMAIL.test(v.email.trim())) e.email = "Enter an email address like name@example.com.";
  if (!v.message.trim()) e.message = "Write a message. A few lines is enough.";
  return e;
}

function FieldShell({ id, label, hint, error, children }: { id: string; label: string; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[17px]">{label}</label>
      {hint && <p id={`${id}-hint`} className="t-small text-dim">{hint}</p>}
      {children}
      {error && <p id={`${id}-error`} className="t-small font-medium">{error}</p>}
    </div>
  );
}

/**
 * Contact form with no backend: on submit it opens the visitor's own email app with a mailto: link
 * to site.contactEmail, subject and body filled in. Nothing is stored or sent by the site.
 */
export function ContactForm({ initialTopic = "general" }: { initialTopic?: Topic }) {
  const uid = useId();
  const ids = { name: `${uid}-name`, email: `${uid}-email`, message: `${uid}-message` };
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [topic, setTopic] = useState<Topic>(initialTopic);
  const [errors, setErrors] = useState<Errors>({});
  const [opened, setOpened] = useState(false);
  const chosen = topics.find((t) => t.value === topic)!;

  const onField = (k: Field) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [k]: value }));
    if (errors[k]) setErrors((prev) => ({ ...prev, [k]: undefined }));
  };

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    const refs = { name: nameRef, email: emailRef, message: messageRef };
    const first = (["message", "name", "email"] as const).find((k) => next[k]);
    if (first) {
      setOpened(false);
      refs[first].current?.focus();
      return;
    }
    const name = values.name.trim();
    const subject = `${chosen.label}, from ${name}`;
    const body = `${values.message.trim()}\n\n${name}\n${values.email.trim()}`;
    window.location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const described = (k: Field, hint = false) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": [hint && `${ids[k]}-hint`, errors[k] && `${ids[k]}-error`].filter(Boolean).join(" ") || undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="flex flex-col gap-10">
      <fieldset className="m-0 border-0 p-0">
        <legend className="t-h3 mb-5 p-0">What is it about?</legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((t) => (
            <label key={t.value} className="flex min-h-11 cursor-pointer items-center rounded-full border border-edge px-5 text-base transition-colors duration-200 hover:border-fg has-checked:border-fg has-checked:bg-fg has-checked:text-bg has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-fg">
              <input type="radio" name="topic" value={t.value} checked={topic === t.value} onChange={() => setTopic(t.value)} className="sr-only" />
              {t.label}
            </label>
          ))}
        </div>
      </fieldset>
      <FieldShell id={ids.message} label="Your message" hint={chosen.ask} error={errors.message}>
        <textarea ref={messageRef} id={ids.message} name="message" rows={7} required value={values.message} onChange={onField("message")} className={`${control} min-h-44 resize-y py-3.5 leading-normal`} {...described("message", true)} />
      </FieldShell>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FieldShell id={ids.name} label="Name" error={errors.name}>
          <input ref={nameRef} id={ids.name} name="name" type="text" autoComplete="name" required value={values.name} onChange={onField("name")} className={`${control} h-13`} {...described("name")} />
        </FieldShell>
        <FieldShell id={ids.email} label="Email" error={errors.email}>
          <input ref={emailRef} id={ids.email} name="email" type="email" inputMode="email" autoComplete="email" spellCheck={false} required value={values.email} onChange={onField("email")} className={`${control} h-13`} {...described("email")} />
        </FieldShell>
      </div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
        <button type="submit" className={buttonClass()}>Open in your email app</button>
        <p className="t-small max-w-[44ch] text-dim">Nothing is sent or stored by this site. The form writes the email; you send it.</p>
      </div>
      <p role="status" className="t-body empty:hidden">
        {opened ? `Your email app should now be open with the message ready to send. If it did not open, write to ${site.contactEmail} directly.` : ""}
      </p>
    </form>
  );
}

/** Reads ?topic= and pre-selects it. Render inside <Suspense> so the page still prerenders. */
export function ContactFormFromQuery() {
  const topic = toTopic(useSearchParams().get("topic"));
  return <ContactForm key={topic} initialTopic={topic} />;
}

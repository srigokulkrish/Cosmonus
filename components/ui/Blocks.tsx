import type { ReactNode } from "react";
import { SmartLink } from "./Button";

/** A section's opening: a large title, and a line or a link to its right. */
export function Head({ title, lead, link, as: Tag = "h2", id }: { title: ReactNode; lead?: string; link?: { href: string; label: string }; as?: "h1" | "h2"; id?: string }) {
  return (
    <div className="grid12 items-end gap-y-6">
      <Tag id={id} className={`lg:col-span-7 ${Tag === "h1" ? "t-h1 metal" : "t-h2"}`}>{title}</Tag>
      {(lead || link) && (
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:col-start-9 lg:pb-1.5">
          {lead && <p className="t-lead text-dim">{lead}</p>}
          {link && <TextLink {...link} />}
        </div>
      )}
    </div>
  );
}

export function TextLink({ href, label }: { href: string; label: string }) {
  return (
    <SmartLink href={href} className="link inline-flex min-h-11 items-center text-base font-medium">
      {label}
    </SmartLink>
  );
}

/** A page's opening when type alone carries it. */
export function PageTitle({ title, lead, children }: { title: ReactNode; lead: string; children?: ReactNode }) {
  return (
    <header className="shell grid12 gap-y-8 pt-[clamp(48px,7vw,112px)] pb-[clamp(40px,5vw,80px)]">
      <h1 className="t-h1 metal lg:col-span-10">{title}</h1>
      <div className="flex flex-col items-start gap-8 lg:col-span-5">
        <p className="t-lead text-dim">{lead}</p>
        {children}
      </div>
    </header>
  );
}

/** Name on the left, what it means on the right, a rule between rows. */
export function Rows({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl className="border-b border-line">
      {items.map((i) => (
        <div key={i.title} className="grid gap-x-8 gap-y-2 border-t border-line py-6 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <dt className="t-h3">{i.title}</dt>
          <dd className="t-body max-w-[56ch] text-dim">{i.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Steps that really are in order. `numbered` off when the titles already say so. */
export function Steps({ items, numbered = true }: { items: { title: string; body: string }[]; numbered?: boolean }) {
  return (
    <ol className="grid list-none gap-x-8 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3 border-t border-edge pt-5">
          {numbered && <span className="t-small text-dim">{i + 1}</span>}
          <h3 className="t-h3">{s.title}</h3>
          <p className="t-body max-w-[36ch] text-dim">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Words that brighten as they are scrolled into reading position. */
export function Read({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p className={`read t-h2 ${className}`}>
      {text.split(" ").map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

export type FaqItem = { q: string; a: string };

export function Faq({ title = "Questions", items }: { title?: string; items: FaqItem[] }) {
  return (
    <section className="shell sec grid12 gap-y-10">
      <h2 className="t-h2 lg:col-span-4">{title}</h2>
      <div className="border-b border-line lg:col-span-8">
        {items.map((i) => (
          <details key={i.q} className="group border-t border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
              <span className="text-[19px] leading-snug tracking-[-0.015em]">{i.q}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="shrink-0 text-dim transition-transform duration-300 group-open:rotate-45">
                <path d="M8 1v14M1 8h14" />
              </svg>
            </summary>
            <p className="t-body max-w-[64ch] pb-7 text-dim">{i.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** The last thing on a page: one sentence and one place to go. */
export function Closing({ title, body, href, action, second }: { title: string; body?: string; href: string; action: string; second?: { href: string; label: string } }) {
  return (
    <section className="border-t border-line">
      <div className="shell sec grid12 items-end gap-y-8">
        <h2 className="t-h1 lg:col-span-8">{title}</h2>
        <div className="flex flex-col items-start gap-6 lg:col-span-4">
          {body && <p className="t-lead text-dim">{body}</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <SmartLink href={href} className="inline-flex min-h-12 items-center rounded-full bg-fg px-6 text-base font-medium text-bg transition-colors duration-200 hover:bg-silver">
              {action}
            </SmartLink>
            {second && <TextLink {...second} />}
          </div>
        </div>
      </div>
    </section>
  );
}

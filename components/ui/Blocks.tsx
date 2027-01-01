import type { ReactNode } from "react";
import { Scene, type SceneName } from "@/components/scenes/Scene";
import { Breadcrumbs, type Trail } from "@/components/site/Breadcrumbs";
import { ButtonLink, SmartLink } from "./Button";

/** A title whose words can arrive one after another (components/site/Motion.tsx). */
const Words = ({ text }: { text: ReactNode }) => typeof text === "string" ? text.split(" ").flatMap((w, i) => [i ? " " : "", <span key={i} className="inline-block">{w}</span>]) : text;

/** A section's opening: a title across two thirds, and a line or a link in the last one. */
export function Head({ title, lead, link }: { title: ReactNode; lead?: string; link?: { href: string; label: string } }) {
  return (
    <div className="grid12 items-end gap-y-5">
      <h2 data-reveal={typeof title === "string" ? "words" : ""} className="t-h2 lg:col-span-8"><Words text={title} /></h2>
      {(lead || link) && (
        <div data-reveal="" className="flex flex-col items-start gap-3 lg:col-span-4">
          {lead && <p className="t-lead text-dim">{lead}</p>}
          {link && <TextLink {...link} />}
        </div>
      )}
    </div>
  );
}

/** The other way to open a section: its title in the first third, its content across the other two. */
export function Side({ title, lead, children, className = "" }: { title: ReactNode; lead?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`grid12 gap-y-8 ${className}`}>
      <div data-reveal="" className="flex flex-col gap-5 lg:col-span-4">
        <h2 className="t-side">{title}</h2>
        {lead && <p className="t-body text-dim">{lead}</p>}
      </div>
      <div className="min-w-0 lg:col-span-8">{children}</div>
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

/** A page's opening when type alone carries it. Same two edges as Head. */
export function PageTitle({ title, lead, trail, children }: { title: ReactNode; lead: string; trail?: Trail; children?: ReactNode }) {
  return (
    <header className={`shell grid12 items-end gap-y-7 pb-[clamp(36px,4.5vw,72px)] ${trail ? "pt-[clamp(20px,2.5vw,40px)]" : "pt-[clamp(44px,6vw,96px)]"}`}>
      {trail && <Breadcrumbs trail={trail} className="lg:col-span-12" />}
      <h1 className="t-h1 metal lg:col-span-8">{title}</h1>
      <div className="flex flex-col items-start gap-6 lg:col-span-4">
        <p className="t-lead text-dim">{lead}</p>
        {children}
      </div>
    </header>
  );
}

/** Name, then what it means, a rule between rows. Made for the right-hand side of `Side`. */
export function Rows({ items }: { items: { title: string; body: string }[] }) {
  return (
    <dl data-reveal="list" className="border-b border-line">
      {items.map((i) => (
        <div key={i.title} className="pairs gap-y-2 border-t border-line py-6">
          <dt className="t-h3">{i.title}</dt>
          <dd className="t-body text-dim">{i.body}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A full-width list of places to go: name, what it is, and a note such as how far it has got. */
export function LinkRows({ items }: { items: { href: string; title: string; body: string; note?: string }[] }) {
  return (
    <ul data-reveal="list" className="list-none border-b border-line p-0">
      {items.map((i) => (
        <li key={i.href}>
          <SmartLink href={i.href} className="group grid12 gap-y-1.5 border-t border-line py-6 lg:items-baseline">
            <span className="t-h3 lg:col-span-4"><span className="link">{i.title}</span></span>
            <span className={`t-body text-dim ${i.note ? "lg:col-span-4" : "lg:col-span-8"}`}>{i.body}</span>
            {i.note && <span className="t-small lg:col-span-4">{i.note}</span>}
          </SmartLink>
        </li>
      ))}
    </ul>
  );
}

/** Steps that really are in order: three across the page, or four as two pairs beside a title. `numbered` off when the titles already say so. */
export function Steps({ items, numbered = true }: { items: { title: string; body: string }[]; numbered?: boolean }) {
  return (
    <ol data-reveal="list" className={`${items.length === 3 ? "thirds" : "pairs"} list-none gap-y-9 p-0`}>
      {items.map((s, i) => (
        <li key={s.title} className="flex flex-col gap-3 border-t border-edge pt-5">
          <h3 className="t-h3">{numbered && <span className="text-dim">{i + 1}. </span>}{s.title}</h3>
          <p className="t-body text-dim">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/** Words that brighten as they are scrolled into reading position. */
export function Read({ text, className = "" }: { text: string; className?: string }) {
  return (
    <p className={`read ${className || "t-h2"}`}>
      {text.split(" ").map((w, i) => (
        <span key={i}>{w} </span>
      ))}
    </p>
  );
}

export type FaqItem = { q: string; a: string };

export function Faq({ title = "Questions", items }: { title?: string; items: FaqItem[] }) {
  return (
    <section className="shell sec">
      <Side title={title}><div data-reveal="list" className="border-b border-line">
        {items.map((i) => (
          <details key={i.q} className="group border-t border-line">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
              <h3 className="text-[19px] leading-snug font-normal tracking-[-0.015em]">{i.q}</h3>
              <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="shrink-0 text-dim transition-transform duration-300 group-open:rotate-45">
                <path d="M8 1v14M1 8h14" />
              </svg>
            </summary>
            <p className="t-body max-w-[64ch] pb-7 text-dim">{i.a}</p>
          </details>
        ))}
      </div></Side>
    </section>
  );
}

/** The last thing on a page: one sentence and one place to go. */
export function Closing({ scene, title, body, href, action, second, credit }: { scene: SceneName; credit?: React.ReactNode; title: string; body?: string; href: string; action: string; second?: { href: string; label: string } }) {
  return (
    <section className="relative isolate flex min-h-[96svh] items-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Scene name={scene} arrive />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-bg to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] bg-linear-to-t from-bg from-15% via-bg/75 via-55% to-transparent" />
      </div>
      {credit && <p className="absolute top-24 left-[clamp(20px,4vw,60px)] text-[12px] text-dim min-[1560px]:left-[calc((100vw-1560px)/2+60px)]">{credit}</p>}
      <div className="shell grid12 pointer-events-none items-end gap-y-8 pb-[clamp(36px,5vw,72px)] max-sm:pb-24">
        <h2 data-reveal="" className="t-display metal lg:col-span-8">{title}</h2>
        <div className="pointer-events-auto flex flex-col items-start gap-6 lg:col-span-4 lg:pb-2">
          {body && <p className="t-lead text-silver">{body}</p>}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={href}>{action}</ButtonLink>
            {second && <TextLink {...second} />}
          </div>
        </div>
      </div>
    </section>
  );
}

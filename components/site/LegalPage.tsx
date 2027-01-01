import type { ReactNode } from "react";

/** `id` lets another page link straight to a section. */
export type LegalSection = { id?: string; title: string; body: ReactNode };

/** Privacy and Terms: plain reading pages. `updated` is the day the text last changed; change it with any edit. */
export function LegalPage({ title, lead, updated, sections }: { title: string; lead: ReactNode; updated: string; sections: LegalSection[] }) {
  return (
    <article className="shell pt-[clamp(48px,7vw,112px)] pb-[clamp(60px,7.5vw,120px)]">
      <header className="grid12 items-end gap-y-5 pb-[clamp(36px,4.5vw,72px)]">
        <h1 className="t-h1 metal lg:col-span-4">{title}</h1>
        <div className="flex max-w-[46rem] flex-col gap-3 lg:col-span-8">
          <p className="t-lead text-dim">{lead}</p>
          <p className="t-small text-dim">Last updated {updated}</p>
        </div>
      </header>
      {sections.map((s) => (
        <section key={s.title} id={s.id} className="scroll-mt-24 grid12 gap-y-4 border-t border-line py-10">
          <h2 className="t-h3 lg:col-span-4">{s.title}</h2>
          <div className="t-body flex max-w-[64ch] flex-col gap-4 text-[#cfcfd4] lg:col-span-8 [&_a]:text-fg [&_a]:underline [&_a]:underline-offset-4">{s.body}</div>
        </section>
      ))}
    </article>
  );
}

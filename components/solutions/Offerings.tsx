import type { Offering } from "@/content/solutions";

/** What we offer: a line each, opening to when it fits, what it covers and what comes out of it. The first starts open. */
export function Offerings({ items }: { items: Offering[] }) {
  return (
    <section aria-label="What we offer" className="shell">
      <div data-reveal="list" className="border-b border-line">
        {items.map((o, i) => (
          <details key={o.name} open={i === 0} className="group border-t border-line">
            <summary className="grid12 cursor-pointer list-none gap-y-3 py-7 lg:items-baseline lg:py-9 [&::-webkit-details-marker]:hidden">
              <h2 className="t-side lg:col-span-4">{o.name}</h2>
              <span className="flex items-start justify-between gap-8 lg:col-span-8">
                <span className="t-lead max-w-[38rem]">{o.body}</span>
                <svg width="20" height="20" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.3" aria-hidden="true" className="mt-1.5 shrink-0 text-dim transition-[rotate,color] duration-300 group-open:rotate-45 group-hover:text-fg"><path d="M8 1v14M1 8h14" /></svg>
              </span>
            </summary>
            <div className="thirds t-body gap-y-6 pb-9 lg:pb-12">
              <div><h3 className="mb-2 text-dim">Right when</h3><p>{o.when}</p></div>
              <div><h3 className="mb-2 text-dim">What it covers</h3><ul className="list-none border-b border-line p-0">{o.covers.map((x) => <li key={x} className="border-t border-line py-2.5">{x}</li>)}</ul></div>
              <div><h3 className="mb-2 text-dim">You receive</h3><p>{o.receive}</p></div>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

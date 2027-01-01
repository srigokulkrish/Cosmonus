import type { Offering } from "@/content/solutions";

/** What we offer, in full: what it is and when it fits, then what it covers and what comes out of it. */
export function Offerings({ items }: { items: Offering[] }) {
  return (
    <section aria-label="What we offer" className="shell">
      <ul className="list-none border-b border-line p-0">
        {items.map((o) => (
          <li key={o.name} className="grid12 gap-y-6 border-t border-line py-8 lg:py-11">
            <h2 className="t-side lg:col-span-4">{o.name}</h2>
            <div className="flex flex-col gap-6 lg:col-span-4">
              <p className="t-body">{o.body}</p>
              <div className="t-body"><h3 className="text-dim">Right when</h3><p>{o.when}</p></div>
            </div>
            <div className="flex flex-col gap-6 lg:col-span-4">
              <div className="t-body">
                <h3 className="mb-2 text-dim">What it covers</h3>
                <ul className="list-none border-b border-line p-0">{o.covers.map((x) => <li key={x} className="border-t border-line py-2.5">{x}</li>)}</ul>
              </div>
              <div className="t-body"><h3 className="text-dim">You receive</h3><p>{o.receive}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

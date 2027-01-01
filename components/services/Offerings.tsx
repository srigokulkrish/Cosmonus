import type { Offering } from "@/content/services";

/** What we offer and what comes out of it. */
export function Offerings({ items }: { items: Offering[] }) {
  return (
    <section aria-label="What we offer" className="shell">
      <ul className="list-none border-b border-line p-0">
        {items.map((o) => (
          <li key={o.name} className="grid12 gap-y-4 border-t border-line py-9 lg:py-12">
            <h2 className="t-h3 lg:col-span-4 lg:!text-[clamp(26px,2.5vw,38px)]">{o.name}</h2>
            <p className="t-lead lg:col-span-5">{o.body}</p>
            <div className="t-body lg:col-span-3"><p className="text-dim">You receive</p><p>{o.receive}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

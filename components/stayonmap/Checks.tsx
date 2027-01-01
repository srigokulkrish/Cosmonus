import Image from "next/image";
import { Sx } from "./StayOnMap";

const Listing = ({ rent, title, where, same }: { rent: string; title: string; where: string; same?: boolean }) => (
  <div className="w-full rounded-[14px] border border-[var(--s-200)] bg-[var(--card)] p-4">
    <p className="flex items-baseline justify-between gap-3"><b className="text-[17px]">{rent}</b><span className="text-[12px] text-[var(--s-500)]">Example</span></p>
    <p className="mt-1 text-[14px] font-semibold">{title}</p>
    <p className="mt-1 text-[13px]"><span className={same ? "rounded-[5px] bg-[var(--note)] px-1.5 py-0.5 text-[var(--note-ink)]" : "text-[var(--s-500)]"}>{where}</span></p>
  </div>
);
const Photo = ({ rent, title }: { rent: string; title: string }) => (
  <div className="min-w-0 flex-1 overflow-hidden rounded-[14px] border border-[var(--s-200)] bg-[var(--card)]">
    <div className="relative aspect-[4/5]"><Image src="/media/app/stayonmap-room.jpg" alt="" fill sizes="220px" className="object-cover" /><span className="absolute inset-2 rounded-[8px] border-2 border-[#f5d565]" /></div>
    <p className="px-3 pt-2.5 text-[15px] font-bold">{rent}</p><p className="px-3 pb-3 text-[12.5px] text-[var(--s-500)]">{title}</p>
  </div>
);

/** What each fraud check sees, drawn with examples. In the order of `checks.items` in content/products.ts. */
const art = [
  <div key="address" className="flex h-full flex-col justify-center gap-3 p-6"><Listing rent="₹18,000" title="2 BHK flat, sea breeze" where="Flat 2B, 14 Example Street" same /><Listing rent="₹11,500" title="Spacious flat, urgent" where="2B, No. 14, Example St" same /></div>,
  // adyar.webp is 1.54 m to a pixel, 2400 wide. Shown at 7200, 50 m is a circle of 98 px radius.
  <div key="near" className="sx-map h-full">
    <div className="turn absolute inset-0 bg-[url(/media/maps/adyar.webp)] bg-[length:7200px_auto] bg-[position:43%_38%]" />
    <span className="absolute top-1/2 left-1/2 size-[196px] -translate-1/2 rounded-full border-2 border-dashed border-[var(--note-ink)] bg-[#f5d565]/10" />
    <span className="pin t-apartment sel" style={{ left: "50%", top: "50%" }}>₹18K · 2BHK</span>
    <span className="pin t-apartment" style={{ left: "60%", top: "63%" }}>₹11.5K</span>
    <span className="from">© OpenStreetMap contributors</span>
  </div>,
  <div key="photo" className="flex h-full items-center gap-3 p-6"><Photo rent="₹18,000" title="2 BHK in Adyar" /><Photo rent="₹9,000" title="1 BHK in Saidapet" /></div>,
];

export function Checks({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ul data-reveal="list" className="thirds list-none gap-y-10 p-0">
      {items.map((c, i) => (
        <li key={c.title}>
          <Sx className="h-[360px] overflow-hidden rounded-[4px] bg-stayonmap"><div aria-hidden="true" className="h-full">{art[i]}</div></Sx>
          <h3 className="t-h3 mt-5">{c.title}</h3>
          <p className="t-body mt-2 text-dim">{c.body}</p>
        </li>
      ))}
    </ul>
  );
}

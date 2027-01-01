"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";

type Division = { name: string; href: string; body: string; art: ReactNode };

/** Products, Solutions, Studio: three large names, and beside them a picture of whichever one is pointed at or focused. */
export function Divisions({ items }: { items: Division[] }) {
  const [on, setOn] = useState(0);
  return (
    <div className="grid12 items-stretch gap-y-8">
      <ul data-reveal="list" className="list-none border-b border-line p-0 lg:col-span-7">
        {items.map((d, i) => (
          <li key={d.name} className="border-t border-line">
            <Link href={d.href} onPointerEnter={() => setOn(i)} onFocus={() => setOn(i)} className="group flex flex-col gap-3 py-7 lg:py-9">
              <h2 className={`t-h1 transition-colors duration-200 ${on === i ? "" : "lg:text-dim"}`}>{d.name}</h2>
              <p className="t-body max-w-[46ch] text-dim group-hover:text-fg">{d.body}</p>
              {/* On a phone there is nothing to point with, so each name carries its own picture. */}
              <div aria-hidden="true" className="relative mt-3 h-[440px] overflow-hidden rounded-[4px] lg:hidden">{d.art}</div>
            </Link>
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="relative hidden overflow-hidden rounded-[4px] bg-bg-2 lg:col-span-5 lg:block">
        {items.map((d, i) => (
          <div key={d.name} className={`absolute inset-0 transition-[opacity,scale] duration-500 ease-out ${on === i ? "" : "scale-[1.03] opacity-0"}`}>{d.art}</div>
        ))}
      </div>
    </div>
  );
}

import Link from "next/link";
import { breadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "./JsonLd";

export type Trail = { name: string; path: string }[];

/** Where a page sits, for people and for search engines: the same trail is shown and sent as BreadcrumbList data. */
export function Breadcrumbs({ trail, className = "" }: { trail: Trail; className?: string }) {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(trail)} />
      <nav aria-label="Breadcrumb" className={`t-small ${className}`}>
        <ol className="flex list-none flex-wrap items-center gap-x-2.5 p-0">
          {trail.map((t, i) => (
            <li key={t.path} className="flex items-center gap-x-2.5">
              {i > 0 && <span aria-hidden="true" className="text-dim">/</span>}
              {i < trail.length - 1
                ? <Link href={t.path} className="link inline-flex min-h-11 items-center">{t.name}</Link>
                : <span aria-current="page" className="inline-flex min-h-11 items-center text-silver">{t.name}</span>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

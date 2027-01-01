import Link from "next/link";
import { menus, site } from "@/lib/site";
import { CookieChoice } from "./Analytics";
import { HomeLink } from "./HomeLink";
import { ThemeButton } from "./ThemeButton";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col gap-14 pt-14 pb-8">
        <div className="grid12 gap-y-12">
          <div className="flex flex-col items-start gap-4 lg:col-span-4">
            <HomeLink logo="h-5 w-[154px]" />
            <p className="t-body text-dim">{site.tagline}<span className="block">{site.place.city}, {site.place.country}</span></p>
            <a href={`mailto:${site.contactEmail}`} className="link flex min-h-11 items-center">
              {site.contactEmail}
            </a>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-(--gut) gap-y-10 sm:grid-cols-4 lg:col-span-8">
            {menus.map((m) => (
              <div key={m.id} className="flex flex-col">
                <Link href={m.href} className="flex min-h-10 items-center font-medium">
                  {m.label}
                </Link>
                {m.links.map((l) => (
                  <Link key={l.href} href={l.href} className="flex min-h-10 items-center text-dim transition-colors duration-200 hover:text-fg">
                    {l.name}
                  </Link>
                ))}
              </div>
            ))}
          </nav>
        </div>
        <div className="t-small flex flex-wrap items-center gap-x-7 text-dim">
          <span className="py-2">© {new Date().getFullYear()} {site.legal}</span>
          <Link href="/contact" className="py-2 hover:text-fg">Contact</Link>
          <Link href="/privacy" className="py-2 hover:text-fg">Privacy</Link>
          <Link href="/terms" className="py-2 hover:text-fg">Terms</Link>
          <CookieChoice className="py-2 hover:text-fg" />
          <ThemeButton words className="py-2 hover:text-fg" />
        </div>
      </div>
    </footer>
  );
}

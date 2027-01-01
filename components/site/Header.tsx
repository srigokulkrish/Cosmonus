"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { menuForPath, menus, type MenuId } from "@/lib/site";
import { Logo } from "./Logo";

/**
 * Each label is a link to its overview; its panel opens on hover, or from the small button beside it for keyboard and touch.
 * Below 1024px the whole menu is a full-screen dialog.
 */
export function Header() {
  const pathname = usePathname();
  const current = menuForPath(pathname);
  const [open, setOpen] = useState<MenuId | null>(null);
  const root = useRef<HTMLElement>(null);
  const sheet = useRef<HTMLDialogElement>(null);
  const timer = useRef(0);

  // A new page closes everything.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(null);
  }
  useEffect(() => sheet.current?.close(), [pathname]);

  // The dialog is for small screens: growing the window past it must not leave the page locked behind it.
  useEffect(() => {
    const wide = window.matchMedia("(width >= 64rem)");
    const onWide = () => wide.matches && sheet.current?.close();
    wide.addEventListener("change", onWide);
    return () => wide.removeEventListener("change", onWide);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(null);
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  /** A short wait, so crossing the bar on the way to the page does not flash panels open and shut. */
  const later = (next: MenuId | null, ms: number) => {
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(next), ms);
  };
  const menu = menus.find((m) => m.id === open);

  return (
    <header
      ref={root}
      className="sticky top-0 z-40 bg-bg"
      onPointerLeave={(e) => e.pointerType === "mouse" && later(null, 180)}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          root.current?.querySelector<HTMLElement>(`[aria-controls="menu-${open}"]`)?.focus();
          setOpen(null);
        }
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && e.relatedTarget && setOpen(null)}
    >
      <div className="shell flex h-[72px] items-center justify-between lg:grid12">
        <Link href="/" aria-label="Cosmonus home" className="flex h-11 items-center justify-self-start lg:col-span-4">
          <Logo />
        </Link>
        <nav aria-label="Main" className="hidden lg:col-span-6 lg:block">
          <ul className="flex list-none items-center gap-7 p-0">
            {menus.map((m) => (
              <li key={m.id} className="flex items-center" onPointerEnter={(e) => e.pointerType === "mouse" && later(m.id, open ? 60 : 110)}>
                <Link
                  href={m.href}
                  onClick={() => later(null, 0)}
                  className={`flex h-11 items-center text-base tracking-[-0.01em] transition-colors duration-200 hover:text-fg ${current === m.id || open === m.id ? "text-fg" : "text-dim"}`}
                >
                  {m.label}
                </Link>
                <button
                  type="button"
                  aria-expanded={open === m.id}
                  aria-controls={`menu-${m.id}`}
                  aria-label={`${m.label} menu`}
                  onClick={() => later(open === m.id ? null : m.id, 0)}
                  className="flex h-11 w-7 items-center justify-center text-dim hover:text-fg"
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true" className={`transition-transform duration-200 ${open === m.id ? "rotate-180" : ""}`}>
                    <path d="M1.5 3.5 5 7l3.5-3.5" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 lg:col-span-2 lg:justify-self-end">
          <Link href="/contact" className="inline-flex h-11 items-center rounded-full bg-violet px-5 text-base font-medium tracking-[-0.01em] text-white transition-colors duration-200 hover:bg-violet-deep">
            Contact
          </Link>
          <button type="button" onClick={() => sheet.current?.showModal()} aria-haspopup="dialog" className="h-11 rounded-full border border-edge px-5 text-base lg:hidden">
            Menu
          </button>
        </div>
      </div>

      {menu && (
        <div
          id={`menu-${menu.id}`}
          onPointerEnter={() => clearTimeout(timer.current)}
          className="absolute inset-x-0 top-full hidden border-y border-line bg-bg lg:block"
        >
          <div key={menu.id} className="open-down shell grid12 pt-9 pb-12">
            <div className="col-span-4 flex flex-col items-start gap-3">
              <p className="t-lead max-w-[24ch] text-dim">{menu.desc}</p>
              {menu.overview && (
                <Link href={menu.href} className="link flex min-h-11 items-center font-medium">
                  {menu.overview}
                </Link>
              )}
            </div>
            <ul className="pairs col-span-8 list-none gap-y-7 p-0">
              {menu.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} aria-current={pathname === l.href ? "page" : undefined} className="group flex flex-col gap-1.5">
                    <span className="text-[30px] leading-tight tracking-[-0.03em] text-silver transition-colors duration-200 group-hover:text-white">{l.name}</span>
                    <span className="t-small text-dim">{l.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <dialog ref={sheet} aria-label="Menu" className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-bg text-fg backdrop:bg-bg">
        <div className="shell flex h-[72px] items-center justify-between">
          <Link href="/" aria-label="Cosmonus home" onClick={() => sheet.current?.close()} className="flex h-11 items-center">
            <Logo />
          </Link>
          <button type="button" onClick={() => sheet.current?.close()} className="h-11 rounded-full border border-edge px-5 text-base">
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="shell pt-4 pb-12">
          {menus.map((m) => (
            <div key={m.id} className="border-t border-line py-5">
              <Link href={m.href} onClick={() => sheet.current?.close()} className="flex min-h-12 items-center text-[34px] leading-none tracking-[-0.035em]">
                {m.label}
              </Link>
              <ul className="grid list-none grid-cols-2 gap-x-4 p-0">
                {m.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} onClick={() => sheet.current?.close()} aria-current={pathname === l.href ? "page" : undefined} className="flex min-h-11 items-center text-[17px] text-dim">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="border-t border-line pt-7">
            <Link href="/contact" onClick={() => sheet.current?.close()} className="flex h-13 items-center justify-center rounded-full bg-violet text-[17px] font-medium text-white">
              Contact
            </Link>
          </div>
        </nav>
      </dialog>
    </header>
  );
}

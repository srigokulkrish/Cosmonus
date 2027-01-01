"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";

/** The logo. It goes to the home page, and when you are already there it goes back to the top, which a plain link does not do. */
export function HomeLink({ className = "", logo, onClick }: { className?: string; logo?: string; onClick?: () => void }) {
  const home = usePathname() === "/";
  return (
    <Link
      href="/"
      aria-label="Cosmonus home"
      onClick={(e) => {
        onClick?.();
        if (!home || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
      }}
      className={`flex h-11 items-center ${className}`}
    >
      <Logo className={logo} />
    </Link>
  );
}

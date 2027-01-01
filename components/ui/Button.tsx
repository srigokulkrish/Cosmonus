import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary: "bg-fg text-bg hover:bg-silver",
  secondary: "border border-edge text-fg hover:border-fg",
};
export const buttonClass = (variant: keyof typeof styles = "primary", className = "") =>
  `inline-flex min-h-12 shrink-0 items-center justify-center rounded-full px-6 py-2.5 text-center text-base font-medium tracking-[-0.01em] transition-colors duration-200 ${styles[variant]} ${className}`;

/** A link styled as a button. The label says where it goes. Links that leave the site open a new tab. */
export function ButtonLink({ href, children, variant = "primary", className }: { href: string; children: ReactNode; variant?: keyof typeof styles; className?: string }) {
  return (
    <SmartLink href={href} className={buttonClass(variant, className)}>
      {children}
    </SmartLink>
  );
}

/** Next's Link for pages, a plain anchor for #jumps and mailto:, and a new tab for other sites. */
export function SmartLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  if (href.startsWith("/")) return <Link href={href} className={className}>{children}</Link>;
  const out = href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return <a href={href} className={className} {...out}>{children}</a>;
}

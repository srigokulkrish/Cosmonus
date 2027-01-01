import Link from "next/link";
import type { ReactNode } from "react";

/* Cosmonus violet for our own pages; each product's own colour for buttons that open that product. White on the green and the
   orange only reads at a large, bold size (WCAG 3:1), so those two are set larger. */
const styles = {
  primary: "bg-violet text-base font-medium text-white hover:bg-violet-deep",
  secondary: "border border-edge text-base font-medium text-fg hover:border-fg",
  stayonmap: "bg-stayonmap-brand text-[19px] font-bold text-white hover:bg-stayonmap-deep",
  happenous: "bg-happenous-brand text-[19px] font-bold text-white hover:bg-happenous-deep",
};
type Variant = keyof typeof styles;

export const buttonClass = (variant: Variant = "primary", className = "") =>
  `inline-flex min-h-12 shrink-0 items-center justify-center rounded-full px-6 py-2.5 text-center tracking-[-0.01em] transition-colors duration-200 ${styles[variant]} ${className}`;

/** A button that leaves for a product wears that product's colour, wherever it is. */
function variantFor(href: string): Variant {
  if (href.includes("stayonmap.com")) return "stayonmap";
  if (href.includes("com.happenous.app") || href.includes("happenous.com")) return "happenous";
  return "primary";
}

/** A link styled as a button. The label says where it goes. Links that leave the site open a new tab. */
export function ButtonLink({ href, children, variant, className }: { href: string; children: ReactNode; variant?: Variant; className?: string }) {
  return (
    <SmartLink href={href} className={buttonClass(variant ?? variantFor(href), className)}>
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

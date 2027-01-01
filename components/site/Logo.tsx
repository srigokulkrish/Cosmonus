// public/logo-white.png (from the original cosmonus.com) used as a mask, so it takes the surrounding text colour.
const wordmark = "url(/logo-white.png) center / contain no-repeat";

/** The wordmark. The parent link carries the accessible name. */
export function Logo({ className = "h-4 w-[123px]" }: { className?: string }) {
  return <span aria-hidden="true" className={`block bg-current ${className}`} style={{ mask: wordmark, WebkitMask: wordmark }} />;
}

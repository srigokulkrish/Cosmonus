import Image from "next/image";

/** A real app screen in a plain phone. Screens are 975 × 2110; `label` says what the screen shows. */
export function Device({ src, label, className = "w-[280px]", first = false, children }: { src?: string; label?: string; className?: string; first?: boolean; children?: React.ReactNode }) {
  return (
    <div role={label ? "img" : undefined} aria-label={label} className={`relative aspect-[975/2110] shrink-0 rounded-[44px] bg-black p-[9px] shadow-[0_0_0_1px_#4b4d53,0_0_0_5px_#1a1b1e,0_0_0_6px_#3a3c42,0_50px_90px_-30px_rgb(0_0_0/0.9)] ${className}`}>
      <div className="relative h-full overflow-hidden rounded-[35px] bg-bg-2">
        {src && <Image src={src} alt="" fill sizes="(width >= 64rem) 340px, 280px" quality={85} preload={first} className="object-cover object-top" />}
        {children}
      </div>
    </div>
  );
}

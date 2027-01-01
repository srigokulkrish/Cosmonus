import Image from "next/image";

/**
 * A picture that fills a box. `ratio` (CSS aspect-ratio) sets the box unless `className` does. `mono` is for the
 * company's own pages; products and Studio keep their colour.
 */
export function Picture({
  src,
  alt,
  ratio,
  mono = false,
  sizes = "100vw",
  position,
  className = "",
  first = false,
  drift = false,
}: {
  src: string;
  alt: string;
  ratio?: string;
  mono?: boolean;
  sizes?: string;
  position?: string;
  className?: string;
  /** Above the fold: loaded first. */
  first?: boolean;
  /** Large pictures: moves a little slower than the page. */
  drift?: boolean;
}) {
  return (
    <div data-reveal={first ? undefined : "image"} className={`relative overflow-hidden bg-bg-2 ${drift ? "drift" : ""} ${className}`} style={ratio ? { aspectRatio: ratio } : undefined}>
      <Image src={src} alt={alt} fill quality={85} sizes={sizes} preload={first} className={`object-cover ${mono ? "mono" : ""}`} style={position ? { objectPosition: position } : undefined} />
    </div>
  );
}

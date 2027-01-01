import { photos } from "@/content/studio";
import type { Work } from "./Gallery";

/** Selected work on the home page: photographs only, taken by us (owner, 2027-01-01: no generated images here). */
export const selected: Work[] = [photos.corn, photos.sign, photos.burger, photos.sun, photos.glass].map((p) => ({
  src: p.src, alt: p.alt, ratio: p.ratio, position: p.position, title: p.title, note: p.specs.split(" · ").slice(0, 2).join(", "),
}));

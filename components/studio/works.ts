import { photos, photographyPage } from "@/content/studio";
import type { Work } from "./Gallery";

const shot = (p: (typeof photos)[keyof typeof photos]): Work => ({ src: p.src, alt: p.alt, ratio: p.ratio, position: p.position, title: p.title, note: "Photographed" });
const [lane, rooftops, doorway] = photographyPage.generated.frames;
const made = (f: typeof lane): Work => ({ src: f.src, alt: f.alt, ratio: 1.5, title: f.title, note: "Generated, art-directed" });

/** Photographs and generated frames together, each saying which it is. */
export const selected: Work[] = [shot(photos.corn), made(lane), shot(photos.burger), made(rooftops), shot(photos.glass), shot(photos.sun), made(doorway)];

import type { MetadataRoute } from "next";
import { areaPath, areas } from "@/content/areas";
import { posts } from "@/content/blog";
import { notes } from "@/content/research";
import { photographyPage, photos } from "@/content/studio";
import { menus, site } from "@/lib/site";

/** The day the main pages last changed in substance. Change it with the copy: Google ignores dates it finds unreliable. */
const PAGES_UPDATED = "2027-01-01";

/**
 * Every public page. A date appears only where we know it: the main pages above, and each post's own. Google ignores
 * priority and changefreq, so neither is sent. Privacy and Terms are noindex and left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;
  const main = [...new Set(["/", ...menus.flatMap((m) => [m.href, ...m.links.map((l) => l.href)]), "/contact"])];
  const shots = [...new Set([...photographyPage.roll.items, photos.sea].map((p) => `${site.url}${p.src}`))];
  return [
    ...main.map((path) => ({ url: url(path), lastModified: PAGES_UPDATED, ...(path === "/studio/photography" ? { images: shots } : {}) })),
    ...areas.map((a) => ({ url: url(areaPath(a)) })),
    ...notes.map((n) => ({ url: url(`/company/research/${n.slug}`) })),
    ...posts.map((p) => ({ url: url(`/company/blog/${p.slug}`), lastModified: p.published })),
  ];
}

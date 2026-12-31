import { posts } from "@/content/blog";
import { capabilities } from "@/content/capabilities";
import { about, careers } from "@/content/company";
import { happenous, stayonmap } from "@/content/products";
import { notes } from "@/content/research";
import { studioPage } from "@/content/studio";
import { menus, site } from "@/lib/site";

/**
 * What the voice agent knows. Built from the same typed copy the pages render, so an edit in content/ reaches the
 * agent on the next deploy and the two can never disagree. Server only: it is sent to Gemini, never to the browser.
 */

/** Keys that hold media, layout or links rather than something the page says. */
const SKIP = new Set([
  "slug", "href", "image", "images", "alt", "imageAlt", "asset", "src", "video", "poster", "tone", "icon", "brand", "cover", "id",
  "variant", "more", "showsUp", "band", "showcase", "process", "photos", "clips", "ratio", "position", "zoom", "metaTitle",
  "metaDescription", "links", "linkGroups", "action", "cta", "label", "accent", "color", "shape",
]);

/**
 * Decoration rather than fact: icon names, colour keys and the drawn product screens ("4 going", "An example StayScore:
 * 4.4 out of 5"). The agent would otherwise repeat an illustration as if it were real. 20 characters is the shortest
 * length that keeps every question and heading that matters.
 */
const isDecoration = (t: string) => t.length < 20 || /^(an )?examples? /i.test(t);

/** Every sentence in a content object, in page order, without repeats, decoration or [PLACEHOLDER] text. */
function textOf(value: unknown, seen = new Set<string>()): string[] {
  if (typeof value === "string") {
    const t = value.trim();
    if (isDecoration(t) || /^[[/#]|^https?:/.test(t) || seen.has(t)) return [];
    seen.add(t);
    return [t];
  }
  if (Array.isArray(value)) return value.flatMap((v) => textOf(v, seen));
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => (SKIP.has(k) ? [] : textOf(v, seen)));
  }
  return [];
}

const section = (title: string, path: string, body: unknown) => `## ${title} (page: ${path})\n${textOf(body).join("\n")}`;

/** Pages the agent may offer as a link. The browser checks the reply against the same menus. */
const pages = [...menus.flatMap((m) => [`${m.href}: ${m.label}`, ...m.links.map((l) => `${l.href}: ${l.name}`)]), "/contact: Contact"];

function build(): string {
  return [
    `# ${site.name}\n${site.tagline}\n${site.description}\nLegal name: ${site.legal}. Founder: ${site.founder.name}.`,
    `# Contact\nThe contact page is /contact. Email: ${site.contactEmail}. The form opens the visitor's own email app. Topics: general, the studio (photography, video or content for brands), a partnership, press, help with StayOnMap or Happenous, careers.`,
    "# Status\nStayOnMap: live, web and Android, India. Happenous: live on Android, iPhone soon. Trust Score: live in StayOnMap. Spatial Intelligence: research. Agents: research and experiments; none is a product yet.",
    section("StayOnMap", "/product/stayonmap", stayonmap),
    section("Happenous", "/product/happenous", happenous),
    ...capabilities.map((c) => section(c.title, `/${c.section}/${c.slug}`, c)),
    section("Studio, for brands", "/studio", studioPage),
    section("About and approach", "/company/about", about),
    section("Careers", "/company/careers", careers),
    `## Research notes (page: /company/research)\n${notes.map((n) => `${n.title} (${n.kind}, ${n.status}): ${n.summary}`).join("\n")}`,
    `## Blog (page: /company/blog)\n${posts.map((p) => `${p.title}: ${p.summary}`).join("\n")}`,
    `# Pages\n${pages.join("\n")}`,
  ].join("\n\n");
}

let cached: string | undefined;
export function knowledge(): string {
  return (cached ??= build());
}

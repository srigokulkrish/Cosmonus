import { areaPath, areas } from "@/content/areas";
import { posts } from "@/content/blog";
import { about } from "@/content/company";
import { notes } from "@/content/research";
import { menus, site } from "@/lib/site";

/**
 * A plain summary of the site for AI tools that look for one (llmstxt.org). Built from the same copy as the pages, so it
 * cannot drift. It is a convenience, not a ranking factor: see wiki/seo/ai-search.md.
 */
export const dynamic = "force-static";

const link = (name: string, path: string, desc: string) => `- [${name}](${site.url}${path}): ${desc}`;

export function GET() {
  const body = [
    `# ${site.name}`,
    `> ${site.description}`,
    `Legal name: ${site.legal}. Based in ${site.place.city}, ${site.place.country}. Works with companies anywhere. Website: ${site.url}. Contact: ${site.contactEmail}. This content may be read and cited, but not used to train AI models.`,
    ...menus.map((m) => `## ${m.label}\n${m.overview ? `${link(m.overview, m.href, m.desc)}\n` : ""}${m.links.map((l) => link(l.name, l.href, l.desc)).join("\n")}`),
    `## Questions and answers\n${about.faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`,
    `## Research areas\n${areas.map((a) => link(a.title, areaPath(a), `${a.status}. ${a.lead}`)).join("\n")}`,
    `## Research notes\n${notes.map((n) => link(n.title, `/company/research/${n.slug}`, `${n.status}. ${n.summary}`)).join("\n")}`,
    `## Blog\n${posts.map((p) => link(p.title, `/company/blog/${p.slug}`, p.summary)).join("\n")}`,
    `## Contact\n${link("Contact", "/contact", "Start a project, brief the Studio, or ask about a product")}`,
  ].join("\n\n");
  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

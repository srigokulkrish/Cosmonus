import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Search engines and AI search may read everything public. Training AI models on it is refused (owner, 2027-01-01).
 * `__usage_ai-training` is the shared signal from the IETF draft; the rest name each company's training crawler. Never add
 * Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot or Claude-User here: they bring readers. See wiki/seo/ai-search.md.
 */
const TRAINING = ["__usage_ai-training", "GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "Meta-ExternalAgent", "Amazonbot", "CCBot", "Bytespider"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/api/" },
      { userAgent: TRAINING, disallow: "/" },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Everything public may be crawled, by search engines and AI services alike; only the API is closed. Which AI crawlers
 * index, retrieve or train, and how to close one of them, is in wiki/seo/ai-search.md.
 */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}

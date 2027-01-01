import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import { Analytics } from "@/components/site/Analytics";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { Motion } from "@/components/site/Motion";
import { SmoothAnchors } from "@/components/site/SmoothAnchors";
import { AgentDock } from "@/components/voice-agent/AgentDock";
import { AgentProvider } from "@/components/voice-agent/AgentProvider";
import { siteJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

// Headlines in Bricolage Grotesque, everything else in Instrument Sans: see wiki/design-system.md.
const headline = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-headline", display: "swap" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--font-text", display: "swap" });

export const viewport: Viewport = { themeColor: "#080808", colorScheme: "dark" };

// Site-wide SEO (mirrors the original cosmonus.com). Each page adds its own title, description, canonical and
// share tags through pageMetadata() in lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder.name, url: site.founder.url }],
  creator: site.name,
  publisher: site.name,
  keywords: site.keywords,
  category: "technology",
  formatDetection: { telephone: false, address: false, email: false },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Google Search Console "HTML tag" verification: set GOOGLE_SITE_VERIFICATION to the tag's content value. Bing: BING_SITE_VERIFICATION.
  // (If the domain is verified by DNS record instead, nothing is needed here.)
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } } : {}),
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${headline.variable} ${text.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-violet focus:px-5 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <Header />
        <AgentProvider>
          <main id="main">{children}</main>
          <Footer />
          <AgentDock />
        </AgentProvider>
        <SmoothAnchors />
        <Motion />
        <Analytics />
        {/* Organization + WebSite structured data */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }} />
      </body>
    </html>
  );
}

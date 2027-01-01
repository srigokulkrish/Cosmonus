// The site's map and constants. The header, mobile menu, footer, sitemap and voice agent all read from here.

export type MenuLink = { name: string; href: string; desc: string };
export type MenuId = "products" | "solutions" | "studio" | "company";
export type Menu = {
  id: MenuId;
  label: string;
  href: string;
  /** What the division is, in a sentence. */
  desc: string;
  /** Names the overview page in the open menu. Company has none: its first link is About. */
  overview?: string;
  links: MenuLink[];
};

// Products stay at /product: the old site's /products was permanently redirected there, and browsers remember that, so
// sending /product back to /products would trap returning visitors in a loop.
export const menus: Menu[] = [
  {
    id: "products",
    label: "Products",
    href: "/product",
    desc: "Technology we build and own.",
    overview: "All products",
    links: [
      { name: "StayOnMap", href: "/product/stayonmap", desc: "Find a home on the map, without a broker" },
      { name: "Happenous", href: "/product/happenous", desc: "Find something to do nearby, and people to do it with" },
    ],
  },
  {
    id: "solutions",
    label: "Solutions",
    href: "/solutions",
    desc: "Digital products and intelligent systems we design and develop.",
    overview: "All solutions",
    links: [
      { name: "Design", href: "/solutions/design", desc: "Product, interface and digital experience design" },
      { name: "Development", href: "/solutions/development", desc: "Websites, web and mobile apps, custom software" },
      { name: "Intelligence", href: "/solutions/intelligence", desc: "AI integration, automation and agents" },
    ],
  },
  {
    id: "studio",
    label: "Studio",
    href: "/studio",
    desc: "Creative production and visual experiences for brands.",
    overview: "The Studio",
    links: [
      { name: "Photography", href: "/studio/photography", desc: "Products, places and people, shot for real" },
      { name: "Animation and video", href: "/studio/animation", desc: "Animated films, launch films and short loops" },
      { name: "Content creation", href: "/studio/content", desc: "Films, reels and posts in your brand's voice" },
    ],
  },
  {
    id: "company",
    label: "Company",
    href: "/company/about",
    desc: "Who we are, what we are learning, and how to join us.",
    links: [
      { name: "About", href: "/company/about", desc: "Who we are and how we think" },
      { name: "Research", href: "/company/research", desc: "What we are learning, and how far it has got" },
      { name: "Blog", href: "/company/blog", desc: "AI engineering in plain language" },
      { name: "Careers", href: "/company/careers", desc: "Work on the real world" },
    ],
  },
];

/** Which menu a path belongs to, so the header can mark it. The research areas sit under Company. */
export function menuForPath(pathname: string): MenuId | null {
  const seg = pathname.split("/")[1];
  const map: Record<string, MenuId> = { product: "products", solutions: "solutions", studio: "studio", company: "company", intelligence: "company", agents: "company" };
  return map[seg] ?? null;
}

export const site = {
  name: "Cosmonus",
  /** Canonical origin, with www — the same as the original cosmonus.com's canonical and sitemap. */
  url: "https://www.cosmonus.com",
  tagline: "Building Real-World Intelligence.",
  legal: "Cosmonus Pvt Ltd",
  description:
    "Cosmonus is an independent technology company based in Chennai, India. We build our own products, StayOnMap and Happenous, design and develop digital products and intelligent systems for businesses, and make photography, film and content in our Studio.",
  /** Where we work from (owner, 2027-01-01). No street address has been given: never invent one. */
  place: { city: "Chennai", region: "Tamil Nadu", country: "India" },
  contactEmail: "hello@cosmonus.com",
  /** SEO facts carried over from the original cosmonus.com's tags and structured data. */
  twitter: "@cosmonus",
  founder: {
    name: "Sri Gokul Krishnan",
    url: "https://srigokulkrishnan.com",
    /** From srigokulkrishnan.com, except LinkedIn (given by the owner, 2027-01-01) and GitHub (the account this site is published from). */
    profiles: [
      { name: "LinkedIn", href: "https://www.linkedin.com/in/srigokulkrishnan/" },
      { name: "Instagram", href: "https://www.instagram.com/srigokulkrishnan/" },
      { name: "X", href: "https://x.com/srigokulkrishn" },
      { name: "GitHub", href: "https://github.com/srigokulkrish" },
    ],
  },
  sameAs: ["https://www.linkedin.com/company/cosmonus"],
  keywords: [
    "Cosmonus",
    "real-world intelligence",
    "spatial intelligence",
    "trust score",
    "AI agents",
    "workflow agents",
    "product design",
    "web and mobile app development",
    "custom software development",
    "AI integration",
    "product photography",
    "AI animated video",
    "StayOnMap",
    "broker-free rentals",
    "map-based rental search",
    "Happenous",
    "activity-based social network",
    "AI engineering",
    "prompt engineering",
    "context engineering",
    "retrieval augmented generation",
    "vector database",
    "embeddings",
    "Model Context Protocol",
  ],
};

/** StayOnMap, tagged the same way, for whatever analytics StayOnMap itself keeps. Nothing is recorded on this site. */
export const STAYONMAP = "https://www.stayonmap.com";
export function stayOnMap(placement: string): string {
  return `${STAYONMAP}/?utm_source=cosmonus.com&utm_medium=website&utm_campaign=${placement}`;
}

/**
 * The Happenous Play listing, tagged with where on this site the visitor tapped. Play Console reads
 * the `referrer` UTM tags, so store visits and installs from cosmonus.com show up by placement
 * (Play Console → Grow → Store listing acquisition). Keep JSON-LD `sameAs` on the plain URL.
 */
export const HAPPENOUS_PLAY = "https://play.google.com/store/apps/details?id=com.happenous.app";
export function happenousOnPlay(placement: string): string {
  const referrer = `utm_source=cosmonus.com&utm_medium=website&utm_campaign=${placement}`;
  return `${HAPPENOUS_PLAY}&referrer=${encodeURIComponent(referrer)}`;
}

// The home page. Order and headlines: the owner's brief, 2027-01-01.
export const home = {
  hero: {
    title: "Building Real-World Intelligence.",
    lead: "We build products, engineer digital solutions, and create experiences for the world beyond the screen.",
  },
  divisions: [
    { name: "Products", href: "/product", body: "Technology we build and own. StayOnMap for finding a home, Happenous for finding something to do." },
    { name: "Services", href: "/services", body: "Digital products and intelligent systems we design and develop for businesses." },
    { name: "Studio", href: "/studio", body: "Photography, animated film and content, made for brands." },
  ],
  products: {
    title: "Two products for life in a city",
    lead: "Both are live, and both begin with the same thing: where you are.",
    stayonmap: {
      title: "Find a home. Skip the broker.",
      body: "Every home sits on the map with its rent on the pin. You talk to the owner directly, and nobody takes a commission.",
      facts: [
        ["Where", "47 cities across seven Indian states"],
        ["On", "Web and Android"],
        ["Cost", "Free to list, free to browse"],
        ["Trust", "Scored by people who lived there"],
      ],
    },
    happenous: {
      title: "Less scrolling. More doing.",
      body: "A social app that starts with an activity, not a profile. Find a run, a board game or a Sunday ride nearby, and go with the people doing it.",
      facts: [
        ["Where", "Twenty Indian cities"],
        ["On", "Android, with iPhone coming soon"],
        ["Cost", "Free"],
        ["Trust", "Reviews only from people who turned up"],
      ],
    },
  },
  services: { title: "What we design and build for businesses", lead: "The same team that makes our products, working on yours." },
  studio: {
    title: "AI for range. People for taste.",
    lead: "Cosmonus Studio makes photography, film and content for brands. Machines help us explore more. People choose what is worth keeping.",
  },
  research: { title: "What we are still working out", lead: "Questions our products raised. Each note says how far the work has got." },
  careers: {
    title: "Work on things you can walk past.",
    body: "We are a small team building for streets, homes and the people in them. We care about craft, and about never claiming what we have not built. There are no open roles right now, but we always want to meet people who make things.",
    action: "Introduce yourself",
  },
  contact: {
    title: "Let's build something meaningful.",
    options: [
      { topic: "project", title: "A technology project", body: "Design, development or AI for your business" },
      { topic: "studio", title: "A Studio project", body: "Photography, film or content for your brand" },
      { topic: "support", title: "StayOnMap or Happenous", body: "Questions about using our products" },
      { topic: "general", title: "Something else", body: "Partnerships, press or a good idea" },
    ],
  },
};

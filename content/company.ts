// Copy for the Company pages: About, Research, Blog, Careers. Never invent people, numbers, dates or open roles.

export const about = {
  meta: {
    title: "About Cosmonus: building real-world intelligence",
    description: "Cosmonus is an independent technology company with three divisions: products we own, solutions we offer and a creative studio, joined by research in the open.",
  },
  title: "We build for the world outside the screen.",
  lead: "Cosmonus is an independent technology company. We make our own products, design and build for others, and run a creative studio.",
  belief: "Most software understands text. Very little of it understands a street, a home, or a group of people deciding what to do this evening. Cosmonus exists to close that gap.",
  divisions: {
    title: "Three divisions, one team",
    items: [
      { title: "Products", body: "StayOnMap helps people find a home without a broker. Happenous helps them find something to do, and people to do it with. We build them, own them and run them.", href: "/product", action: "See the products" },
      { title: "Solutions", body: "Design, development and intelligence for businesses, from the people who make our own products.", href: "/solutions", action: "See the solutions" },
      { title: "Studio", body: "Photography, animated film and content for brands. AI for range, people for taste.", href: "/studio", action: "See the Studio" },
    ],
  },
  why: {
    title: "We start with problems, not technologies.",
    paragraphs: [
      "We look at something ordinary, like finding a place to live or deciding what to do this evening, and ask why it still works the way it does. Could it be simpler? Could it understand more about where you are and who you are with? Could the technology disappear into the experience?",
      "Then we build. Some ideas become products, some become research, some stay experiments. We keep all of it under one roof, so what we learn in one place makes the others better.",
    ],
  },
  principles: {
    title: "How we think",
    items: [
      { title: "Problems first", body: "We choose the problem before the tool. A new model is only interesting if it makes something real better." },
      { title: "The world is the test", body: "Streets, homes and groups of people are where our work is judged, so that is where we test it." },
      { title: "Simpler, then smarter", body: "We remove steps before we add intelligence. Often the most useful change is the one nobody notices." },
      { title: "Readable systems", body: "When software makes a judgement, a person should be able to see why and check the result." },
      { title: "Say only what is true", body: "We describe what we have built, label what is still an experiment, and publish what did not work." },
      { title: "One practice", body: "Design, film, engineering and research sit together, because the best ideas cross those lines." },
    ],
  },
  closing: { title: "Want to build with us?", href: "/contact", action: "Talk to us", second: { href: "/company/careers", label: "Join the team" } },
};

export const research = {
  meta: {
    title: "Research notes on place, trust and agents",
    description: "What Cosmonus is learning about place, trust and agents: research notes, experiments and company news, each labelled with how far the work has got.",
  },
  title: "We publish what we learn, including what did not work.",
  lead: "Our research follows our products: the questions about place and trust that come up when software meets the physical world.",
  notes: { title: "Notes" },
  areas: { title: "Areas we work in", lead: "Live means people use it today. Research and experiments are not products, and may never be." },
  status: [
    { title: "In progress", body: "Work that is under way. The note describes what we have so far and what is still open." },
    { title: "Conceptual", body: "A position or a sketch. Nothing in it is running yet, and it has not been tested." },
    { title: "Published", body: "Finished work. The note describes something that exists now." },
  ],
};

export const blog = {
  meta: {
    title: "Blog: AI engineering, explained plainly",
    description: "Plain explanations of AI engineering: models, embeddings, vector databases, RAG, MCP, and prompt, context, loop and harness engineering.",
  },
  masthead: {
    label: "Blog",
    title: "Written to be understood, not to sound clever.",
    lead: "Explanations of the ideas behind AI engineering and the ways of working behind what we build. Each post starts from the beginning, assumes you have not read the others, and uses ordinary words wherever ordinary words will do.",
  },
  featuredLabel: "Start here",
  listTitle: "More posts",
  allLabel: "All posts",
};


export const careers = {
  meta: {
    title: "Careers: work on the real world",
    description: "Cosmonus is a small team building for streets, homes and the people in them. No open roles right now, but introduce yourself.",
  },
  title: "Work on the real world.",
  lead: "We are a small team building for streets, homes and the people in them. We are early, so everyone here shapes what Cosmonus becomes.",
  values: [
    { title: "Craft", body: "We sweat the details: in code, in film and in words." },
    { title: "Honesty", body: "We never claim what we have not built." },
    { title: "Outdoors", body: "We test things where they are used: on streets, in homes, with people." },
  ],
  people: {
    title: "People who do not fit one box",
    lead: "Work here moves between design, engineering, AI, research, film and product, usually more than one at once.",
    items: ["A designer who codes.", "An engineer who cares how it feels.", "A researcher who prototypes.", "A filmmaker who loves technology.", "A product thinker obsessed with real problems."],
  },
  hiring: {
    title: "How we hire",
    steps: [
      { title: "Introduce yourself", body: "Tell us what you would build, and show us something you have made." },
      { title: "Talk about the work", body: "What you made, how you made it, and the problems here you would want to take on." },
      { title: "Meet the team", body: "Spend time with the people you would work with, and ask them anything." },
    ],
  },
  closing: { title: "No open roles right now. Say hello anyway.", body: "Interesting people are always worth meeting.", href: "/contact?topic=careers", action: "Introduce yourself" },
};

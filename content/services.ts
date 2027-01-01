// What Cosmonus designs and builds for businesses (owner, 2027-01-01: Services is one of the three divisions).
// Every example is our own product or this site: we have no client work to show, and say so rather than imply it. Nothing
// here states prices, timelines, clients or results. What is still research is called research.

export type Offering = { name: string; body: string; receive: string };
export type ServiceId = "design" | "development" | "intelligence";
export type Service = {
  id: ServiceId;
  name: string;
  href: string;
  /** One line for the home page and the overview. */
  line: string;
  offerings: Offering[];
  /** Something real that shows it. */
  example: { name: string; href: string; body: string };
  meta: { title: string; description: string };
  title: string;
  lead: string;
};

export const services: Service[] = [
  {
    id: "design",
    name: "Design",
    href: "/services/design",
    line: "Products people understand the first time they open them.",
    offerings: [
      { name: "Product design", body: "Working out what the product should do, for whom, and what it should leave out, before anyone draws a screen.", receive: "Product definition, user flows and a clickable prototype" },
      { name: "UI/UX design", body: "Every screen and every state: empty, loading, wrong and finished. Designed with real content, so nothing falls apart on launch day.", receive: "Finished screens and a component library your developers can use" },
      { name: "Digital experience design", body: "Sites and interactive moments where motion, image and words work together to explain something.", receive: "Art direction, interaction design and motion" },
    ],
    example: { name: "StayOnMap", href: "/product/stayonmap", body: "Rent and property type sit on every map pin, so a city of homes can be read at a glance." },
    meta: {
      title: "Design: product, UI/UX and digital experience",
      description: "Product design, UI/UX design and digital experience design from the team that designs StayOnMap and Happenous. Real content, every state, ready to build.",
    },
    title: "Design that survives contact with the real world.",
    lead: "People use software while walking, waiting and arguing about where to eat. We design for that, not for the presentation.",
  },
  {
    id: "development",
    name: "Development",
    href: "/services/development",
    line: "Websites, apps and the systems behind them, built to be lived in.",
    offerings: [
      { name: "Website development", body: "Fast, accessible sites that search engines can read and your team can keep up to date.", receive: "A production website with search, sharing and redirects set up" },
      { name: "Web applications", body: "Products that run in the browser: accounts, maps, messaging, dashboards, and the services underneath them.", receive: "The application, its API and its data model" },
      { name: "Mobile applications", body: "Apps for the phone in someone's hand, including what happens when the signal drops.", receive: "An app prepared for store release" },
      { name: "Custom software development", body: "Software for the way your business actually works, when nothing on the shelf fits.", receive: "A system built around your process, with its documentation" },
    ],
    example: { name: "Happenous", href: "/product/happenous", body: "An Android app live in twenty Indian cities, with check-in codes that change every five minutes." },
    meta: {
      title: "Development: websites, apps and custom software",
      description: "Website development, web and mobile applications, and custom software, from the team that built and runs StayOnMap and Happenous.",
    },
    title: "We build software we would have to live with.",
    lead: "We run our own products, so we know what happens after launch. That is how we build for you too.",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    href: "/services/intelligence",
    line: "AI that does a specific job, and can show how it got there.",
    offerings: [
      { name: "AI integration", body: "Adding language, speech or vision models to a product you already have, with limits, fallbacks and keys kept on the server.", receive: "A working feature inside your product" },
      { name: "Intelligent systems", body: "Scores, rankings and checks that come with their reasons, so people can question them.", receive: "A scoring or decision system with its rules written down" },
      { name: "Workflow automation", body: "Routine work that starts on an event, runs the same way each time and raises its hand when something does not fit.", receive: "Automations with logging and a route to a person" },
      { name: "AI agents", body: "Agents that take one job from start to finish and hand the result to a person to check. We build them narrow on purpose.", receive: "An agent with defined tools, limits and a record of each step" },
      { name: "Data-driven solutions", body: "Turning data you already have into something a person can act on, marked as measured, calculated or estimated.", receive: "Data pipelines and the views people need from them" },
    ],
    example: { name: "Trust Score", href: "/intelligence/trust-score", body: "On StayOnMap, twelve ratings from people who lived in a home become one score out of five. No reviews means no score." },
    meta: {
      title: "Intelligence: AI integration, automation and agents",
      description: "AI integration, intelligent systems, workflow automation, AI agents and data-driven solutions, built so a person can see why and check the result.",
    },
    title: "Intelligence you can check.",
    lead: "Most of the work in AI is deciding where it belongs. We put it where it helps, and plain software everywhere else.",
  },
];

export const getService = (id: ServiceId) => services.find((s) => s.id === id)!;

export const servicesPage = {
  meta: {
    title: "Services: design, development and intelligence",
    description: "Cosmonus designs and develops digital products and intelligent systems for businesses: product and UI/UX design, websites, apps, custom software, AI and automation.",
  },
  title: "We design and build it with you.",
  lead: "Bring a product idea, a process that wastes everyone's time, or a system that needs to think a little. One team takes it from the first conversation to something running.",
  proof: {
    title: "Our proof is what we run ourselves.",
    lead: "We would rather show you our own live products than a wall of logos. Each of these was designed, built and is maintained here.",
    items: [
      { title: "A rental marketplace", body: "StayOnMap: a live map, listings, owner and tenant chat, visit requests and rental agreements, on the web and Android.", href: "/product/stayonmap", image: "/media/stayonmap/step-1.jpg", alt: "A young man on a residential street looking at his phone." },
      { title: "A social app for real life", body: "Happenous: activities, hosting, group chat and check-in, live on Google Play in twenty Indian cities.", href: "/product/happenous", image: "/media/home/product-happenous.jpg", alt: "Friends playing football in a park at sunset." },
      { title: "A voice assistant", body: "The assistant on this site listens, answers aloud from our own published pages, and says so when it does not know.", href: "/#speak", image: "/media/animation/band.jpg", alt: "A dark cinema with a thin ring of light on the screen." },
    ],
  },
  process: {
    title: "How a project runs",
    steps: [
      { title: "Talk", body: "You tell us the problem. We ask who has it, what they do today and what would count as better." },
      { title: "Scope", body: "We write down what will be built, what will not, and a quote. Nothing starts until you agree." },
      { title: "Build", body: "Design and engineering work as one team, and you see working software early rather than slides." },
      { title: "Run", body: "We launch it, watch how people use it, and hand over everything you need to own it." },
    ],
  },
  faq: [
    { q: "Do you have client work you can show?", a: "Not yet. What we can show is our own: StayOnMap and Happenous, both live, and this site. You can use all three today and judge the work directly." },
    { q: "What does a project cost?", a: "It depends on the scope, so we quote after the first conversation. You see the quote before any work starts." },
    { q: "Can you work with our existing product or team?", a: "Yes. Tell us what you have and where it hurts. Some projects are a whole product, others are one feature inside one." },
    { q: "Do we need AI?", a: "Often not. If a plain rule does the job reliably, we will say so and build that instead." },
  ],
  closing: { title: "Tell us what should work better.", body: "A few lines is enough to start.", href: "/contact?topic=project", action: "Start a project" },
};

/** Page-specific sections. */
export const designPage = {
  anatomy: {
    title: "One pin, four decisions",
    lead: "On a rental map, the pin is the interface. This is how we designed the one in StayOnMap.",
    notes: [
      { title: "The rent comes first", body: "It is the first thing people ask, so it is the first thing they see. No tap needed." },
      { title: "Colour means property type", body: "Flats, houses, rooms and shops each keep one colour across the whole app." },
      { title: "Crowds become a number", body: "When homes overlap, they gather into a count that opens as you zoom in." },
      { title: "The card answers the next question", body: "Deposit, size, furnishing and whether the owner is verified, on one small card." },
    ],
  },
  frames: {
    title: "From a sketch to a street",
    items: [
      { src: "/media/web/step-1.jpg", alt: "A paper sketch of a phone screen with a pen resting on it.", title: "Draw it roughly", body: "Paper is fast, and nobody is precious about it." },
      { src: "/media/studio/step-3.jpg", alt: "A designer working on layouts across a wide monitor at dusk.", title: "Fill it with real things", body: "Real listings, real names, real lengths. Tidy sample data hides problems." },
      { src: "/media/about/step-2.jpg", alt: "A phone held up on a street, its map matching the street behind it.", title: "Take it outside", body: "If it cannot be read in sunlight with one hand, it is not finished." },
    ],
  },
  avoid: {
    title: "What we leave out",
    items: [
      { title: "Buttons that hide where they go", body: "Every button names its destination. One that could lead anywhere tells nobody anything." },
      { title: "Motion for its own sake", body: "If something moves, something happened. People who turn motion off lose the movement and nothing else." },
      { title: "Weight without purpose", body: "Each font, image and animation has to earn the time it takes to load." },
    ],
  },
};

export const developmentPage = {
  layers: {
    title: "What is under one tap",
    lead: "Someone taps “Request visit” on StayOnMap. Here is what has to be there for that to work.",
    items: [
      { title: "The map", body: "Homes placed where they really are, clustered as you zoom, filtered by budget, size and furnishing." },
      { title: "The listing", body: "Six kinds of property, each with its own details, photos and house rules." },
      { title: "The checks", body: "Duplicate addresses, reused photos and copied descriptions are looked for on every listing." },
      { title: "The conversation", body: "Owner and tenant talk directly. Visits are requested, accepted, declined or moved." },
      { title: "The agreement", body: "When both agree, the owner offers a rental agreement in the app and the tenant signs it there." },
      { title: "The privacy", body: "An owner can hide the street, and the pin moves to within about 150 metres." },
    ],
  },
  beliefs: {
    title: "How we work",
    items: [
      { title: "Certain where it matters", body: "Some parts of a system must never surprise anyone. Those are plain, tested software." },
      { title: "Small, then bigger", body: "We ship the smallest version someone can really use, and let what they do with it shape the next." },
      { title: "Yours to keep", body: "Code another team can read, with the decisions written down beside it." },
    ],
  },
};

export const intelligencePage = {
  demo: {
    title: "A score that explains itself",
    lead: "Change the ratings and watch the score follow. StayOnMap's StayScore works on the same idea: people who lived there rate the home, and the number shows what it is made of.",
    note: "A simplified illustration with four equal ratings. The real StayScore weighs twelve.",
  },
  where: {
    title: "Where it stands today",
    lead: "We say what is live and what is still being worked out.",
    rows: [
      { title: "Explained scoring", status: "Live", body: "StayScore and a separate risk level, on StayOnMap.", href: "/intelligence/trust-score" },
      { title: "Automatic listing checks", status: "Live", body: "Deterministic checks for duplicates, reused photos and copied text, on StayOnMap.", href: "/product/stayonmap" },
      { title: "A voice assistant", status: "Live", body: "Speech in, speech out, answering from this site's own pages.", href: "/#speak" },
      { title: "Spatial intelligence", status: "Research", body: "What surrounds a place, and how it should change the answer.", href: "/intelligence/spatial" },
      { title: "Workflow agents", status: "Research", body: "One task carried from start to finish, then checked by a person.", href: "/agents/workflow" },
      { title: "Listing by conversation", status: "Experiment", body: "Can a home be listed through a chat, without a form?", href: "/company/research/listing-from-a-message" },
    ],
  },
  rules: {
    title: "Our rules for putting AI to work",
    items: [
      { title: "A person can see why", body: "If a system cannot explain a result in a sentence, it should not be making the decision." },
      { title: "It asks when it does not know", body: "A missing detail is a question to ask, not a gap to fill confidently." },
      { title: "Plain software first", body: "Where a rule does the job, we use a rule. Models are for the parts that need judgement." },
      { title: "It can be switched off", body: "Your product keeps working when the model is slow, wrong or unavailable." },
    ],
  },
};

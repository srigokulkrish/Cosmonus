// What Cosmonus designs and builds for businesses (owner, 2027-01-01: one of the three divisions, called Solutions).
// Every example is our own product or this site: we have no client work to show, and say so rather than imply it. Nothing
// here states prices, timelines, clients or results. What is still research is called research.

/** `when`: the situation it suits. `covers`: what the work includes. */
export type Offering = { name: string; body: string; when: string; covers: string[]; receive: string };
export type SolutionId = "design" | "development" | "intelligence";
export type Solution = {
  id: SolutionId;
  name: string;
  href: string;
  /** One line for the home page and the overview. */
  line: string;
  offerings: Offering[];
  /** Something real that shows it. */
  example: { name: string; href: string; body: string };
  meta: { title: string; description: string };
  faq: { q: string; a: string }[];
  title: string;
  lead: string;
};

export const solutions: Solution[] = [
  {
    id: "design",
    name: "Design",
    href: "/solutions/design",
    line: "Products people understand the first time they open them.",
    offerings: [
      { name: "Product design", body: "Working out what the product should do, for whom, and what it should leave out, before anyone draws a screen.", when: "You have an idea, or a product that has grown in every direction.", covers: ["Who it is for, and what they do today","The one thing it has to do well","What to leave out of the first version"], receive: "Product definition, user flows and a clickable prototype" },
      { name: "UI/UX design", body: "Every screen and every state: empty, loading, wrong and finished. Designed with real content, so nothing falls apart on launch day.", when: "People can use your product, but not without help.", covers: ["Flows and screens for phone and desktop","Empty, loading and error states","Contrast, text size and keyboard use"], receive: "Finished screens and a component library your developers can use" },
      { name: "Digital experience design", body: "Sites and interactive moments where motion, image and words work together to explain something.", when: "Something is easier to show than to explain.", covers: ["Interactive pages and product stories","Motion, with a still version for people who turn it off","Art direction for pictures and film"], receive: "Art direction, interaction design and motion" },
    ],
    example: { name: "StayOnMap", href: "/product/stayonmap", body: "Rent and property type sit on every map pin, so a city of homes can be read at a glance." },
    meta: {
      title: "UI/UX and product design company in Chennai",
      description: "Product design, UI/UX design and digital experience design from a team in Chennai, for companies anywhere. By the makers of StayOnMap and Happenous.",
    },
    faq: [
      { q: "What does product design include?", a: "Working out what the product should do and for whom, then the user flows and a clickable prototype. UI/UX design takes it further, into finished screens for phone and desktop, with the empty, loading and error states, and a component library." },
      { q: "Do you build what you design?", a: "We can. Design and engineering work as one team here. If you have your own developers, they can work from the finished screens and the component library." },
      { q: "Can you improve a product that already exists?", a: "Yes. Often people can use a product, but not without help. We look at where they get stuck, and redesign those flows before anything else." },
      { q: "Do we have to be in Chennai to work with you?", a: "No. We design from Chennai for companies anywhere. You see real screens and clickable prototypes as the work goes on, wherever you are." },
      { q: "Do you design for accessibility?", a: "Yes. Contrast, text size and keyboard use are part of the work, and anything that moves has a still version for people who turn motion off." },
    ],
    title: "Design that survives contact with the real world.",
    lead: "People use software while walking, waiting and arguing about where to eat. We design for that, not for the presentation.",
  },
  {
    id: "development",
    name: "Development",
    href: "/solutions/development",
    line: "Websites, apps and the systems behind them, built to be lived in.",
    offerings: [
      { name: "Website development", body: "Fast, accessible sites that search engines can read and your team can keep up to date.", when: "Your site is slow, hard to change or hard to find.", covers: ["Pages your team can edit","Search, sharing previews and old links that still work","Speed on a mid-range phone"], receive: "A production website with search, sharing and redirects set up" },
      { name: "Web applications", body: "Products that run in the browser: accounts, maps, messaging, dashboards, and the services underneath them.", when: "Your product has to work on any computer, with nothing to install.", covers: ["Accounts, roles and permissions","Maps, messaging and live data","The API and database underneath"], receive: "The application, its API and its data model" },
      { name: "Mobile applications", body: "Apps for the phone in someone's hand, including what happens when the signal drops.", when: "What you offer happens away from a desk.", covers: ["Screens built for one hand","Location, camera and notifications, asked for only when needed","Store listing and release"], receive: "An app prepared for store release" },
      { name: "Custom software development", body: "Software for the way your business actually works, when nothing on the shelf fits.", when: "A spreadsheet has become the system.", covers: ["Mapping the way the work is done now","Connecting the tools you already use","Moving existing data across"], receive: "A system built around your process, with its documentation" },
    ],
    example: { name: "Happenous", href: "/product/happenous", body: "An Android app live in twenty Indian cities, with check-in codes that change every five minutes." },
    meta: {
      title: "Software, web and app development in Chennai",
      description: "Website development, web and mobile apps and custom software from a team in Chennai, for companies anywhere. We built and run StayOnMap and Happenous.",
    },
    faq: [
      { q: "What kinds of software do you develop?", a: "Four kinds: websites, web applications, mobile applications, and custom software built around the way a business works. Many projects join two of them, such as an app and the system behind it." },
      { q: "Have you built a mobile app that people use?", a: "Yes, our own. Happenous is live on Google Play for Android in twenty Indian cities, and StayOnMap runs on the web and Android. We have no client apps to show yet." },
      { q: "Do you only develop for companies in Chennai?", a: "No. We are based in Chennai and develop for companies anywhere, in India and abroad." },
      { q: "When does custom software make sense?", a: "When nothing on the shelf fits the way you work, and a spreadsheet has become the system. If an existing tool would do the job, that is the cheaper answer and we will say so." },
      { q: "What happens to our search results if you rebuild our website?", a: "Nobody can promise a ranking. What we do is keep old links working with redirects, make every page readable by search engines, and set up titles, sharing previews and speed." },
    ],
    title: "We build software we would have to live with.",
    lead: "We run our own products, so we know what happens after launch. That is how we build for you too.",
  },
  {
    id: "intelligence",
    name: "Intelligence",
    href: "/solutions/intelligence",
    line: "AI that does a specific job, and can show how it got there.",
    offerings: [
      { name: "AI integration", body: "Adding language, speech or vision models to a product you already have, with limits, fallbacks and keys kept on the server.", when: "You have a product, and one task in it needs language, speech or vision.", covers: ["Choosing a model for the job and its cost","Limits, and what happens when it fails","Keys and personal data kept on the server"], receive: "A working feature inside your product" },
      { name: "Intelligent systems", body: "Scores, rankings and checks that come with their reasons, so people can question them.", when: "People have to choose between many things, and need to know why one comes first.", covers: ["Which signals count, and how much","The reason shown beside each result","What happens when there is too little data"], receive: "A scoring or decision system with its rules written down" },
      { name: "Workflow automation", body: "Routine work that starts on an event, runs the same way each time and raises its hand when something does not fit.", when: "The same steps are done by hand every day.", covers: ["What starts it, and what must be true","A record of every run","A person to hand over to"], receive: "Automations with logging and a route to a person" },
      { name: "AI agents", body: "Agents that take one job from start to finish and hand the result to a person to check. We build them narrow on purpose.", when: "A task takes judgement, but follows a pattern someone can describe.", covers: ["One task, with a clear finish","The tools it may use, and those it may not","A check by a person before anything final"], receive: "An agent with defined tools, limits and a record of each step" },
      { name: "Data-driven solutions", body: "Turning data you already have into something a person can act on, marked as measured, calculated or estimated.", when: "You collect data, and still decide by guessing.", covers: ["Where each figure comes from","Cleaning and joining sources","Views made for one decision each"], receive: "Data pipelines and the views people need from them" },
    ],
    example: { name: "both our products", href: "/solutions/intelligence#products", body: "StayOnMap turns twelve ratings of a home into one score. Happenous orders what is on near you by rules anyone can follow." },
    meta: {
      title: "AI development company in Chennai, India",
      description: "AI agents, AI integration and workflow automation from a team in Chennai, for companies anywhere. Built with limits, records and a person who checks.",
    },
    faq: [
      { q: "Does Cosmonus develop AI agents?", a: "Yes, for businesses. We build narrow agents: one task, a clear finish, a set list of tools, and a person who checks the result. Our own work on agents is still research, and neither of our products runs on one today." },
      { q: "What is the difference between workflow automation and an AI agent?", a: "Automation follows steps that can be written down, and runs them the same way each time. An agent is for a task that takes judgement but follows a pattern someone can describe. Automation is cheaper and more predictable, so we look there first." },
      { q: "Can you add AI to a product we already have?", a: "Yes. We choose one task that needs language, speech or vision, pick a model for it, and add limits and a fallback, so the product keeps working when the model does not." },
      { q: "Where is your AI team based?", a: "In Chennai, India, with the rest of Cosmonus. We work with companies anywhere." },
      { q: "Do your own products use AI?", a: "StayOnMap and Happenous make their scores and rankings with written rules, not an AI model, because rules did the job. The voice assistant on this site does use a language model." },
    ],
    title: "Intelligence you can check.",
    lead: "Most of the work in AI is deciding where it belongs. We put it where it helps, and plain software everywhere else.",
  },
];

export const getSolution = (id: SolutionId) => solutions.find((s) => s.id === id)!;

export const solutionsPage = {
  meta: {
    title: "Solutions: design, software and AI for business",
    description: "Cosmonus designs and builds digital products for businesses: product and UI/UX design, websites, apps, custom software, AI and automation. One team throughout.",
  },
  title: "We design and build it with you.",
  lead: "Bring a product idea, a process that wastes everyone's time, or a system that needs to think a little. One team takes it from the first conversation to something running.",
  proof: {
    title: "Our proof is what we run ourselves.",
    lead: "We would rather show you our own live products than a wall of logos. Each of these was designed, built and is maintained here.",
    items: [
      { title: "A rental marketplace", body: "StayOnMap: a live map, listings, owner and tenant chat, visit requests and rental agreements, on the web and Android.", href: "/product/stayonmap", art: "map" as const },
      { title: "A social app for real life", body: "Happenous: activities, hosting, group chat and check-in, live on Google Play in twenty Indian cities.", href: "/product/happenous", art: "phone" as const },
      { title: "A voice assistant", body: "The assistant on this site listens, answers aloud from our own published pages, and says so when it does not know.", href: "/#speak", art: "orb" as const },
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
    { q: "Where are you, and where do you work?", a: "We are based in Chennai, India, and we work with companies anywhere. Everything can start from a message on the contact page." },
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
  activity: {
    title: "One card, one yes or no",
    lead: "On Happenous, a card has a few seconds to answer one question: shall I go?",
    notes: [
      { title: "What it is, before you read", body: "Each kind of activity has its own colour and symbol, so a run never looks like a book swap." },
      { title: "When, at the top", body: "If the time does not work, nothing else matters. So it comes first." },
      { title: "Where, without giving it away", body: "The card names the area. The exact meeting point is only for people the Host accepts." },
      { title: "Who is going", body: "A few faces and the spots left say more than a description would." },
    ],
  },
  frames: {
    title: "From a sketch to a street",
    items: [
      { stage: "sketch" as const, title: "Draw it roughly", body: "Paper is fast, and nobody is precious about it." },
      { stage: "real" as const, title: "Fill it with real things", body: "Real listings, real names, real lengths. Tidy sample data hides problems." },
      { stage: "outside" as const, title: "Take it outside", body: "If it cannot be read in sunlight with one hand, it is not finished." },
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
  checkin: {
    title: "What is under one code",
    flow: ["Host's phone", "A code, new every five minutes", "Your phone", "Checked in", "Reviews open"],
    lead: "Someone types six characters at a meeting point on Happenous. Here is what that has to settle.",
    items: [
      { title: "The code", body: "It changes every five minutes, so a screenshot from earlier does not count." },
      { title: "The Crew", body: "Only people the Host accepted can use it." },
      { title: "The place", body: "Everyone else sees an area about 3 km across, never the exact point." },
      { title: "What it opens", body: "Reviews and Moments, only for the people who were there." },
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
  products: {
    title: "At work in both our products",
    lead: "Both run on rules we can explain, not an AI model, because rules did the job.",
    items: [
      { id: "stayonmap" as const, title: "StayOnMap: is this home any good?", body: "People who lived there rate twelve things, and the ratings become one StayScore. Listings are checked for copied photos and repeated addresses, and facts about the area say whether they were measured, calculated or estimated.", href: "/product/stayonmap", action: "See StayOnMap" },
      { id: "happenous" as const, title: "Happenous: what should I go to?", body: "For You puts activities in order by your interests, what you have been to, whether a Buddy is hosting, how near it is and how soon. Popularity is not counted. Recognition comes from real check-ins, never from followers.", href: "/product/happenous#for-you", action: "See how For You works" },
    ],
  },
  choose: {
    title: "A rule, a model or a person?",
    lead: "The first thing we decide on any project, because it decides the cost and the risk.",
    steps: [
      { title: "Use a rule", body: "When the answer can be written down. It is cheap, quick and the same every time." },
      { title: "Use a model", body: "When the input is messy: speech, photographs, free text. It needs limits, and a plan for when it is wrong." },
      { title: "Ask a person", body: "When a mistake would hurt someone, or cannot be undone. Software can prepare the decision, not make it." },
    ],
    askLabel: "Choose a request to see who should answer it",
    ask: [
      { text: "How far is the nearest metro?", to: 0, why: "Here: two points on a map and a distance. StayOnMap measures it." },
      { text: "Turn this message into a listing", to: 1, why: "Here: people write the same home a hundred ways. The owner still confirms it." },
      { text: "Should this account be closed?", to: 2, why: "Here: software gathers the reports. Someone reads them and decides." },
    ],
  },
  where: {
    title: "Where it stands today",
    lead: "We say what is live and what is still being worked out.",
    rows: [
      { title: "Explained scoring", status: "Live", body: "StayScore and a separate risk level, on StayOnMap.", href: "/intelligence/trust-score" },
      { title: "Automatic listing checks", status: "Live", body: "Deterministic checks for duplicates, reused photos and copied text, on StayOnMap.", href: "/product/stayonmap" },
      { title: "Explained order", status: "Live", body: "The For You list in Happenous, ordered by written rules.", href: "/product/happenous#for-you" },
      { title: "A voice assistant", status: "Live", body: "Speech in, speech out, answering from this site's own pages.", href: "/#speak" },
      { title: "Spatial intelligence", status: "Research", body: "What surrounds a place, and how it should change the answer.", href: "/intelligence/spatial" },
      { title: "Workflow agents", status: "Research", body: "One task carried from start to finish, then checked by a person.", href: "/agents/workflow" },
      { title: "Listing by conversation", status: "Experiment", body: "Can a home be listed through a chat, without a form?", href: "/company/research/listing-from-a-message" },
    ],
  },
  reading: {
    title: "The ideas behind it, in plain words",
    lead: "From our blog. Each starts from the beginning.",
    items: [
      { href: "/company/blog/rag", title: "RAG", body: "How a model looks things up in your documents before it answers." },
      { href: "/company/blog/mcp", title: "MCP", body: "One agreed way to connect a model to the tools and data it needs." },
      { href: "/company/blog/context-engineering", title: "Context engineering", body: "Deciding what a model should see when it answers, and what it should not." },
      { href: "/company/blog/harness-engineering", title: "Harness engineering", body: "The tools, permissions and failure paths around a model." },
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

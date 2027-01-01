// The six research areas: what our products rest on, and what we are still working out. Each says how far it has got.
// The pages are /intelligence/[slug] and /agents/[slug], rendered by components/research/AreaPage.tsx. What we offer
// businesses lives in content/solutions.ts; these pages are the thinking behind it.

import { getNote } from "@/content/research";

type Item = { title: string; body: string; image?: string; alt?: string };
type Related = { name: string; href: string; desc: string };

export type Area = {
  slug: string;
  section: "intelligence" | "agents";
  title: string;
  /** Search title, when the page name alone says too little. */
  metaTitle?: string;
  metaDescription: string;
  status: "Live in StayOnMap" | "Research" | "Experiments";
  image: string;
  lead: string;
  intro: { title: string; body: string };
  cards: Item[];
  process: { title: string; steps: Item[] };
  related: Related[];
  principles: { title: string; cards: Item[] };
};

function noteLink(slug: string, desc: string): Related {
  const n = getNote(slug);
  if (!n) throw new Error(`Unknown research note: ${slug}`);
  return { name: n.title, href: `/company/research/${n.slug}`, desc };
}

export const areas: Area[] = [
  // ——— Intelligence ———
  {
    slug: "spatial",
    status: "Research",
    metaTitle: "Spatial intelligence: where things are and why",
    image: "/media/spatial/banner.jpg",
    metaDescription:
      "Spatial intelligence is our work on giving software a sense of place: where something is, what surrounds it, and why the same question changes with the street.",
    section: "intelligence",
    title: "Spatial Intelligence",
    lead: "Knowing where things are, and why it matters.",
    intro: {
      title: "Location changes the answer.",
      body: "The same question means something different on a different street. Spatial intelligence is our work on giving software a sense of place: where something is, what surrounds it, and how that should change what a system says or does.",
    },
        cards: [
      { image: "/media/spatial/card-place.jpg", alt: "A brass survey marker set into concrete.", title: "Place", body: "Putting every listing, venue and event where it actually is, not where a form says it is." },
      { image: "/media/spatial/card-surroundings.jpg", alt: "One apartment block from above, with a park, shops and a bus stop around it.", title: "Surroundings", body: "What is nearby — transit, shops, noise, people — and what that means for the question being asked." },
      { image: "/media/spatial/card-movement.jpg", alt: "People crossing a street, seen from directly above.", title: "Movement", body: "How people really get from one place to another, and how long it takes them." },
    ],
    process: {
      title: "How it works",
      steps: [
        { title: "Place it", image: "/media/spatial/step-1.jpg", alt: "A GPS receiver on a tripod in an empty plaza.", body: "Every listing, venue or event is put where it really is, and the written address is kept alongside the pin." },
        { title: "Read the surroundings", image: "/media/spatial/step-2.jpg", alt: "A hand placing a tree on a white scale model of a neighbourhood.", body: "What is nearby is gathered for the question at hand: a walk to the station, a street that is loud at night, a shop at the corner." },
        { title: "Let place shape the answer", image: "/media/spatial/step-3.jpg", alt: "One person walking down a tree-lined lane, seen from above.", body: "Location and surroundings travel on to scores and agents, so their answers change when the street does." },
      ],
    },
    related: [
      { name: "StayOnMap", href: "/product/stayonmap", desc: "Map-first search, where every home sits where it really is." },
      { name: "Happenous", href: "/product/happenous", desc: "Activities with a place attached, found through what people are doing nearby." },
      { name: "Trust Score", href: "/intelligence/trust-score", desc: "When location claims disagree, we are working on letting the gap inform the score." },
      noteLink("where-a-listing-really-is", "What we do when an address and a pin tell different stories."),
    ],
    principles: {
      title: "Principles",
      cards: [
        { title: "A pin is a claim", body: "A written address and a point on a map are two claims about a place. When they disagree, the gap is information." },
        { title: "People rent a walk, not a coordinate", body: "What surrounds a home matters as much as where it is." },
        { title: "Place comes first", body: "If the place is wrong, everything built on top of it inherits the error." },
      ],
    },
  },
  {
    slug: "trust-score",
    status: "Live in StayOnMap",
    metaTitle: "Trust Score: how far a claim can be relied on",
    image: "/media/trust-score/banner.jpg",
    metaDescription:
      "Trust Score is our approach to making reliability legible — a readable signal for how far a listing, a place or a claim can be relied on, with its reasons.",
    section: "intelligence",
    title: "Trust Score",
    lead: "A readable signal for how far something can be relied on.",
    intro: {
      title: "Trust should be visible before you commit.",
      body: "Listings, places and claims are not equally reliable, and people usually find that out too late. Trust Score is our approach to making reliability legible: one signal, with the reasons behind it on show. It first appears in StayOnMap as TrustScore.",
    },
        cards: [
      { image: "/media/trust-score/card-signals.jpg", alt: "An ID card, key, phone, document, receipt and photo in a row.", title: "Signals", body: "Identity, verification, history, behaviour, community and context — each counted only when it is actually available." },
      { image: "/media/trust-score/card-explanation.jpg", alt: "A magnifying glass over a printed page.", title: "Explanation", body: "A score is only useful if you can see why, so the reasons travel with the number." },
      { image: "/media/trust-score/card-over-time.jpg", alt: "Three photographs of one building entrance in different seasons.", title: "Change over time", body: "Scores should move when the world does. When a signal is added, confirmed or goes stale, the score is recalculated and the change is explained." },
    ],
    process: {
      title: "How it works",
      steps: [
        { title: "Gather what is available", image: "/media/trust-score/step-1.jpg", alt: "A person comparing a phone with a building's name board.", body: "Signals are collected only where they actually exist for this listing, place or claim. A missing signal is left out, not guessed." },
        { title: "Weigh and explain", image: "/media/trust-score/step-2.jpg", alt: "A brass balance scale with small weights.", body: "The signals that moved the score most are written out in plain language beside the number." },
        { title: "Recalculate when things change", image: "/media/trust-score/step-3.jpg", alt: "Two photos of one doorway, in sun and in rain.", body: "A new, confirmed or stale signal leads to a fresh score, and the change is explained rather than silently applied." },
      ],
    },
    related: [
      { name: "Happenous", href: "/product/happenous", desc: "No score for people. Reviews open only between those who checked in to the same activity." },
      { name: "StayOnMap", href: "/product/stayonmap", desc: "Twelve review ratings weighted into one StayScore per home, and a separate risk score that suspends a listing once serious reports cross the line." },
      { name: "Spatial Intelligence", href: "/intelligence/spatial", desc: "Where a home really is, compared with where it says it is." },
      noteLink("a-score-with-its-reasons", "The principle TrustScore is designed around, and what it costs."),
    ],
    principles: {
      title: "Principles",
      cards: [
        { title: "Reasons over precision", body: "A signal that cannot be explained in a sentence is hard to justify, even if it would sharpen the number." },
        { title: "Stable enough to explain", body: "A score that jumps around for reasons nobody can name erodes the trust it is meant to describe." },
        { title: "A start, not a verdict", body: "The score informs a decision the person still makes for themselves." },
      ],
    },
  },
  // ——— Agents ———
  {
    slug: "workflow",
    status: "Research",
    metaTitle: "Workflow agents that finish one task end to end",
    image: "/media/workflow/banner.jpg",
    metaDescription:
      "A workflow agent takes responsibility for a whole job rather than a single reply: it gathers context, plans the steps, uses its tools and hands back a result.",
    section: "agents",
    title: "Workflow Agents",
    lead: "Agents that carry one task from start to finish.",
    intro: {
      title: "One task, owned end to end.",
      body: "A workflow agent takes responsibility for a whole job, not a single reply. It gathers context, plans the steps, uses the tools it needs and hands back a result someone can check.",
    },
        cards: [
      { image: "/media/workflow/card-plan.jpg", alt: "Five points joined by one pencil line.", title: "Plan", body: "Breaks a job into steps and decides what it needs to know first." },
      { image: "/media/workflow/card-act.jpg", alt: "A hand pressing a key, a lit phone beside it.", title: "Act", body: "Calls tools, reads the results and adjusts the plan as it goes." },
      { image: "/media/workflow/card-hand-back.jpg", alt: "A closed folder handed across a table.", title: "Hand back", body: "Returns finished work with a record of what it did and why." },
    ],
    process: {
      title: "How we work",
      steps: [
        { title: "Define the finished job", image: "/media/workflow/step-1.jpg", alt: "A finish-line tape across an empty track.", body: "Before an agent starts, we decide what done looks like and who confirms it." },
        { title: "Give it context and tools", image: "/media/workflow/step-2.jpg", alt: "A case holding just two tools.", body: "The agent gets the facts the job depends on, and only the tools it needs to finish it." },
        { title: "Ask rather than guess", image: "/media/workflow/step-3.jpg", alt: "One person turning to ask another a question.", body: "Where a detail is absent rather than implied, the agent asks one clear question instead of filling the gap confidently." },
      ],
    },
    related: [
      noteLink("listing-from-a-message", "A workflow agent that turns a loosely written message into a draft listing the owner confirms."),
      { name: "Experiments", href: "/agents/experiments", desc: "The prototypes and open questions this work comes from." },
      { name: "StayOnMap", href: "/product/stayonmap", desc: "Owners list directly today, and automatic checks already catch duplicate addresses, reused photos and shared phone numbers. The experiment explores what an agent could add." },
    ],
    principles: {
      title: "What a person checks",
      cards: [
        { title: "The draft, before it goes out", body: "Agents prepare; they do not publish. Work other people will see is confirmed by a person first." },
        { title: "What was inferred", body: "Details the agent worked out are marked apart from what it was told, so they get a second look." },
        { title: "The record", body: "Each step and tool call is written down, so a surprising result can be traced back to where it came from." },
      ],
    },
  },
  {
    slug: "automation",
    status: "Research",
    metaTitle: "Automation: routine work, the same way each time",
    image: "/media/automation/banner.jpg",
    metaDescription:
      "Not everything needs an agent. Where a task is well understood we automate it plainly and reliably, and keep agents for the parts that need judgement.",
    section: "agents",
    title: "Automation",
    lead: "Routine work, handled the same way every time.",
    intro: {
      title: "Not everything needs an agent.",
      body: "Much useful work is routine. Where a task is well understood, we automate it plainly and reliably, and keep agents for the parts that need judgement.",
    },
        cards: [
      { image: "/media/automation/card-triggers.jpg", alt: "A parcel crossing a red sensor beam on a conveyor.", title: "Triggers", body: "Work starts when something happens, not when someone remembers." },
      { image: "/media/automation/card-reliability.jpg", alt: "A row of identical robot arms in the same pose.", title: "Reliability", body: "The same input gives the same result, and failures are surfaced instead of hidden." },
      { image: "/media/automation/card-escalation.jpg", alt: "One dented box set aside from a line of identical boxes.", title: "Escalation", body: "When a case does not fit the rule, it goes to an agent or to a person." },
    ],
    process: {
      title: "How we work",
      steps: [
        { title: "Write the rule down", image: "/media/automation/step-1.jpg", alt: "A robot controller on a steel bench.", body: "If a task can be described completely, it is described completely before anything is built." },
        { title: "Start on an event", image: "/media/automation/step-2.jpg", alt: "A green light switching on above an empty conveyor.", body: "Each automation runs because something happened, not because someone remembered to run it." },
        { title: "Route what does not fit", image: "/media/automation/step-3.jpg", alt: "A sorting conveyor diverting one parcel onto a side lane.", body: "Cases outside the rule go to an agent or a person, with the reason they did not fit attached." },
      ],
    },
    related: [
      { name: "Workflow Agents", href: "/agents/workflow", desc: "Where a task needs judgement, an agent takes over from the rule." },
      { name: "Conventional & Multi-tool Systems", href: "/agents/systems", desc: "Automation is often the deterministic part of a larger system." },
      { name: "Trust Score", href: "/intelligence/trust-score", desc: "Recalculating a score when a signal changes is triggered work that should happen the same way every time." },
    ],
    principles: {
      title: "What a person checks",
      cards: [
        { title: "The failures", body: "Failures are surfaced rather than hidden, and someone is responsible for looking at them." },
        { title: "The exceptions", body: "Every case the rule escalated, and whether it should have been." },
        { title: "The rule itself", body: "A rule that was right once is reviewed when the work around it changes." },
      ],
    },
  },
  {
    slug: "experiments",
    status: "Experiments",
    metaTitle: "Agent experiments and prototypes",
    image: "/media/experiments/banner.jpg",
    metaDescription:
      "Prototypes and the open questions behind them, published honestly. Some become products or research and many do not; each is labelled with how far it has got.",
    section: "agents",
    title: "Experiments",
    lead: "Prototypes and open questions.",
    intro: {
      title: "Things we are trying, shown honestly.",
      body: "Experiments is where we publish prototypes and the questions behind them. Some become products or research; many do not. Each is labelled with what it is, what we learned and what is still unknown.",
    },
        cards: [
      { title: "Listing by conversation", image: "/media/experiments/card-conversation.jpg", alt: "A phone showing a chat, on a sofa in a bright room.", body: "Can a home be listed through a chat, without a single form?" },
      { title: "Saying how sure it is", image: "/media/experiments/card-how-sure.jpg", alt: "A dial with its needle at three quarters.", body: "Can a system show its confidence in words a person reads at a glance?" },
      { title: "Knowing the neighbourhood", image: "/media/experiments/card-neighbourhood.jpg", alt: "A person at a street corner looking around.", body: "What should an agent know about a place before it suggests what to do there?" },
    ],
    process: {
      title: "How we run them",
      steps: [
        { title: "Start with a question", image: "/media/experiments/step-1.jpg", alt: "A sticky note with a question mark on a white wall.", body: "Each experiment begins as a plain question, like the three above, not as a feature waiting to ship." },
        { title: "Build the smallest thing", image: "/media/experiments/step-2.jpg", alt: "A cardboard phone prototype held between two fingers.", body: "A prototype just large enough to show whether the question has a useful answer." },
        { title: "Write up what happened", image: "/media/experiments/step-3.jpg", alt: "An open notebook of handwritten notes.", body: "What it is, what we learned and what is still unknown — including when the answer turned out to be no." },
      ],
    },
    related: [
      noteLink("listing-from-a-message", "Listing by conversation, written up as it runs."),
      { name: "Trust Score", href: "/intelligence/trust-score", desc: "Saying how sure a system is sits close to showing the reasons behind a score." },
      { name: "Spatial Intelligence", href: "/intelligence/spatial", desc: "Knowing the neighbourhood is a question about what an agent should be told about a place." },
      { name: "Research", href: "/company/research", desc: "Every note and experiment, labelled with how far the work has got." },
    ],
    principles: {
      title: "What a person checks",
      cards: [
        { title: "What the prototype showed", body: "A demo that worked once is not a result. Someone checks what it did across the cases that matter." },
        { title: "The label", body: "Each experiment says whether it is in progress, conceptual or published, and the label is kept honest." },
        { title: "Whether to stop", body: "Many experiments do not become products or research. Deciding to stop is part of the work." },
      ],
    },
  },
  {
    slug: "systems",
    status: "Research",
    image: "/media/systems/banner.jpg",
    metaDescription:
      "Agents are one part of a system. Around them sit databases, queues and services that do exactly what they are told. We design the whole, not just the agent.",
    section: "agents",
    title: "Conventional & Multi-tool Systems",
    lead: "Classic software and agents that use many tools, working together.",
    intro: {
      title: "The right tool, including the boring one.",
      body: "Agents are one part of a system. Around them sit databases, queues and services that do exactly what they are told. We design the whole: conventional software where certainty matters, and agents that can reach many tools where flexibility does.",
    },
        cards: [
      { image: "/media/systems/card-services.jpg", alt: "A signal operator at a row of levers in a railway signal box.", title: "Conventional systems", body: "Deterministic software for the parts that must never surprise anyone." },
      { image: "/media/systems/card-agent-tools.jpg", alt: "A phone surrounded by a map, printer, keyboard and hard drive.", title: "Multi-tool agents", body: "Agents that choose among maps, messaging, databases and other tools to finish a job." },
      { image: "/media/systems/card-boundary.jpg", alt: "A painted line separating a machine area from a hand workbench.", title: "The boundary", body: "Deciding which parts must be deterministic and which can be left to judgement." },
    ],
    process: {
      title: "How we work",
      steps: [
        { title: "Map the parts", image: "/media/systems/step-1.jpg", alt: "A person looking at a wall of cards pinned in rows.", body: "List every step of the job and ask of each one: must this always behave the same way?" },
        { title: "Draw the boundary", image: "/media/systems/step-2.jpg", alt: "A hand drawing a dashed line between two groups of cards.", body: "Deterministic software takes the steps where certainty matters; agents take the ones that need judgement." },
        { title: "Connect them plainly", image: "/media/systems/step-3.jpg", alt: "A hand connecting a cable into a neat patch panel.", body: "Agents reach maps, messaging and databases through defined tools, and each call leaves a record." },
      ],
    },
    related: [
      { name: "StayOnMap", href: "/product/stayonmap", desc: "A map, listings, neighbourhood facts, trust and risk scoring, fraud checks, chat, visits and agreements in one product — the kind of whole a system has to be designed as." },
      { name: "Automation", href: "/agents/automation", desc: "The plain, reliable part of many systems." },
      { name: "Workflow Agents", href: "/agents/workflow", desc: "The part that carries a single job across many tools." },
    ],
    principles: {
      title: "What a person checks",
      cards: [
        { title: "Where the boundary sits", body: "Moving a step from software to an agent, or back, is a decision a person makes and can explain." },
        { title: "What each tool may do", body: "An agent's reach is set by people in advance, not discovered by the agent along the way." },
        { title: "The order of events", body: "When something goes wrong, the record shows what was called, by what, and in what order." },
      ],
    },
  },
];

export const areaPath = (a: Pick<Area, "section" | "slug">) => `/${a.section}/${a.slug}`;

export function getArea(section: Area["section"], slug: string): Area | undefined {
  return areas.find((a) => a.section === section && a.slug === slug);
}

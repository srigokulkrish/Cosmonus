# Content

All copy is typed data in `content/`:
`home.ts` · `solutions.ts` · `studio.ts` · `areas.ts` (6 research areas) · `products.ts` · `company.ts` (About, Research, Blog, Careers) · `research.ts` (notes) ·
`blog.ts` (posts) · `sections.ts` (5 landing pages). Nav/footer text and site constants: `lib/site.ts`. Home copy is inline in
`app/page.tsx` and `components/home/StudioTabs.tsx`.

## Rules
- Board copy is verbatim from `raw/handoff/design/`.
- On 2026-09-19 the owner allowed writing our own copy for undesigned pages and placeholders. Written copy must
  never invent people, emails, URLs, numbers/statistics, customers, partners or dated events, and must not claim
  capabilities beyond what the site describes. Speculative research is labelled **Conceptual**.
- Remaining `[BRACKETED]` text is a fact only the owner can supply — keep it visible (see open-questions.md).
- Buttons say where they go ("View open roles", "Visit StayOnMap"); never "Get started"/"Book demo".
- Media stays as `MediaPanel` placeholders with `[ LABEL ]` until real footage exists. No stock imagery.

## Three divisions (owner, 2027-01-01) — supersedes the two sections below where they disagree
- **Products** we build and own, **Solutions** we offer businesses (never call them services) (design, development, intelligence), **Studio** for brands.
- We have no client work to show. Say so, and use StayOnMap, Happenous and this site as the proof. No clients, prices or timelines.
- Solutions may offer AI agents and automation; our own work in those areas is still labelled research.
- What each solution covers, suits and delivers was written for the build and is waiting for the owner's check.

## Intelligence is in both products (owner, 2027-01-01)
- StayOnMap: StayScore, listing checks, sourced facts about the area.
- Happenous, from its repository (`discover.ts`, `recognition.ts`, `social.ts`): For You is a fixed, explainable score (interests, past check-ins,
  a Buddy hosting, distance, how soon, a little for new ones). No AI model, no popularity. Do not publish the weights or say which counts most.
- Never describe Happenous's internal abuse checks on this site: they are not announced to its users.

## Studio takes on brand work (owner, 2026-12-31) — supersedes the section below for /studio
- The studio now offers three services to brands: **product photography**, **AI animated video** and **content
  creation**. Copy is in `content/studio.ts`; the page is `app/studio/page.tsx` + `components/studio/Services.tsx`.
- Its band goes to `/contact?topic=studio` ("Contact the studio"); `studio` is a contact topic.
- Still not stated, because the owner has not given them: prices, packages, clients, turnaround times, usage-rights
  terms. FAQ answers describe process only (quote after brief; real product photographed; AI parts disclosed) — the
  owner should confirm them. Studio is still out of the header/footer (`inNav: false`).
- The practice pages (/studio/web, animation, image-generation, video) still describe work for our own products.

## Cosmonus is a product company, not a studio for hire (owner, 2026-11-19)
- Never sell services: no client-brief CTAs, no "tell us about your product/interface/workflow", no pricing or packages.
  Bands on Studio, Intelligence and Agents pages point to the products or to research; the only outward contact
  routes are partnership, press, product help and careers (`components/contact/topics.ts`).
- Studio is how we make our own products. It is out of the header and footer (`inNav: false` in `lib/site.ts`),
  linked from the Company menu; its routes and pages stay.
- Every product and capability says how far it has got. Vocabulary: **Live** (with platforms), **Live in StayOnMap**,
  **Research**, **Experiments**. Set by `status` on capability entries (shown in the intro label) and on the home
  product and Intelligence cards. Do not promote anything without the owner saying so.

## Product status (owner, 2026-09-21)
- **StayOnMap is live and its facts still hold** — confirmed by the owner. Written in the present tense.
- **Happenous is live (owner, 2026-11-19).** On Google Play for Android in twenty Indian cities, iPhone coming soon,
  as happenous.com states. Written in the present tense: the hero, intro, FAQ and closing section say it is live and
  link to the Play listing; menu blurb, home card and Product index say "live on Android". It was pre-launch from
  2026-09-21 until this date (log.md has the history). The "What you can do" section removed then stays removed.
- **Every Happenous button goes straight to the Play listing (owner goal "get users first", 2026-11-20).** The home
  card's button says "Get it on Google Play" (it said "See happenous.com"). Build every Play link with
  `happenousOnPlay("<placement>")` from `lib/site.ts`, never a bare URL, so Play Console can tell which placement
  sent the install. Placements in use: `home-card`, `product-hero`, `product-close`.

## Product sources (2026-09-28) — supersedes the two sections below where they disagree
The owner pointed us at the product repositories: `~/Desktop/StayOnMap` and `~/Desktop/happenous`. Product copy is now
written from them. The story the owner set: **Cosmonus is the parent company; StayOnMap helps people find their home,
Happenous helps people stay connected with the activities they like.** Product index, home cards, menu blurbs and About
"The three parts" all carry that line.

StayOnMap — what the repo showed, and what changed on this site because of it:
- Live across **7 states, 47 cities** (`backend/src/config/cities.js`); towns off the list get a waitlist.
- The "twelve live trust sub-scores" are **twelve review ratings** weighted into a 0–5 **StayScore**
  (`docs/scoring.md`); no reviews → no score. Copy now says so.
- Risk score auto-suspends only when serious reports come from ≥2 distinct reporters and risk ≥ 50; users see the level.
- The AI fraud agent is **off in production** (`AI_PROVIDER=stub`). Removed "opt-in fraud agent" everywhere; the site
  now names the deterministic checks that *are* live (duplicate address, listing within 50 m, reused photos, shared
  phone, similar description).
- There is **no user-facing decision trace**. Removed.
- Chat is **not** private from staff: StayOnMap's own privacy policy says messages are not end-to-end encrypted and
  staff may review them. The FAQ that said "even admins can't read them" was wrong and now quotes the policy.
- The lease is an in-app agreement record; copy says "rental agreement … sign it there", not "digital lease".
- StayOnMap takes no money. Neighbourhood facts (metro, bus stops, groceries/pharmacies/hospitals/schools/banks,
  air quality now + 90 days, ward/zone/municipality, elevation) are live, each tagged measured/derived/estimated.
- Not claimed: payments, walk times, flood data, a store-listed mobile app, WhatsApp listing (built, not public).

Happenous — **live on Google Play** (Android) in twenty Indian cities, iPhone coming soon (owner and happenous.com,
2026-11-19). The page describes the product in detail (discovery, hosting, joining, check-in, Crew chat, Moments,
Buddies, recognition, safety); the drawn Activities and people stay labelled as examples, never live listings. Use Happenous vocabulary: Activity, Host, Crew, Buddy, Moment — never
event, organiser, friend, follower. Not claimed: ID checks (it runs none — the FAQ says so), Track/Challenges (built
but off at launch) or any usage numbers. The city list is the twenty happenous.com names (the design kit's stats are placeholders).

## StayOnMap source of truth (2026-09-19, superseded above)
- **Careful:** the documented source, https://www.cosmonus.com/work/stayonmap, is now a 308 redirect *into this
  site* (see next.config.ts), so it can no longer verify anything — checking it just reflects our own copy back.
  stayonmap.com serves only the tagline. The facts below are as recorded on 2026-09-19 and re-confirmed by the
  owner on 2026-09-21; if they are ever questioned again, only the owner can settle them.
- Since 2026-09-19 StayOnMap facts come from the owner's live case study, https://www.cosmonus.com/work/stayonmap
  (India's broker market; twelve live trust sub-scores; separate risk score that auto-suspends; opt-in fraud agent;
  decision trace; map pins with live rent; visit requests; private chat; digital lease; one account is tenant and owner;
  six property types; no broker fees). Where the board copy disagreed, the live site won.
- **Owners do not list from WhatsApp.** That claim came from the boards and has been removed everywhere; the research
  note `listing-from-a-message` is now framed as an experiment on messages in general.
- cosmonus.com has no Happenous content, so Happenous copy is unchanged (still from the boards + old-site features).
- Not carried over: the live site's tech stack and "Build something like this" CTAs (not this site's voice).

## Written for the build (not on boards)
- Section landing pages; Contact, Privacy, Terms.
- Four research notes (`content/research.ts`); two more were removed with Context/Loop Engineering.

## Research vs. Blog (owner, 2026-09-21)
Two different jobs, both under Company:
- **Research** (`content/research.ts`) — what we are learning about our own products and our own process. A note
  carries `kind · area · status`, and the status key on the index says how finished the work is.
- **Blog** (`content/blog.ts`) — things worth explaining so someone else can learn them. A post carries a `tag` and
  nothing else: "In progress" and "Conceptual" describe research, not an explanation. Blog copy in `company.ts` is a
  `masthead` (label/title/lead), not a `hero`/`intro` — the blog has no banner.
- Two tags, and the split is meaningful: **Fundamentals** is the vocabulary of AI engineering (the pieces you build
  with), **Engineering** is the practice (how they are put to work). The featured slot says "Start here", not
  "Latest" — the featured post is the one to read first, not the newest.
- Reading time is computed, not written: `readingTime()` counts the post's own words at 200 wpm. Each post carries
  `published` (ISO), the day it went live — all ten are 2026-09-21, the blog's launch. It shows in the meta line via
  `formatDate()` and goes to Google as `datePublished` (no `dateModified`: we do not track edits). Author is the organisation; no person's name.

### Fundamentals (6 posts)
- `ai-models`, `embeddings`, `vector-databases`, `rag`, `mcp` — prompted by the owner sharing roadmap.sh/ai-engineer
  — plus `system-one-models-jev`. Listed in the order they build on each other, but each stands alone.
- Same shape throughout: analogy first, an "In short" block of what / why / when / how, a section per question, and
  a "Where it stops" naming the honest limit. Every post says plainly when *not* to reach for the thing.
- `system-one-models-jev` is the only post about someone else's product (TypeSafe AI's Jev — **not** Typeface, a
  different company) and the longest at ~2,150 words. It is the only post using `sources` and inline links.
- **Outside facts carry a `sources` list.** `Post.sources` renders as a bordered block above "Read next". When a post
  states figures or claims that are not ours, the claim is attributed in the prose *and* linked. Vendor figures are
  described as vendor figures. That is how the no-invented-facts rule works when a post discusses someone's product.
- **Inline links**: post copy may contain `[text](href)`, parsed by `withLinks()` in `components/blog/PostBody.tsx`.
  External links open in a new tab; a href starting with `/` becomes a Next `Link`. Used both to credit sources and
  to link the posts to each other.

### The engineering series (4 posts)
- `prompt-engineering`, `context-engineering`, `loop-engineering`, `harness-engineering`, in that order because that
  is how they build on each other. Each carries an "In short" block of what / why / when / how.
- **Every post stands alone.** Owner, 2026-09-21: most readers arrive from search, and being told they are reading
  "the third of four" makes them feel they missed something and leave. So no post is numbered, none refers to a
  previous or next post, and every one opens by naming all four disciplines and the shared errand-to-the-shop analogy
  before saying which one it covers. Cross-references name the subject ("that is loop engineering"), never a
  position. Keep it that way when adding to the series.
- About "Why" + "How we think" principles (replaced the team grid — no invented people);
  Careers "Who we look for" + honest "No open roles right now".
- Extra sections on all capability, product and company pages (steps, "Where it shows up"/"Built on" links,
  principles, FAQs, audience split, hiring steps, research status key).
- Trust Score signals/updates, three Agents experiments, Happenous "people nearby" + steps.
  The Happenous steps describe features from the old site (hosting, group/direct chat, memories) — confirm they are live.

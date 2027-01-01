// The Products overview and the two product pages. Product copy is written from the products' own repositories
// (~/Desktop/StayOnMap and ~/Desktop/happenous); wiki/content.md "Product sources" says what each claim rests on. Nothing
// here may go beyond what those repositories show is built and live.

import type { ActivityExample, TileItem } from "@/components/happenous/Happenous";
import { happenousOnPlay, stayOnMap } from "@/lib/site";

export const productsPage = {
  meta: {
    title: "Products: StayOnMap and Happenous",
    description: "StayOnMap helps people find a home without a broker. Happenous helps them find activities and people nearby. Two live products, built and owned by Cosmonus.",
  },
  title: "Where will I live? What will I do there?",
  lead: "Life in a city turns on those two questions. We built a product for each, and we own and run them both.",
  stayonmap: {
    line: "Find a home on a real map, and deal with its owner directly.",
    points: [
      { title: "No broker, no commission", body: "Owners list free and tenants browse free." },
      { title: "The rent is on every pin", body: "Filter by budget, BHK and furnishing without opening a listing." },
      { title: "The area, with its sources", body: "Metro, shops, air and ward, each marked measured, calculated or estimated." },
    ],
    where: "Live on the web and Android, in 47 cities across seven Indian states.",
  },
  happenous: {
    line: "Find something to do nearby, and people to do it with.",
    points: [
      { title: "Starts with a plan, not a profile", body: "Every activity has a place, a time and a Host." },
      { title: "You are a Crew before you arrive", body: "Once the Host says yes, you get the meeting point and a group chat." },
      { title: "Trust comes from turning up", body: "Reviews come only from people who checked in." },
    ],
    where: "Live on Android in twenty Indian cities. iPhone is coming soon.",
  },
  shared: {
    title: "Made by one company",
    items: [
      { title: "Place comes first", body: "Homes and activities sit where they really are, so the first thing you learn is where." },
      { title: "People, directly", body: "Tenants reach owners with nobody in between. People meet because they share an activity, not a follower count." },
      { title: "They want you to leave", body: "Both are meant to get you somewhere: into a home, or out to something you love doing." },
    ],
  },
};

// Section headlines follow StayOnMap's own copy; the drawn listings, prices, people and facts are examples,
// and every drawing says so.
export const stayonmap = {
    meta: {
    title: "StayOnMap: rent a home without a broker",
    description:
      "Find a house or flat for rent without a broker. Every home is on the map with its rent, and you talk to the owner directly. Free, in 47 Indian cities.",
  },
  hero: {
    eyebrow: "Live in 47 cities across India",
    title: ["Find your home.", "Skip the broker."],
    lead: "Every home on a map, rent on every pin. Talk to the owner directly — zero commission.",
    primary: { href: stayOnMap("product-hero"), label: "Open the map" },
    secondary: { href: "#how", label: "How it works" },
    facts: ["No broker fees", "Owners list free", "47 cities"],
    figure:
      "An example of the StayOnMap map: a search bar and filters for rent, budget, BHK and furnishing above a map of rent pins coloured by property type, two clusters of homes, and a listing card for a 3 BHK flat near the metro at ₹24,000 a month. Example listings, not live ones.",
  },
    intro: {
    label: "StayOnMap",
    title: "Helping people find a home, without paying someone to find it for them.",
    body: "Look for a flat in an Indian city and you are soon asked to pay: to see the address, then for the owner's number, then a month's rent to the broker who arranged it all. StayOnMap takes the broker out. Owners list free, tenants see every listing free, and the two talk directly — on a map that shows where every home really is.",
  },
    story: {
    label: "Why it exists",
    title: "Trust was what the brokers were selling.",
    paragraphs: [
      "Brokers last in India's rental market because neither side knows who to trust. A tenant cannot tell a real listing from bait; an owner cannot tell a serious tenant from a time-waster. A month's rent in commission is the price of someone vouching for both.",
      "StayOnMap replaces that vouching with things you can check for yourself: reviews from the people who lived in a home, automatic checks that catch the same flat listed twice or the same photos reused, and facts about the neighbourhood that say where they came from.",
      "It is live across seven states — Delhi, Maharashtra, West Bengal, Tamil Nadu, Karnataka, Telangana and Gujarat — in forty-seven cities, from the big metros to the cities around them. A town that is not on the list yet can join the waitlist.",
    ],
  },
  journey: {
    title: "From the map to the front door",
    steps: [
      { title: "Discover a location", body: "Start with the streets you want to live in. Turn on metro lines, IT zones or traffic, and the homes move with the map.", src: "/media/app/stayonmap-search.jpg", label: "StayOnMap's map of Choolaimedu in Chennai, with the metro line and a 2 BHK at ₹10K on its pin." },
      { title: "Explore the homes there", body: "Tap a pin for the rent, the deposit and the distance to the nearest metro and groceries.", src: "/media/app/stayonmap-home.jpg", label: "A home opened from its pin: ₹10K a month, 2 BHK in Choolaimedu, metro 1.1 km, groceries 247 m." },
      { title: "Understand the neighbourhood", body: "Read what is around the address: transport, shops, clinics, banks, air. Each card says how sure it is and what it does not know.", src: "/media/app/stayonmap-around.jpg", label: "StayOnMap's neighbourhood cards: nearest metro station Shenoy Nagar 1.1 km, five bus stops, groceries, pharmacy and banks nearby." },
      { title: "Talk to the owner", body: "Message the person who owns the home. Nobody sits in between, and nobody takes a commission.", src: "/media/app/stayonmap-owner.jpg", label: "A listing with two buttons: Message, and Request a visit." },
      { title: "Arrange a visit", body: "Pick a day and a time. The owner confirms, and you go and see it.", src: "/media/app/stayonmap-visit.jpg", label: "A visit requested for tomorrow at 10:00 AM; the owner will confirm." },
    ],
    note: "Screens from StayOnMap. The home shown is an example.",
  },
  checks: {
    title: "What a fake listing leaves behind",
    lead: "Fake listings repeat themselves. So each one is compared with the others.",
    items: [
      { title: "The same address, twice", body: "Two listings for one door are put side by side." },
      { title: "Another listing within 50 metres", body: "A second pin this close is flagged. The circle is drawn to scale, on a real street in Adyar." },
      { title: "The same photo on another home", body: "Reused pictures are matched, even under a different title and rent." },
    ],
    also: "It also looks for one phone number behind several owners, and for copied descriptions. Serious reports from more than one person suspend a listing automatically.",
  },
  cities: { title: "Where you can look for a home", lead: "Forty-seven cities in seven states. If yours is not here, join the waitlist on StayOnMap." },
    audiences: {
    title: "For tenants and for owners",
    lead: "One account does both. Switch to host mode and the owner tools appear.",
    columns: [
      {
        label: "For tenants",
        title: "Find a home without paying someone to vouch for it.",
        points: [
          "Browse the map in your area with the rent on every pin, or look at what is near you.",
          "Open a listing for BHK, furnishing, amenities, house rules, photos and what the neighbourhood is like.",
          "Request a visit on a day and time that suits you, and chat with the owner directly.",
          "When a tenancy ends, you and the owner review each other blind, and those reviews build your rental résumé.",
        ],
      },
      {
        label: "For owners",
        title: "List directly and deal with tenants yourself.",
        points: [
          "List any of six kinds of property — flats, houses, plots, PGs, shops and short stays — free, with no cap on listings.",
          "Keep the exact address private if you want: the street is hidden and the pin moves to within about 150 metres.",
          "Accept, reject or reschedule visit requests and answer tenants, all from one place.",
          "Offer the rental agreement in the app and follow it through to the tenant signing.",
        ],
      },
    ],
  },
  neighbourhood: {
    label: "The neighbourhood",
    title: ["What the neighbourhood", "is really like."],
    lead: "A listing tells you about a flat. StayOnMap also tells you about the streets around it — and every fact says whether it was measured, calculated or estimated.",
    points: [
      { title: "Getting around", body: "The nearest metro station and its line, and the bus stops close by. Distances are shown as distances, never as guessed walking times." },
      { title: "Daily life", body: "Groceries, pharmacies, hospitals, schools and banks near the home." },
      { title: "Air", body: "What the air is like now, and what it has been like over the last ninety days." },
      { title: "Where exactly", body: "The ward, zone and municipality a home falls in, and how high it sits compared with its surroundings. Where the data is thin, the card says what we do not know." },
    ],
    figure:
      "An example of the neighbourhood card on a listing: nearest metro, bus stops, groceries, air quality over 90 days, ward and elevation, each marked Measured, Calculated or Estimated.",
  },
  reading: {
    label: "Trust",
    title: ["A score from the people", "who lived there."],
    lead: "A trust number nobody can question is just a number. StayOnMap keeps every part of it plain: what goes in, what it can do, and what it cannot.",
    points: [
      {
        title: "StayScore",
        body: "Reviewers rate a home on twelve things — safety, cleanliness, the neighbourhood, water, noise, internet, parking, transport, maintenance, the owner, security and power backup — weighted into one score out of five. A home with no reviews has no score yet, rather than a made-up one.",
      },
      {
        title: "A separate risk score",
        body: "Reports and fraud signals feed a risk score. When serious reports from more than one person push it past the threshold, the listing is suspended automatically. People see the risk level, never a raw number.",
      },
      {
        title: "Fraud checks on every listing",
        body: "Listings are checked for the patterns fake ones leave: the same address listed twice, another listing within 50 metres, reused photos, a shared owner phone number and copied descriptions.",
      },
      {
        title: "Badges that have to be earned",
        body: "Badges such as Verified Owner and Community Trusted need verification behind them. Warnings — Under Review, Needs Attention, Suspicious — are shown just as plainly.",
      },
    ],
    figure:
      "An example StayScore: 4.4 out of 5 from 7 reviews, 86% recommend, Verified Owner and Community Trusted badges, ratings for safety, cleanliness, water and the owner, and a low risk level.",
    link: { href: "/intelligence/trust-score", action: "Read about Trust Score" },
  },
    faq: {
    title: "Questions",
    items: [
      {
        q: "Is there a broker or a commission?",
        a: "No. Owners list free, tenants browse free, and nobody takes a commission on a tenancy. StayOnMap is not a broker, agent or landlord, and is not a party to any tenancy.",
      },
      {
        q: "Does StayOnMap take any money?",
        a: "No. Rent and deposits are between you and the owner; nothing is paid through StayOnMap.",
      },
      {
        q: "Where does it work?",
        a: "In forty-seven cities across seven states: Delhi, Maharashtra, West Bengal, Tamil Nadu, Karnataka, Telangana and Gujarat. If your town is not listed yet, you can join the waitlist.",
      },
      {
        q: "What kinds of property are listed?",
        a: "Six: flats, houses, plots, PGs, shops and short stays, each priced as monthly rent or a lump-sum lease. Every listing carries BHK, furnishing, amenities, rules and photos.",
      },
      {
        q: "What does the StayScore tell me?",
        a: "What the people who lived in a home thought of it, across twelve ratings from safety to power backup, weighted into one score out of five. No reviews means no score yet.",
      },
      {
        q: "What happens to a high-risk listing?",
        a: "Reports and fraud signals feed a separate risk score. Once serious reports from more than one person push it past the threshold, the listing is suspended automatically, before anyone else visits.",
      },
      {
        q: "Are my chats private?",
        a: "Chats are between you and the other person, and nobody else can post in them. They are not end-to-end encrypted: StayOnMap staff may review them for safety, fraud prevention and dispute resolution.",
      },
      {
        q: "Do I need separate tenant and owner accounts?",
        a: "No. Every account is both. Switch to host mode and the owner tools appear.",
      },
    ],
  },
  close: {
    title: "See it on the map.",
    body: "Browse homes across seven states, request a visit and talk to the owner directly — no broker in between.",
    href: stayOnMap("product-close"),
    action: "Visit StayOnMap",
  },
};

// Section headlines and the drawn examples follow happenous's own website (apps/web/index.html). The
// Activities and people drawn are examples — the page says so — never live listings or real accounts.
export const happenous = {
  meta: {
    title: "Happenous: find activities and people near you",
    description:
      "A free app to find activities near you and meet people who like the same things: coffee, photo walks, board games and more. On Android in twenty Indian cities.",
  },
  hero: {
    eyebrow: "Live · India · Android, iPhone soon",
    title: ["Less scrolling.", "More doing."],
    lead: "Find what's happening near you. Join the Crew. Go.",
    fine: "On Google Play in twenty Indian cities. iPhone coming soon.",
    primary: { href: happenousOnPlay("product-hero"), label: "Get it on Google Play" },
    secondary: { href: "#how", label: "How it works" },
    figure:
      "An example of the Happening tab in the Happenous app: a sunrise run, badminton doubles, a book swap and a Sunday ride nearby, each with the people going. Around the phone, labels for other things happening. Example Activities and people, not real ones.",
  },
  intro: {
    label: "Happenous",
    title: "Stay close to the things you love doing.",
    body: "Most plans don't fail because nobody wanted to go. They fail because the friends who said “we should” never found the same Saturday. Meanwhile, a few kilometres away, somebody is already going. Happenous puts those two people in the same place — and keeps them coming back to the board-game night, the photo walk or the Sunday ride they found there. It is live on Android in twenty Indian cities, with iPhone coming soon.",
  },
  happening: {
    label: "Happening",
    title: ["Happening", "around you."],
    lead: "Happening is the tab you open when you want to do something. For You, Nearby, Today, Weekend — and a map.",
    points: [
      "Choose at least three interests and your city when you start.",
      "Read what an Activity needs — requirements, house rules, cost, difficulty — before you ask to join.",
      "If it is full, join the waitlist. If you can't make it after all, say so.",
    ],
    examples: [
      {
        c: "mint", icon: "camera", category: "Photography", when: "Saturday · 6:30 AM", title: "Photo walk in Mylapore", where: "Mylapore",
        crew: [{ initial: "M", hue: "violet" }, { initial: "A", hue: "teal" }, { initial: "P", hue: "rose" }, { initial: "K", hue: "azure" }], state: "4 going",
      },
      {
        c: "grass", icon: "feather", category: "Badminton", when: "Tonight · 7:00 PM", title: "Doubles at the club", where: "Anna Nagar",
        crew: [{ initial: "R", hue: "lime" }, { initial: "D", hue: "marigold" }], state: "2 spots left",
      },
      {
        c: "lav", icon: "book-open", category: "Reading", when: "Saturday · 10:30 AM", title: "Book swap in the park", where: "Kotturpuram",
        crew: [{ initial: "S", hue: "magenta" }, { initial: "I", hue: "clay" }, { initial: "N", hue: "azure" }], more: 2, state: "5 going", calm: true,
      },
    ] satisfies ActivityExample[] as ActivityExample[],
    categories: [
      { c: "sky", icon: "bike", name: "Cycling" },
      { c: "grass", icon: "feather", name: "Badminton" },
      { c: "peach", icon: "coffee", name: "Coffee" },
      { c: "mint", icon: "camera", name: "Photography" },
      { c: "lav", icon: "book-open", name: "Reading" },
      { c: "blush", icon: "palette", name: "Creative" },
      { c: "lav", icon: "flower-2", name: "Yoga" },
      { c: "sun", icon: "mountain", name: "Trekking" },
      { c: "peach", icon: "dices", name: "Board games" },
      { c: "sun", icon: "footprints", name: "Running" },
    ],
    more: "and about forty more",
    note: "Examples of what people host, not live listings."
  },
  // From discover.ts, recognition.ts and social.ts in the Happenous repository: fixed rules, no AI, no popularity.
  forYou: {
    title: "For You, and why",
    lead: "For You puts what is on near you in an order that suits you. It follows fixed rules, not an AI model, so there is always a reason.",
    example: {
      c: "sky", icon: "bike", category: "Cycling", when: "Sunday · 5:30 AM", title: "Sunday ride along the coast", where: "Thiruvanmiyur",
      crew: [{ initial: "A", hue: "teal" }, { initial: "V", hue: "violet" }, { initial: "J", hue: "rose" }], more: 4, state: "7 going",
    } satisfies ActivityExample as ActivityExample,
    note: "An example, not a live listing.",
    reasons: [
      { title: "Your interests", body: "You pick at least three when you start. They count, even for things you have never tried." },
      { title: "What you have been to", body: "Check in to a few rides, and rides move up." },
      { title: "Who is hosting", body: "An activity hosted by one of your Buddies moves up. Company is a good reason to go." },
      { title: "How near, how soon", body: "Closer and sooner count in its favour." },
      { title: "What never counts", body: "Popularity. An activity is not pushed up because a crowd has joined it." },
    ],
    people: "Find Buddies works the same way: people you have met at an activity come first, then people who like what you like. Only public profiles are suggested.",
  },
  doing: {
    title: "Good company, in every kind of plan",
    photos: [
      { src: "cafe-crew", title: "Coffee", alt: "Three friends talking across a small table in a dim café.", position: "50% 56%", span: "col-span-2 lg:col-span-1 lg:row-span-2" },
      { src: "photo-walk", title: "Photo walks", where: "Jaipur", alt: "Two people photographing a palace courtyard in Jaipur, in silhouette.", position: "50% 60%", span: "col-span-2" },
      { src: "after-ride", title: "Beach days", alt: "Friends sitting round a table outside a thatched snack shop by the beach, talking.", position: "24% 100%", span: "" },
      { src: "books", title: "Reading groups", alt: "Two young men sitting on the grass, one reading aloud from a book.", position: "50% 74%", span: "" },
      { src: "city-walk", title: "City walks", where: "Ahmedabad", alt: "A group of young people on a walk through an old lane in Ahmedabad.", position: "50% 74%", span: "col-span-2" },
      { src: "pottery", title: "Workshops", alt: "People bent over pottery wheels in a shared studio.", position: "60% 70%", span: "" },
      { src: "badminton", title: "Badminton", alt: "Two players on an indoor badminton court, one about to smash.", position: "40% 60%", span: "" },
      { src: "cycling", title: "Cycling", alt: "A group of friends riding down a wet, tree-lined road.", position: "30% 60%", span: "" },
      { src: "chai", title: "Weekend meetups", alt: "Hands bringing small clay cups of chai together.", position: "50% 40%", span: "" },
    ],
    note: "Photographs of the kinds of things people do together, not of Happenous members.",
  },
  journey: {
    title: "From a tap to a table full of people",
    steps: [
      { title: "Discover an activity", body: "See what is on today, this weekend or near you, in a list or on a map. Pick what you like and it comes first.", src: "/media/app/happenous-happening.jpg", label: "Happenous's list of activities around Chennai: an evening ride to Elliot's Beach and a Saturday book swap in Adyar." },
      { title: "Join", body: "Read what it needs, who is hosting and how many are going, then ask to join. The Host says yes, and the exact meeting point opens.", src: "/media/app/happenous-an-activity.jpg", label: "An activity page: Pottery for beginners, in Kotturpuram, two of six going, with a Request to join button." },
      { title: "Meet people", body: "Turn up. The Host shows a code, each person checks in once, and everyone can see who has arrived.", src: "/media/app/happenous-check-in-code.jpg", label: "The Host's check-in code for a Saturday book swap, and a list of who is here." },
      { title: "Build real connections", body: "Keep the people you would go again with as Buddies. Only Buddies can message you one to one.", src: "/media/app/happenous-buddies.jpg", label: "A Buddies list with six people, and one request waiting to be accepted." },
    ],
    note: "Screens from the Happenous app, with example people and activities.",
  },
  people: {
    title: "Hosts, Crews and Buddies",
    items: [
      { title: "Hosts make the plan", body: "Say what you are doing, when and where. Accept, waitlist or decline each request: nobody joins without your yes.", src: "/media/app/happenous-requests.jpg", label: "A Host's requests: two people asking to join a book swap, each with Accept, Waitlist and Decline." },
      { title: "Crews do it together", body: "Everyone accepted shares a chat, the meeting point and who has arrived, so running late is a message and not a mystery.", src: "/media/app/happenous-the-day-itself.jpg", label: "The day itself: the meeting point on a map, how long until you meet, and who has checked in." },
      { title: "Buddies go again", body: "Afterwards, answer three yes-or-no questions about the day, then ask the people you liked to be Buddies.", src: "/media/app/happenous-review.jpg", label: "A review with three yes-or-no questions: as planned, well run, worth going." },
    ],
  },
  checkin: {
    label: "Check-in",
    title: ["Trust starts with", "showing up."],
    lead: "At the meeting point the Host shows a six-character code. Each person in the Crew enters it once. That check-in is the record that they came — and what stays with you afterwards is built on it.",
    facts: [
      { icon: "star", title: "Reviews", body: "Only between people who both came. Three yes-or-no questions; any note stays private." },
      { icon: "image", title: "Moments", body: "Photos and videos from the day, for the people who were there." },
      { icon: "handshake", title: "Buddies", body: "People you would go again with. One asks, the other says yes — and only Buddies can message you one-to-one." },
      { icon: "award", title: "Recognition", body: "Worked out from what actually happened, never handed out, and never a follower count." },
    ],
    limit: {
      strong: "What it proves, and what it doesn't.",
      body: "A check-in shows that someone in the Crew had the Host's current code during the Activity. It doesn't verify who anyone is — Happenous runs no ID or background checks.",
    },
    figure: "An example of checking in: the six characters K7P Q4X are entered, the app says You're checked in, and 5 of 5 of the Crew are here.",
    under: "The code changes every five minutes.",
  },
  safety: {
    label: "Safety",
    title: ["Built for meeting people", "you don't know yet."],
    lead: "Meeting new people is the point, so safety is designed in from the start: a set of defaults that run through hosting, joining, meeting and afterwards.",
    cards: [
      {
        scene: "code",
        label: "A check-in code.",
        title: "Check-in on the day",
        body: "The Host's code changes every five minutes, and each person enters it once at the meeting point. Reviews come only from people who both came.",
      },
      {
        scene: "area",
        label: "A map showing only an approximate area about 3 km across.",
        title: "Approximate until you're in",
        body: "Until the Host accepts you, an Activity shows only an area about 3 km across. The exact point goes to the Host and the accepted Crew.",
      },
      {
        scene: "block",
        label: "Two people with the line between them cut: a block.",
        title: "Block and report from anywhere",
        body: "Any profile, Activity, message or Moment can be blocked or reported. On the day, you can share your plan with someone you trust.",
      },
      {
        scene: "number",
        label: "A crossed-out phone, then a siren: your number stays hidden, and in danger you call 112.",
        title: "Your number stays yours",
        body: "Phone numbers are never shown, and strangers can't message you. Happenous is not an emergency service — in danger, call 112.",
      },
      {
        scene: "age",
        label: "A profile marked 18 and over.",
        title: "18 and over",
        body: "Your date of birth is asked the first time you join or host an Activity.",
      },
    ] satisfies TileItem[] as TileItem[],
  },
  faq: {
    title: "Questions",
    items: [
      {
        q: "Can I use Happenous now?",
        a: "Yes. Happenous is live on Google Play for Android, in twenty Indian cities. iPhone is coming soon.",
      },
      {
        q: "Which cities is it in?",
        a: "Twenty, chosen when you sign up: Chennai, Bengaluru, Mumbai, Delhi NCR, Hyderabad, Pondicherry, Pune, Kolkata, Ahmedabad, Jaipur, Kochi, Coimbatore, Chandigarh, Lucknow, Indore, Goa, Surat, Nagpur, Bhubaneswar and Guwahati.",
      },
      {
        q: "What counts as an Activity?",
        a: "Something to do, with a place and a time — coffee, photography, board games, reading, badminton, cycling, trekking and about forty more interests.",
      },
      {
        q: "Is it free?",
        a: "Yes. There is nothing to pay for in the app. If an Activity has a cost, the Host says so up front, and Happenous does not handle the money.",
      },
      {
        q: "Can strangers message me?",
        a: "No. One-to-one chat is only between Buddies, and phone numbers are never shown.",
      },
      {
        q: "Does Happenous check who people are?",
        a: "No. Happenous runs no ID or background checks. Check-in shows who was actually there, and reviews come only from people who met.",
      },
      {
        q: "Is there a web version?",
        a: "No. Happenous is an app: on Android now, and coming soon to iPhone.",
      },
    ],
  },
  close: {
    quiet: "The internet has enough watching.",
    loud: ["Let's go do", "something."],
    title: "Out now on Android.",
    body: "Happenous is live on Google Play in twenty Indian cities, and coming soon to iPhone.",
    href: happenousOnPlay("product-close"),
    action: "Get it on Google Play",
  },
};

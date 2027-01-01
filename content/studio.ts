// Cosmonus Studio: photography, animation and video, content creation. No prices, clients, numbers or turnaround times
// are stated: none have been given. Camera settings are read from the originals' EXIF (Sony α6700, Sigma 18–50 mm f/2.8,
// manual exposure, no flash; focal lengths are 35 mm equivalents). Film specs are from ffprobe.
// Left out on purpose: clips showing other companies' products (an energy drink, a Red Bull can) and the watermarked edges
// of generated footage. They could read as client work or unfinished work.

import type { FaqItem } from "@/components/ui/Blocks";

/**
 * One of the studio's photographs. `ratio` is width / height (portraits stay portrait); `position` is the CSS
 * object-position when cropped; `specs` the exposure from EXIF; `time` the capture time where the light matters.
 */
export type Photo = { src: string; alt: string; ratio: number; position?: string; title: string; specs: string; time?: string; note: string };


const PH = "/media/photography";
export const photos = {
  corn: {
    src: `${PH}/corn-fire.jpg`, ratio: 2 / 3, position: "50% 70%",
    alt: "A corn cob roasting over a clay stove at night, sparks streaking up from the coals.",
    title: "Long exposure", specs: "1/4 s · f/2.8 · ISO 80 · 75 mm",
    note: "A quarter-second shutter drags every spark into a trail while the cob, resting on the stove, stays sharp.",
  },
  burger: {
    src: `${PH}/burger.jpg`, ratio: 2 / 3, position: "50% 55%",
    alt: "Close-up of a crispy fried chicken burger with sauce in a glossy bun.",
    title: "Low light, wide open", specs: "1/10 s · f/2.8 · ISO 320 · 54 mm",
    note: "Handheld at 1/10 s in a dim room. f/2.8 keeps the crust in focus and melts the table into soft blur.",
  },
  park: {
    src: `${PH}/portrait-park.jpg`, ratio: 2 / 3, position: "50% 38%",
    alt: "A man in a beige hoodie standing under trees in a park, in soft evening light.",
    title: "Golden hour portrait", specs: "1/10 s · f/2.8 · ISO 50 · 75 mm", time: "17:38",
    note: "Warm, low sun filtered through the canopy. At 75 mm and f/2.8 the park falls away behind the subject.",
  },
  sea: {
    src: `${PH}/sea-dusk-wide.jpg`, ratio: 3 / 2, position: "50% 60%",
    alt: "Waves rolling in at dusk under a peach and blue sky, their crests blurred by a slow shutter.",
    title: "After sunset", specs: "1/5 s · f/2.8 · ISO 160 · 72 mm", time: "19:08",
    note: "A fifth of a second softens the waves into brushstrokes and lets the last colour settle on the water.",
  },
  photographer: {
    src: `${PH}/photographer.jpg`, ratio: 1, position: "50% 50%",
    alt: "The studio's photographer pointing a Sony camera straight at you, one eye beside the lens.",
    title: "Behind the lens", specs: "1/100 s · f/2.8 · ISO 2000 · 75 mm",
    note: "Sony α6700, 18–50 mm f/2.8.",
  },
  sign: {
    src: `${PH}/sign-night.jpg`, ratio: 3 / 2, position: "50% 45%",
    alt: "A lit restaurant sign with marquee bulbs on a building front at night.",
    title: "Exposing for the light", specs: "1/15 s · f/2.8 · ISO 100 · 65 mm", time: "19:26",
    note: "Metered for the bulbs and lettering, not the street, so the sign glows without clipping to white.",
  },
  sun: {
    src: `${PH}/portrait-sun.jpg`, ratio: 2 / 3, position: "50% 40%",
    alt: "A man in sunglasses sitting on grass in a park, lit by a single shaft of evening sun.",
    title: "Last direct sun", specs: "1/10 s · f/2.8 · ISO 50 · 65 mm", time: "17:52",
    note: "Exposed for the highlight of the final sunbeam; the shadows are left to fall off into the trees.",
  },
  glass: {
    src: `${PH}/glass-table.jpg`, ratio: 2 / 3, position: "35% 65%",
    alt: "A glass of water on a wooden café table, the dining room softly out of focus behind it.",
    title: "Available light", specs: "1/30 s · f/2.8 · ISO 4000 · 27 mm",
    note: "No flash in a dim dining room: ISO 4000 lifts the room, f/2.8 lets it fall softly behind the glass.",
  },
  lens1: {
    src: `${PH}/behind-the-lens-1.jpg`, ratio: 2 / 3, position: "50% 45%",
    alt: "The studio's photographer holding a Sony mirrorless camera up to a mirror.",
    title: "Behind the lens", specs: "1/100 s · f/2.8 · ISO 1250 · 75 mm",
    note: "Sony α6700, 18–50 mm f/2.8.",
  },
  lens2: {
    src: `${PH}/behind-the-lens-2.jpg`, ratio: 2 / 3, position: "50% 45%",
    alt: "The photographer framing a shot in a mirror, the camera covering half his face.",
    title: "Behind the lens", specs: "1/100 s · f/2.8 · ISO 1250 · 75 mm",
    note: "Sony α6700, 18–50 mm f/2.8.",
  },
} satisfies Record<string, Photo>;


export const studioPage = {
  meta: {
    title: "Creative production studio in Chennai",
    description: "Cosmonus Studio is a creative production studio in Chennai: product photography, AI video, animated film and content, made for brands anywhere.",
  },
  hero: { title: "AI for range. People for taste.", lead: "Cosmonus Studio makes photography, film and content for brands that want to be looked at twice." },
  disciplines: [
    { name: "Photography", href: "/studio/photography", body: "Products and places shot for real in full manual, plus generated scenes when a brief needs somewhere that does not exist.", action: "See photography" },
    { name: "Animation and video", href: "/studio/animation", body: "Animated films and launch films, generated shot by shot, then cut and graded by hand.", action: "See the films" },
    { name: "Content creation", href: "/studio/content", body: "Films, reels and posts planned together, so a brand looks like itself everywhere.", action: "See content creation" },
  ],
  lens: {
    title: "A person still frames the shot.",
    body: "Generative tools give a small studio more ideas, more formats and more versions, sooner. They do not decide what is good. Someone here sets the exposure, picks the take and makes the final cut.",
  },
  pipeline: {
    title: "How a project moves",
    stages: [
      { title: "Brief", body: "What you sell, who it is for and where it will be seen." },
      { title: "Direct", body: "A look, a shot list or storyboard, and a quote." },
      { title: "Generate", body: "Shoots, generated scenes and motion, explored widely." },
      { title: "Craft", body: "Selecting, retouching, editing, grading and sound, by hand." },
    ],
  },
  faq: [
    { q: "What do you need from us to start?", a: "A short brief: what the product is, who it is for, where the work will be used and when you need it. Brand guidelines, work you liked and work you did not are all useful. For photography, we also need the product itself." },
    { q: "Where is the Studio?", a: "In Chennai, India. We make work for brands anywhere." },
    { q: "Will we know what was made with AI?", a: "Yes. We tell you which parts of a project are generated. People write the brief, choose every shot and finish the cut." },
    { q: "How is a project priced?", a: "Every project is quoted after the brief, from the scope: how many products, frames, films or posts, and in how many formats. You see the quote before any work starts." },
    { q: "What formats do you deliver?", a: "Whatever the channels need: high-resolution stills for web and print, images sized for each marketplace and social platform, and video in 16:9, 9:16 and 1:1." },
  ] satisfies FaqItem[],
  closing: { title: "Let's make something people stop for.", body: "Send a short brief about your product or brand.", href: "/contact?topic=studio", action: "Brief the Studio" },
};

export const photographyPage = {
  meta: {
    title: "Product photography in Chennai",
    description: "Product photography in Chennai for online stores, marketplaces and ads: packshots, lifestyle scenes and close-ups, shot in real light by Cosmonus Studio.",
  },
  title: "Real light, real products.",
  lead: "We photograph the product itself, so what a customer sees is what arrives. No flash, full manual, retouched for stores, marketplaces and ads.",
  roll: {
    title: "Straight from the camera files",
    lead: "Sony α6700 with an 18–50 mm f/2.8 lens. The settings are read from each original.",
    items: [photos.corn, photos.burger, photos.glass, photos.sign, photos.park, photos.sun] as Photo[],
  },
  receive: {
    title: "What you receive",
    lead: "Finished photographs, cut for each place they will be seen. Here is one, four ways.",
    /** One photograph in the shapes we deliver. `position` keeps the filling in view in each. */
    cuts: [
      { name: "Website banner", ratio: 16 / 9, position: "50% 46%" },
      { name: "Shop listing", ratio: 1, position: "50% 62%" },
      { name: "Post", ratio: 4 / 5, position: "50% 70%" },
      { name: "Story", ratio: 9 / 16, position: "70% 50%" },
    ],
    items: [
      { title: "Packshots", body: "The product on its own, clean and consistent across a whole range." },
      { title: "Lifestyle scenes", body: "The product where it belongs, in a place with its own light." },
      { title: "Detail close-ups", body: "Texture, material and finish, close enough to answer a question before it is asked." },
    ],
  },
  place: {
    title: "The place is real too.",
    body: "The sea after sunset, photographed as it was. If a brief needs somewhere that does not exist, we can generate it, and we always tell you which pictures are generated.",
  },
  faq: [
    { q: "Do you photograph the actual product?", a: "Yes. We need the product itself, so what a customer sees is what arrives. We shoot in full manual without flash, then retouch." },
    { q: "Do you only work with brands in Chennai?", a: "No. The Studio is in Chennai, and we work with brands anywhere. Tell us where the product is, and we will agree how to shoot it." },
    { q: "What kinds of product photography do you do?", a: "Packshots that are consistent across a range, lifestyle scenes where the product belongs, and close-ups of texture, material and finish." },
    { q: "Are any of your pictures made with AI?", a: "Only when a brief needs somewhere that does not exist, and we always tell you which pictures are generated. The product itself is photographed." },
    { q: "What sizes will we receive?", a: "High-resolution pictures for web and print, and versions cut for each marketplace and social platform you use, such as a banner, a square listing, a post and a story." },
  ] satisfies FaqItem[],
  closing: { title: "Show people the real thing.", body: "Tell us what you sell and where the pictures will live.", href: "/contact?topic=studio", action: "Plan a shoot" },
};

export type Clip = { src: string; poster: string; label: string; title: string; note: string; specs: string; zoom?: number };

export const filmPage = {
  meta: {
    title: "AI video production and animated films",
    description: "AI video production for brands: launch films, animated explainers, reels and loops, generated shot by shot, then cut and graded by people at Cosmonus Studio.",
  },
  title: "Films made one shot at a time.",
  lead: "Each shot gets its own lens, camera move and light. Then we cut, grade and add sound until it holds together as one film.",
  reel: {
    title: "From the Studio",
    lead: "Generated footage, directed here.",
    clips: [
      { src: "/media/video/banner.mp4", poster: "/media/video/poster.avif", label: "A figure in a magenta coat lying on a blue floor, seen from above", title: "Top-down fashion", note: "One saturated colour against one flat field, from directly overhead.", specs: "1280 × 720, 24 fps, 20 s" },
      { src: "/media/home/banner.mp4", poster: "/media/home/poster.avif", label: "A city street rushing past at speed", title: "City fly-through", note: "A low, fast path between buildings, blurred along its direction so the speed is felt.", specs: "1920 × 1080, 30 fps, 10 s" },
      { src: "/media/company/banner.mp4", poster: "/media/company/poster.avif", label: "A city crossing in black and white, seen from directly above", title: "Crossing", note: "A locked overhead view in black and white. Only the traffic moves.", specs: "1920 × 1080, 20 s" },
      { src: "/media/studio/banner.mp4", poster: "/media/studio/poster.avif", label: "A rally car sliding around the bowl of a concrete skate park", title: "Skate park", note: "Hard afternoon sun, long shadows and a car where a car should not be.", specs: "1920 × 1080, 10 s" },
      { src: "/media/animation/card-motion-identity.mp4", poster: "/media/animation/haircut-chair.jpg", label: "An animated barber circling a nervous customer with a pair of scissors", title: "The haircut", note: "An animated short. The joke is in the cutting: every shot is closer, or faster, than the last.", specs: "1280 × 720, 24 fps, 15 s" },
    ] satisfies Clip[],
  },
  shots: {
    title: "One film, taken apart",
    lead: "Twenty seconds of fashion film. Six of its shots, and what each one is there to do.",
    frames: [
      { src: "/media/video/shot-1.jpg", at: "0:00", title: "Stop them", body: "Straight down. One colour on another.", alt: "A figure in a magenta suit lying on a blue floor, seen from above" },
      { src: "/media/video/shot-2.jpg", at: "0:02", title: "Meet her", body: "Eye level, same two colours, now standing.", alt: "A woman in a magenta suit standing against a blue wall" },
      { src: "/media/video/shot-3.jpg", at: "0:08", title: "Get close", body: "Cloth, then an eye. Nothing else.", alt: "A close-up of an eye above magenta cloth" },
      { src: "/media/video/shot-4.jpg", at: "0:11", title: "Change the world", body: "Black, silver and a single light.", alt: "A figure in a silver suit walking away through lit water in the dark" },
      { src: "/media/video/shot-5.jpg", at: "0:14", title: "Hold still", body: "Nothing moves. She looks straight at you.", alt: "A woman in a silver collar looking into the camera, lit in magenta" },
      { src: "/media/video/shot-6.jpg", at: "0:17", title: "Leave a shape", body: "A silhouette is what people remember.", alt: "The silhouette of a dancer in front of an orange disc on green" },
    ],
  },
  kinds: {
    title: "What we make",
    items: [
      { title: "Launch films", body: "The film that introduces a product to the people it is for. One idea, shown somewhere real." },
      { title: "Animated explainers", body: "For things that are hard to say and easy to watch: a route forming, a score settling, a process running." },
      { title: "Reels and short loops", body: "Vertical first, with something worth watching in the opening second." },
      { title: "Motion identity", body: "How a brand moves: one set of timings, used everywhere from a button to a title card." },
    ],
  },
  formats: {
    title: "One idea, framed for every screen",
    lead: "A wide film cropped to vertical looks cropped. We frame each version for where it will be watched.",
    frames: [
      { ratio: "16 / 9", name: "Wide", where: "Websites and YouTube", src: "/media/studio/banner.mp4", poster: "/media/studio/poster.avif", label: "A rally car sliding around the bowl of a concrete skate park" },
      { ratio: "9 / 16", name: "Tall", where: "Reels, Shorts and stories", src: "/media/video/sport-skiing.mp4", poster: "/media/video/sport-skiing.jpg", label: "A snowboarder jumping from a snowy ridge" },
      { ratio: "1 / 1", name: "Square", where: "Feeds and marketplaces", src: "/media/video/sport-cycling.mp4", poster: "/media/video/sport-cycling.jpg", label: "A child in a helmet riding a bike in a skate park" },
    ],
  },
  faq: [
    { q: "What is AI video production?", a: "Making film footage with generative tools in place of a shoot. Here a person writes the brief, directs each shot, chooses the takes, then cuts, grades and adds sound." },
    { q: "What kinds of film do you make?", a: "Launch films, animated explainers, reels and short loops, and motion identity: the way a brand moves, from a button to a title card." },
    { q: "Will we know which parts are generated?", a: "Yes. We tell you which parts of a project are generated." },
    { q: "Which formats do you deliver?", a: "Wide at 16:9, tall at 9:16 and square at 1:1, each framed for where it will be watched." },
  ] satisfies FaqItem[],
  closing: { title: "What should people see first?", body: "Tell us the one thing your film has to show.", href: "/contact?topic=studio", action: "Brief a film" },
};

export const contentPage = {
  meta: {
    title: "Content creation for brands: films, reels, posts",
    description: "Brand content creation from Cosmonus Studio: launch films, reels, posts and captions, planned on one calendar and made to look like they belong together.",
  },
  title: "Something worth posting, every week.",
  lead: "Most brands do not run out of things to say. They run out of time to make them well. We plan, shoot, generate, write and cut, on a calendar you can see.",
  launch: {
    title: "We did it for our own launch",
    body: "When Happenous went live on Android, the Studio made its launch film: vertical, silent-friendly, and built from the app itself. It runs for a minute and never needs the sound on.",
    film: { src: "/media/happenous/launch-vertical.mp4", label: "The Happenous Android launch film: app screens and city activities" },
    /** Seconds, read from the film itself. */
    chapters: [
      { at: 0, name: "Priya just moved to Chennai" },
      { at: 8, name: "She finds a Sunday run" },
      { at: 26, name: "She turns up, and checks in" },
      { at: 32, name: "Six of them, one route" },
      { at: 44, name: "Live now on Android" },
    ],
  },
  plan: {
    title: "How one idea becomes a month",
    lead: "An example plan for a product launch. Yours will follow your brief.",
    // Example pieces, from the Studio's own work. `day` counts from the first Monday, 0 to 27.
    pieces: [
      { day: 0, title: "The launch film, wide", note: "Week one, Monday", src: "/media/video/shot-1.jpg", ratio: 16 / 9, shape: 16 / 9, alt: "A figure in a magenta suit lying on a blue floor, seen from above." },
      { day: 2, title: "The same film, tall", note: "Week one, Wednesday", src: "/media/video/shot-5.jpg", ratio: 9 / 16, shape: 16 / 9, position: "46% 50%", alt: "A woman in a silver collar looking into the camera, lit in magenta." },
      { day: 4, title: "A still from it", note: "Week one, Friday", src: "/media/video/shot-4.jpg", ratio: 4 / 5, shape: 16 / 9, alt: "A figure in a silver suit walking away through lit water in the dark." },
      { day: 8, title: "First reel", note: "Week two, Tuesday", src: "/media/animation/haircut-chair.jpg", ratio: 9 / 16, shape: 16 / 9, position: "62% 50%", alt: "An animated man with a big beard looking alarmed in a barber's chair." },
      { day: 10, title: "Second reel", note: "Week two, Thursday", src: "/media/studio/crossing-tall.jpg", ratio: 9 / 16, alt: "A city crossing in black and white, seen from directly above." },
      { day: 12, title: "Third reel", note: "Week two, Saturday", src: "/media/studio/showreel.jpg", ratio: 9 / 16, shape: 16 / 9, position: "46% 50%", alt: "A rally car climbing the wall of a concrete skate park." },
      { day: 14, title: "The product, in use", note: "Week three, Monday", src: "/media/photography/burger.jpg", ratio: 4 / 5, shape: 2 / 3, position: "50% 70%", alt: "Close-up of a crispy fried chicken burger in a glossy bun." },
      { day: 17, title: "A caption in your voice", note: "Week three, Thursday", src: "/media/photography/glass-table.jpg", ratio: 2 / 3, shape: 2 / 3, alt: "A glass on a wooden café table." },
      { day: 20, title: "Where to find it", note: "Week three, Sunday", src: "/media/photography/sign-night.jpg", ratio: 3 / 2, shape: 3 / 2, alt: "A lit restaurant sign at night." },
      { day: 23, title: "What worked, cut again", note: "Week four, Wednesday", src: "/media/video/shot-3.jpg", ratio: 16 / 9, shape: 16 / 9, alt: "A close-up of an eye above magenta cloth." },
      { day: 26, title: "What comes next", note: "Week four, Saturday", src: "/media/photography/sea-dusk-wide.jpg", ratio: 3 / 2, shape: 3 / 2, alt: "Waves at dusk under a peach sky." },
    ],
  },
  receive: {
    title: "What you receive",
    items: [
      { title: "A calendar", body: "What goes out, where and when, agreed before anything is made." },
      { title: "The pieces", body: "Films, reels and posts, sized for each place they will appear." },
      { title: "The words", body: "Captions and short copy that sound like your brand, not like a template." },
      { title: "One look", body: "A shared grade, type and pace, so everything belongs together." },
    ],
  },
  faq: [
    { q: "What does content creation include?", a: "A calendar agreed before anything is made, the films, reels and posts on it, and the captions that go with them, all with one look." },
    { q: "Do you write the captions too?", a: "Yes. Captions and short copy are part of the work, written to sound like your brand." },
    { q: "How is content creation priced?", a: "Each project is quoted after the brief, from how many films and posts you need and in how many formats. You see the quote before any work starts." },
    { q: "What do you need from us to start?", a: "What you sell, who it is for and where your people spend time. Brand guidelines help, and so does work you liked or did not like." },
  ] satisfies FaqItem[],
  closing: { title: "Give your brand a rhythm.", body: "Tell us what you sell and where your people spend time.", href: "/contact?topic=studio", action: "Plan your content" },
};

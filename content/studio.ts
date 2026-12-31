// Copy for the Studio landing (/studio). Since 2026-12-31 the studio takes on work for brands (owner):
// product photography, AI animated video and content creation. Redesigned the same day as a dark, cinematic page
// ("a whole new dimension … a creative studio with AI"). No prices, clients, numbers or turnaround times are
// stated: none have been given. The practice pages (/studio/web, …) keep their own copy in capabilities.ts.
// Owner rule: every image and video appears ONCE on this page — check before reusing one.
// Camera settings are read from the originals' EXIF (raw/footage/photography): Sony α6700, Sigma 18–50 mm f/2.8,
// manual exposure, no flash. Focal lengths are 35 mm equivalents. Video specs are from ffprobe.

import type { FaqItem } from "@/components/product/Faq";

export type StudioService = {
  /** Short name: the giant list row, the card label, the jump link. */
  name: string;
  /** Anchor id, so /studio#photography links straight to the card. */
  id: string;
  /** One line under the name in the giant list. */
  line: string;
  title: string;
  body: string;
  /** What the brand receives. */
  deliverables: string[];
  /** How the work is made: the camera and generation technique, stated technically. */
  technique: string[];
  /** One of the studio's photographs, or a clip. */
  photo?: Photo;
  video?: string;
  /** Screen-reader name for the video. */
  videoLabel?: string;
  /** "contain" shows the whole frame (a vertical film on its own white background) instead of cropping it. */
  videoFit?: "cover" | "contain";
  /** A chip on the media naming what is playing. */
  caption?: string;
};

/**
 * One of the studio's photographs. `ratio` is width / height (portraits stay portrait); `position` is the CSS
 * object-position when cropped; `specs` the exposure from EXIF; `time` the capture time where the light matters.
 */
export type Photo = { src: string; alt: string; ratio: number; position?: string; title: string; specs: string; time?: string; note: string };

/** A clip in the video carousel: `ratio` width / height, `specs` from ffprobe. */
export type Clip = { src: string; label: string; ratio: number; title: string; specs: string; note: string; zoom?: number };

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
    src: `${PH}/portrait-park.jpg`, ratio: 2 / 3, position: "50% 30%",
    alt: "A man in a beige hoodie standing under trees in a park, in soft evening light.",
    title: "Golden hour portrait", specs: "1/10 s · f/2.8 · ISO 50 · 75 mm", time: "17:38",
    note: "Warm, low sun filtered through the canopy. At 75 mm and f/2.8 the park falls away behind the subject.",
  },
  street: {
    src: `${PH}/portrait-street.jpg`, ratio: 3 / 2, position: "60% 40%",
    alt: "A man in a beige hoodie leaning on a railing while a car passes behind him in a bright street.",
    title: "Motion blur", specs: "1/25 s · f/2.8 · ISO 250 · 75 mm", time: "19:16",
    note: "1/25 s is slow enough to smear the passing car and fast enough to hold a still subject sharp.",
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

export type PipelineStage = { title: string; who: "People" | "AI + people"; body: string };

export const studioPage = {
  meta: {
    title: "Studio: product photography, AI animated video and content for brands",
    description:
      "Cosmonus Studio is a creative studio built around AI: product photography, AI animated video and ongoing content for brands, directed and finished by people.",
  },
  hero: {
    video: "/media/studio/banner.mp4",
    eyebrow: "Cosmonus Studio",
    title: ["A creative studio", "for the age of AI."],
    /** Cycles under the title. */
    rotating: ["Product photography.", "AI animated film.", "Content for brands."],
    lead: "We pair generative tools with a photographer's eye and an editor's patience, so brands get more, sooner, without it looking machine-made.",
  },
  manifesto: {
    label: "The studio",
    text: "Brands are asked to show up everywhere, every week, in every format. AI changes what a small studio can make. We use it for speed and range, and keep the parts that matter — taste, direction, the final cut — with people.",
  },
  lens: {
    label: "Behind the lens",
    title: "The studio of the future. With a human touch.",
    body: "AI gives a small studio a range it never had: more ideas, more formats, more versions, sooner. A person still frames the shot, sets the exposure, chooses the take and makes the final cut. That is the studio we are building.",
    photos: [photos.lens1, photos.lens2] as Photo[],
  },
  services: {
    label: "What we make",
    items: [
      {
        name: "Product photography",
        id: "photography",
        line: "Manual exposure, real light, retouched to sell.",
        title: "Shutter for motion. Aperture for depth.",
        body: "Shot in full manual, retouched for stores, marketplaces and ads.",
        deliverables: ["Packshots", "Lifestyle scenes", "Detail close-ups"],
        technique: ["Long exposures", "f/2.8 bokeh", "Natural light, no flash"],
        photo: photos.glass,
      },
      {
        name: "AI animated video",
        id: "video",
        line: "Generated shot by shot, graded and cut by people.",
        title: "Generated frames, real cinematography.",
        body: "Built shot by shot with AI, then edited and graded by hand.",
        deliverables: ["Launch films", "Explainers", "Reels and Shorts"],
        technique: ["A lens and camera move per shot", "24 / 30 / 60 fps", "One colour grade"],
        video: "/media/animation/card-explainer.mp4",
      },
      {
        name: "Content creation",
        id: "content",
        line: "Launch films, reels and posts, every week, in your voice.",
        title: "Content creation.",
        body: "Films, reels and posts on a calendar, in your brand's voice.",
        deliverables: ["Content calendar", "Reels and posts", "Captions and copy"],
        technique: ["Hook in the first seconds", "Vertical-first, wide cut", "One look across posts"],
        video: "/media/happenous/launch-vertical.mp4",
        videoLabel: "Happenous Android launch film: app screens and city activities",
        videoFit: "contain",
        caption: "Happenous · Android launch film",
      },
    ] satisfies StudioService[],
  },
  stills: {
    label: "Behind the shutter",
    title: "Every frame has a setting.",
    lead: "Straight from the camera files: Sony α6700, 18–50 mm f/2.8, full manual, no flash. Focal lengths are 35 mm equivalent.",
    items: [photos.corn, photos.burger, photos.park, photos.sign] as Photo[],
  },
  pipeline: {
    label: "How we work",
    title: "AI for range. People for taste.",
    lead: "Every project moves through the same five stages. We tell you which parts are generated.",
    stages: [
      { title: "Brief", who: "People", body: "What you sell, who it is for, where it will be seen." },
      { title: "Direct", who: "People", body: "A look, a shot list or a storyboard, and a quote." },
      { title: "Generate", who: "AI + people", body: "Shoots, generated scenes and motion, explored widely." },
      { title: "Craft", who: "People", body: "Selecting, retouching, editing, grading and sound." },
      { title: "Deliver", who: "People", body: "Finals in every size each channel needs." },
    ] satisfies PipelineStage[],
  },
  reels: {
    label: "Generated, then directed",
    title: "Moving pictures.",
    lead: "Generated clips from the studio, each given a camera, a frame rate and a grade. Specs are from the delivered files.",
    items: [
      {
        src: "/media/home/banner.mp4", label: "A city street rushing past at speed", ratio: 16 / 9,
        title: "City fly-through", specs: "1920×1080 · 30 fps · 10 s",
        note: "A low, fast camera path with directional motion blur on the buildings, so the speed is felt.",
      },
      {
        src: "/media/video/banner.mp4", label: "A figure in a magenta coat on a blue floor, seen from above", ratio: 16 / 9,
        title: "Top-down fashion", specs: "1280×720 · 24 fps · 20 s",
        note: "Overhead camera on a seamless blue set; one saturated colour against one flat field.",
      },
      {
        src: "/media/animation/card-motion-identity.mp4", label: "A barber at work in a warm, wood-panelled shop", ratio: 16 / 9,
        title: "Interior, practical light", specs: "1280×720 · 24 fps · 15 s",
        note: "Lit by the lamps in the scene: warm tungsten, deep shadows and a slow camera drift.",
      },
      {
        src: "/media/animation/banner.mp4", label: "An aerial view gliding over a snowy village", ratio: 16 / 9, zoom: 1.1,
        title: "Winter aerial", specs: "1920×1080 · 60 fps · 20 s",
        note: "A slow aerial glide at 60 fps, so the movement over the snow stays smooth at any playback speed.",
      },
    ] satisfies Clip[],
  },
  formats: {
    label: "Every format",
    title: "One idea. Every screen.",
    lead: "Each film is framed for the place it will be watched: wide for the web, tall for stories, square for the feed.",
    frames: [
      { ratio: "16:9", where: "Website, YouTube", video: "/media/video/product-film.mp4", label: "A skateboarder splashing through a puddle, shot through a fisheye" },
      { ratio: "9:16", where: "Reels, Shorts, stories", video: "/media/video/sport-skiing.mp4", label: "A skier carving through deep powder" },
      { ratio: "1:1", where: "Feeds, marketplaces", video: "/media/video/sport-cycling.mp4", label: "A child in a helmet riding a bike" },
    ],
  },
  craft: {
    label: "The craft behind it",
    items: [
      { name: "Image Generation", href: "/studio/image-generation", desc: "Image models used like a camera." },
      { name: "Animation", href: "/studio/animation", desc: "Motion that explains." },
      { name: "Video", href: "/studio/video", desc: "Generated and shot film, cut and graded." },
      { name: "Web", href: "/studio/web", desc: "Sites and product interfaces." },
    ],
  },
  faq: {
    title: "Questions brands ask",
    items: [
      {
        q: "What do you need from us to start?",
        a: "A short brief: what the product is, who it is for, where the work will be used and when you need it. Brand guidelines, work you liked and work you did not are all useful. For photography, we also need the product itself.",
      },
      {
        q: "Is the video made with AI?",
        a: "Yes. AI animated video uses generative video models alongside motion design and editing. People write the brief, choose every shot and finish the cut, and we tell you which parts are generated.",
      },
      {
        q: "Is the product photography real?",
        a: "The product is photographed for real, so what a customer sees is what they receive. Generated backgrounds or scenes are used only where you agree to them, and never to change the product itself.",
      },
      {
        q: "How is a project priced?",
        a: "Every project is quoted after the brief, from the scope: how many products, frames, films or posts, and in how many formats. You see the quote before any work starts.",
      },
      {
        q: "What formats do you deliver?",
        a: "Whatever the channels need: high-resolution stills for web and print, images sized for each marketplace and social platform, and video in 16:9, 9:16 and 1:1.",
      },
    ] satisfies FaqItem[],
  },
  cta: {
    title: ["Let's make something", "people stop for."],
    body: "Send a short brief about your product or brand. We will reply with how we would photograph, animate or plan it.",
    href: "/contact?topic=studio",
    action: "Contact the studio",
  },
};

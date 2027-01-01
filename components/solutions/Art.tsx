import type { ReactNode } from "react";
import { ActivityCard, Hx } from "@/components/happenous/Happenous";
import { ChatPanel, DrawnMap, FactPanel, ListingCard, StayScorePanel, Sx, VisitPicker } from "@/components/stayonmap/StayOnMap";
import { Device } from "@/components/ui/Device";
import { happenous } from "@/content/products";
import { OrbPicture } from "@/components/voice-agent/OrbPicture";

/** The Solutions pictures: our own products and code, never a photographed or generated scene. Each fills its parent. */

/** Two panels side by side once there is room, one before that. */
function Panels({ label, one, two }: { label: string; one: ReactNode; two: ReactNode }) {
  return (
    <div role="img" aria-label={label} className="@container h-full bg-stayonmap">
      <Sx className="flex h-full items-center justify-center gap-6 p-5">
        <div className="w-full max-w-[320px]">{one}</div>
        <div className="hidden w-full max-w-[320px] @min-[640px]:block">{two}</div>
      </Sx>
    </div>
  );
}

/* Lines from components/solutions/ScoreDemo.tsx, the score on /solutions/intelligence. Keep the two the same. */
const CODE = `const start = { Safety: 4.5, Cleanliness: 4, Water: 2.5, Owner: 5 };
type Key = keyof typeof start;

const keys = Object.keys(r) as Key[];
const score = keys.reduce((n, k) => n + r[k], 0) / keys.length;
const low = keys.reduce((a, b) => (r[b] < r[a] ? b : a));
const high = keys.reduce((a, b) => (r[b] > r[a] ? b : a));
const even = r[low] === r[high];`;

function Code() {
  return (
    <figure className="flex h-full flex-col justify-between gap-8 bg-bg-2 p-[clamp(20px,3vw,44px)]">
      <pre className="my-auto font-mono text-[clamp(12.5px,1.3vw,20px)] leading-[1.75] lg:leading-[2] whitespace-pre-wrap text-fg [overflow-wrap:anywhere]"><code>{CODE}</code></pre>
      <figcaption className="t-small text-dim">From this site: the working score on our Intelligence page.</figcaption>
    </figure>
  );
}

/** All of Solutions in one picture: the code, and the screen it becomes. */
export const SolutionsArt = () => (
  <div className="grid h-full lg:grid-rows-[1fr_auto]">
    <pre className="hidden items-center overflow-hidden bg-bg-2 lg:flex px-[clamp(20px,2.4vw,36px)] font-mono text-[clamp(11px,0.95vw,14px)] leading-[1.8] text-silver"><code>{CODE.split("\n").slice(3, 7).join("\n")}</code></pre>
    <div className="bg-stayonmap"><Sx className="flex h-full items-center justify-center p-5 lg:py-7"><div className="w-full max-w-[300px]"><StayScorePanel /></div></Sx></div>
  </div>
);

const SOLUTION: Record<string, ReactNode> = {
  design: <Panels label="Two StayOnMap screens, simplified: choosing a time to visit, and a chat with the owner that ends in a rental agreement." one={<VisitPicker />} two={<ChatPanel />} />,
  development: <Code />,
  intelligence: (
    <div role="img" aria-label="Intelligence in both products, simplified: a StayScore with its ratings on StayOnMap, and a suggested activity on Happenous." className="@container h-full bg-bg-2">
      <div className="flex h-full items-center justify-center gap-6 p-5">
        <Sx className="w-full max-w-[320px]"><StayScorePanel /></Sx>
        <Hx className="hidden w-full max-w-[320px] @min-[640px]:block"><ActivityCard a={happenous.forYou.example} /></Hx>
      </div>
    </div>
  ),
};
export const SolutionArt = ({ id }: { id: string }) => SOLUTION[id];

/** The two halves of "At work in both our products". */
export function ProductIntelligenceArt({ id }: { id: "stayonmap" | "happenous" }) {
  return id === "stayonmap" ? (
    <div className="h-[460px] overflow-hidden rounded-[4px]"><Panels label="A StayScore, simplified: 4.4 out of 5 with its ratings." one={<StayScorePanel />} two={<FactPanel rows={5} />} /></div>
  ) : (
    <div role="img" aria-label="The Happenous list of activities, simplified, in the order For You puts them." className="relative h-[460px] overflow-hidden rounded-[4px] bg-happenous"><div className="absolute inset-x-0 top-9 flex justify-center"><Device src="/media/app/happenous-happening.jpg" label="The Happenous app: an evening ride and a Saturday book swap near Chennai." className="w-[270px]" /></div></div>
  );
}

const MAP_PINS = [
  { x: 24, y: 28, type: "apartment", label: "₹18K · 2BHK" },
  { x: 70, y: 22, type: "pg", label: "₹8.5K" },
  { x: 56, y: 54, type: "apartment", label: "₹24K · 3BHK", sel: true },
  { x: 26, y: 78, type: "house", label: "₹32K" },
] as const;

const PROOF = {
  map: (
    <Sx className="h-full [&_.sx-map]:!h-full">
      <div role="img" aria-label="The StayOnMap map, simplified, with the rent on each pin." className="h-full"><DrawnMap pins={[...MAP_PINS]} clusters={[{ x: 80, y: 78, count: 5 }]} /></div>
    </Sx>
  ),
  phone: (
    <div className="h-full bg-happenous"><div className="absolute inset-x-0 top-9 flex justify-center"><Device src="/media/app/happenous-happening.jpg" label="The Happenous app: an evening ride and a Saturday book swap near Chennai." className="w-[270px]" /></div></div>
  ),
  orb: <OrbPicture />,
};
export type Proof = keyof typeof PROOF;
export const ProofArt = ({ art }: { art: Proof }) => PROOF[art];

/** One listing card, three times: as boxes, with real content, and on the map in a phone. */
const STAGE = {
  sketch: (
    <div role="img" aria-label="A listing card as a rough outline: a box for the photo and lines for the words." className="flex h-full items-center justify-center bg-bg-2 p-5">
      <svg viewBox="0 0 280 262" className="w-[280px] max-w-full" fill="none" stroke="var(--color-dim)" strokeWidth="1.5" strokeLinecap="round">
        <path d="M14 3 C90 1 190 4 266 2 C275 3 278 8 277 17 C279 90 276 170 278 246 C277 256 272 260 263 259 C180 261 90 258 15 260 C6 259 2 254 3 245 C1 170 4 90 2 16 C3 8 6 3 14 3Z" />
        <path d="M3 158 C90 156 190 160 277 157" />
        <path d="M5 6 C90 55 190 108 275 155 M274 6 C190 52 90 108 6 155" strokeDasharray="5 7" opacity=".6" />
        <path d="M18 181 C40 179 70 183 98 180" strokeWidth="5" />
        <path d="M218 181 C232 180 248 182 260 180" />
        <path d="M18 203 C70 201 130 205 176 202 M18 221 C80 219 150 223 206 220 M18 241 C36 239 58 242 74 240" />
      </svg>
    </div>
  ),
  real: (
    <div role="img" aria-label="The same card with real content: ₹24,000 a month, 3 BHK flat near the metro, Chennai." className="h-full bg-stayonmap"><Sx className="flex h-full items-center justify-center p-5"><ListingCard /></Sx></div>
  ),
  outside: (
    <div role="img" aria-label="The map on a phone, one flat selected." className="relative h-full bg-bg-2">
      <Sx className="absolute inset-x-0 top-8 mx-auto h-[520px] w-[260px] overflow-hidden rounded-[40px] border-[8px] border-[#26282b] [&_.sx-map]:!h-full">
        <DrawnMap pins={[{ x: 32, y: 13, type: "apartment", label: "₹18K · 2BHK" }, { x: 74, y: 24, type: "pg", label: "₹8.5K" }, { x: 52, y: 40, type: "apartment", label: "₹24K · 3BHK", sel: true }]} clusters={[]} />
      </Sx>
    </div>
  ),
};
export type Stage = keyof typeof STAGE;
export const StageArt = ({ stage }: { stage: Stage }) => STAGE[stage];

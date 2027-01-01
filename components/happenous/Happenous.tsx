import { Inter, Outfit } from "next/font/google";
import { Fragment, type CSSProperties, type ReactNode } from "react";
import { ICONS, type IconName } from "./icons";
import "./happenous.css";

/**
 * The Happenous product page draws the product the way happenous's own website does
 * (~/Desktop/happenous/apps/web/index.html) — the Happening tab on a phone, Activity cards, the Check-in
 * card, the Host composer, the safety tiles — in place of photographs. Every drawn Activity and person is an
 * example, never a live listing or a real account, and each figure says so to screen readers.
 * Styles: ./happenous.css, scoped under `.hx`. Fonts: Outfit and Inter, the Happenous faces.
 */

// Not preloaded: these letter the drawings only, and must not compete with the page's own headline.
const outfit = Outfit({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-hx-display", display: "swap", preload: false });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-hx-sans", display: "swap", preload: false });

export type Colour = "sun" | "sky" | "mint" | "lav" | "peach" | "blush" | "grass";
export type Person = { initial: string; hue: "rose" | "marigold" | "lime" | "teal" | "azure" | "violet" | "magenta" | "clay" };
/** A title in two parts, as the Happenous site sets them: the second part in brand orange. */
export type Headline = [string, string];

export function Icon({ name, className = "icon" }: { name: IconName; className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}

/** The Happenous scope as a class, for script components that should not load this file. */
export const hxScope = `hx ${outfit.variable} ${inter.variable}`;

/** Wraps a block in the Happenous scope: its tokens, its faces. */
export function Hx({ children, className = "", id, as: Tag = "div" }: { children: ReactNode; className?: string; id?: string; as?: "div" | "section" }) {
  return (
    <Tag id={id} className={`${hxScope} ${className}`}>
      {children}
    </Tag>
  );
}

function Crew({ people, more, small = true }: { people: Person[]; more?: number; small?: boolean }) {
  return (
    <span className={`crew${small ? " sm" : ""}`}>
      {people.map((p, i) => (
        <span key={i} className={`av p-${p.hue}`}>
          {p.initial}
        </span>
      ))}
      {more ? <span className="more">+{more}</span> : null}
    </span>
  );
}

/* ================================================================ hero */

export type HeroContent = {
  eyebrow: string;
  title: Headline;
  lead: string;
  fine: string;
  primary: { href: string; label: string };
  secondary: { href: string; label: string };
  figure: string;
};

const P = {
  M: { initial: "M", hue: "violet" },
  A: { initial: "A", hue: "teal" },
  Pr: { initial: "P", hue: "rose" },
  K: { initial: "K", hue: "azure" },
  R: { initial: "R", hue: "lime" },
  D: { initial: "D", hue: "marigold" },
  S: { initial: "S", hue: "magenta" },
  I: { initial: "I", hue: "clay" },
  N: { initial: "N", hue: "azure" },
  V: { initial: "V", hue: "rose" },
  J: { initial: "J", hue: "lime" },
  G: { initial: "G", hue: "violet" },
} satisfies Record<string, Person>;

const picks: { c: Colour; icon: IconName; title: string; when: string; crew: Person[]; more?: number; going: string; where: string }[] = [
  { c: "sun", icon: "footprints", title: "Sunrise run by the beach", when: "Today, meet 6:15 · run 6:30–7:30 AM", crew: [P.M, P.A, P.Pr, P.K], going: "4 going", where: "~2 km" },
  { c: "grass", icon: "feather", title: "Badminton doubles", when: "Today, meet 6:50 · play 7:00–9:00 PM", crew: [P.R, P.D], going: "2 going", where: "~4 km" },
  { c: "lav", icon: "book-open", title: "Book swap in the park", when: "Sat, meet 10:20 · 10:30 AM–12:30 PM", crew: [P.S, P.I, P.N], going: "5 going", where: "~3 km" },
  { c: "sky", icon: "bike", title: "Sunday ride along the coast", when: "Sun, meet 5:15 · ride 5:30–8:00 AM", crew: [P.A, P.V, P.J, P.M], more: 3, going: "7 going", where: "~6 km" },
];

function HappeningScreen() {
  return (
    <>
        <div className="sbar">
          <span>7:42</span>
          <i />
        </div>
        <div className="appbar">
          <b>Happening</b>
          <Icon name="map" />
        </div>
        <div className="hp-top">
          <span className="on">
            For You <Icon name="chevron-down" />
          </span>
          <span>
            <Icon name="footprints" /> Running
          </span>
          <span>
            <Icon name="coffee" /> Coffee
          </span>
          <span>
            <Icon name="bike" /> Cycling
          </span>
        </div>
        <div className="hp-around">
          <b>Around you</b> · Chennai
        </div>
        <div className="picks">
          {picks.map((p) => (
            <div key={p.title} className={`pick c-${p.c}`}>
              <span className="cv">
                <Icon name={p.icon} />
              </span>
              <div>
                <b>{p.title}</b>
                <small>{p.when}</small>
                <div className="row">
                  <span className="crew">
                    {p.crew.map((c, i) => (
                      <span key={i} className={`av p-${c.hue}`}>
                        {c.initial}
                      </span>
                    ))}
                    {p.more ? <span className="more">+{p.more}</span> : null}
                  </span>
                  <span className="going">{p.going}</span>
                  <span className="km">{p.where}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="tabbar">
          {(
            [
              ["house", "Home"],
              ["compass", "Happening"],
              ["trophy", "Track"],
              ["message-square", "Chat"],
              ["circle-user", "Profile"],
            ] as [IconName, string][]
          ).map(([icon, label]) => (
            <span key={label} className={label === "Happening" ? "on" : undefined}>
              <Icon name={icon} />
              {label}
            </span>
          ))}
        </div>
    </>
  );
}

export function Phone() {
  return <div className="phone" aria-hidden="true"><div className="screen"><HappeningScreen /></div></div>;
}

const bar = (title: string) => (
  <>
    <div className="sbar"><span>7:42</span><i /></div>
    <div className="appbar"><b>{title}</b></div>
  </>
);
const run = <span className="mini"><span className="cv c-sun"><Icon name="footprints" /></span><span><b>Sunrise run by the beach</b><small>Today, 6:30 AM</small></span></span>;

/** The phone at each of the three steps on the Happenous page: find, show up, keep going. */
export const stepScreens = [
  <HappeningScreen key="find" />,
  <Fragment key="here">
    {bar("Check in")}
    <div className="flex flex-1 flex-col gap-4 px-4 pt-3">
      {run}
      <p className="text-[12.5px] leading-[18px] text-[var(--n-500)]">Type the six characters under the Host&rsquo;s code.</p>
      <div className="flex justify-between">{[..."K7PQ4X"].map((ch) => <span key={ch} className="ci-ch !h-[50px] !w-[38px] !text-[20px]">{ch}</span>)}</div>
      <span className="pillbtn justify-center !py-3"><Icon name="check" /> Checked in</span>
      <span className="mini"><Crew people={[P.M, P.A, P.Pr, P.K]} /><b>4 of 5 here</b></span>
    </div>
  </Fragment>,
  <Fragment key="after">
    {bar("How was it?")}
    <div className="flex flex-1 flex-col gap-4 px-4 pt-3">
      {run}
      <div className="checks !gap-3 !py-4">{["Turned up on time", "Was who they said they were", "Good to be around"].map((t) => <span key={t}><Icon name="check" /> {t}</span>)}</div>
      <span className="mini"><Crew people={[P.M, P.A]} /><span><b>Go again together?</b><small>Add each other as Buddies</small></span></span>
    </div>
  </Fragment>,
];

/* ================================================================ small product pieces */

export type ActivityExample = {
  c: Colour;
  icon: IconName;
  category: string;
  when: string;
  title: string;
  where: string;
  crew: Person[];
  more?: number;
  state: string;
  calm?: boolean;
};

export function ActivityCard({ a }: { a: ActivityExample }) {
  return (
    <article className={`act c-${a.c}`}>
      <div className="act-img">
        <Icon name={a.icon} />
        <span className="tag">
          <Icon name={a.icon} /> {a.category}
        </span>
        <span className="act-when">{a.when}</span>
      </div>
      <div className="act-body">
        <h3>{a.title}</h3>
        <p className="act-meta">
          <Icon name="map-pin" /> {a.where}
        </p>
        <div className="act-foot">
          <Crew people={a.crew} more={a.more} />
          <span className={`state${a.calm ? " calm" : ""}`}>{a.state}</span>
        </div>
      </div>
    </article>
  );
}

/** The drawings the tiles can hold. Each is a piece of a real screen, with example people. */
export type Scene = "activity" | "area" | "code" | "find" | "join" | "here" | "review" | "point" | "block" | "number" | "age";

const sunrise: ActivityExample = {
  c: "sun",
  icon: "footprints",
  category: "Running",
  when: "Today · 6:30 AM",
  title: "Sunrise run",
  where: "Besant Nagar",
  crew: [P.M, P.A, P.Pr, P.K],
  state: "4 going",
};

function SceneArt({ scene }: { scene: Scene }) {
  switch (scene) {
    case "activity":
      return <ActivityCard a={sunrise} />;
    case "area":
      return (
        <>
          <span className="mapbg" />
          <span className="area2" />
          <span className="cap">Besant Nagar · about 3 km</span>
        </>
      );
    case "point":
      return (
        <>
          <span className="mapbg" />
          <span className="mpin" />
          <span className="cap">Entrance to the park · Crew only</span>
        </>
      );
    case "code":
      return (
        <div className="stack-v">
          <div className="ci-code" style={{ margin: 0 }}>
            {["K", "7", "P"].map((ch) => (
              <span key={ch} className="ci-ch">
                {ch}
              </span>
            ))}
            <span className="ci-sep">·</span>
            {["Q", "4", "X"].map((ch) => (
              <span key={ch} className="ci-ch">
                {ch}
              </span>
            ))}
          </div>
          <span className="mini">
            <Crew people={[P.M, P.A, P.Pr, P.K]} />
            <b>4 of 5 here</b>
          </span>
        </div>
      );
    case "find":
      return (
        <div className="mini">
          <span className="cv c-sun">
            <Icon name="footprints" />
          </span>
          <div>
            <b>Sunrise run</b>
            <small>Today · 6:30 AM · ~2 km</small>
          </div>
        </div>
      );
    case "join":
      return (
        <div className="stack-v">
          <span className="pillbtn">Request to join</span>
          <span className="mini">
            <Crew people={[P.M, P.A, P.Pr]} />
            <b>Priya is in the Crew.</b>
          </span>
        </div>
      );
    case "here":
      return (
        <div className="stack-v">
          <span className="mini">
            <Crew people={[P.M, P.A, P.Pr, P.K]} />
            <b>4 of 5 here</b>
          </span>
          <span className="flex flex-wrap justify-center gap-2">
            <span className="pillbtn ghost">Running late</span>
            <span className="pillbtn ghost">Can&rsquo;t find the group</span>
          </span>
        </div>
      );
    case "review":
      return (
        <div className="checks">
          {["Turned up on time", "Was who they said they were", "Good to be around"].map((t) => (
            <span key={t}>
              <Icon name="check" /> {t}
            </span>
          ))}
        </div>
      );
    case "block":
      return (
        <>
          <span className="avs">
            <span className="av lg p-violet">M</span>
            <span className="av lg p-clay">?</span>
          </span>
          <span className="cut" />
          <Icon name="x" className="icon xmark" />
        </>
      );
    case "number":
      return (
        <>
          <span className="flow3">
            <span>
              <Icon name="phone-off" />
            </span>
            <em />
            <span>
              <Icon name="siren" />
            </span>
          </span>
          <span className="cap">Call 112 first</span>
        </>
      );
    case "age":
      return (
        <div className="mini">
          <span className="cv c-lav">
            <Icon name="circle-user" />
          </span>
          <div>
            <b>18 and over</b>
            <small>Date of birth, asked once</small>
          </div>
        </div>
      );
  }
}

/** A coloured stage holding one drawn piece of the product, in place of a photograph. */
export function SceneTile({ scene, colour, size = "md", label }: { scene: Scene; colour?: Colour; size?: "md" | "sm"; label: string }) {
  const plain = !colour;
  return (
    <div className={`hx-vis${size === "sm" ? " sm" : ""}${plain ? " plain" : ` c-${colour}`}`} role="img" aria-label={label}>
      <SceneArt scene={scene} />
    </div>
  );
}

/* ================================================================ sections */

export type TileItem = { title: string; body: string; scene: Scene; colour?: Colour; label: string };

/** Three (or four) tiles on the thirds, each a drawn scene with a title and a line under it. */
export type HappeningContent = {
  label: string;
  title: Headline;
  lead: string;
  points: string[];
  examples: ActivityExample[];
  categories: { c: Colour; icon: IconName; name: string }[];
  more: string;
  note: string;
};

export type CheckInContent = {
  label: string;
  title: Headline;
  lead: string;
  facts: { icon: IconName; title: string; body: string }[];
  limit: { strong: string; body: string };
  figure: string;
  under: string;
};

/** Checking in, drawn: the Host's code, entered, and the Crew who are here. */
export function CheckInDemo({ label }: { label: string }) {
  return (
    <Hx>
        <div className="ci-demo" role="img" aria-label={label}>
          <div className="ci-card" aria-hidden="true">
            <h3>Check in</h3>
            <p>Scan the Host&rsquo;s QR, or type the six characters under it.</p>
            <div className="ci-code">
              {["K", "7", "P"].map((ch) => (
                <span key={ch} className="ci-ch">
                  {ch}
                </span>
              ))}
              <span className="ci-sep">·</span>
              {["Q", "4", "X"].map((ch) => (
                <span key={ch} className="ci-ch">
                  {ch}
                </span>
              ))}
            </div>
            <div className="ci-btn">
              <Icon name="check" /> Checked in
            </div>
            <div className="ci-ok">
              <span className="ci-disc">
                <Icon name="check" />
              </span>
              <div>
                <b>You&rsquo;re checked in</b>
                <small>It counts. Have a good one.</small>
              </div>
            </div>
          </div>
          <div className="ci-crew" aria-hidden="true">
            <div className="who">
              {[P.A, P.Pr, P.K, P.R, P.G].map((p, i) => (
                <span key={i}>
                  <span className={`av p-${p.hue}`}>{p.initial}</span>
                  <span className="tick">
                    <Icon name="check" />
                  </span>
                </span>
              ))}
            </div>
            <div className="count">
              <b>5 of 5</b>here
            </div>
          </div>
          </div>
    </Hx>
  );
}

export type HostContent = { label: string; title: Headline; lead: string; points: string[]; figure: string };

const hostBubbles: { c: Colour; icon: IconName; label: string; style: CSSProperties; hide?: boolean }[] = [
  { c: "peach", icon: "coffee", label: "Coffee", style: { left: "8%", top: "6%" } },
  { c: "grass", icon: "feather", label: "Badminton", style: { right: "6%", top: "8%" } },
  { c: "sky", icon: "bike", label: "Cycling", style: { left: "2%", top: "40%" }, hide: true },
  { c: "blush", icon: "palette", label: "Pottery", style: { right: "2%", top: "38%" }, hide: true },
  { c: "mint", icon: "camera", label: "Photo walk", style: { left: "6%", bottom: "6%" } },
  { c: "lav", icon: "book-open", label: "Books", style: { right: "8%", bottom: "6%" } },
];

/** The Host's first step, drawn. */
export function HostDemo({ label }: { label: string }) {
  return (
    <Hx>
      <div className="hs-stage">
        <ul className="hs-bubs" aria-hidden="true">
          {hostBubbles.map((b) => (
            <li key={b.label} style={b.style} className={b.hide ? "hide-sm" : undefined}>
              <span className={`bub c-${b.c}`}>
                <span className="ic3">
                  <Icon name={b.icon} />
                </span>
                {b.label}
              </span>
            </li>
          ))}
        </ul>
        <div className="composer" role="img" aria-label={label}>
          <div className="top" aria-hidden="true">
            <b>Host something</b>
            <span>1 of 3</span>
          </div>
          <div className="bar3" aria-hidden="true">
            <span className="on" />
            <span />
            <span />
          </div>
          <p className="ask" aria-hidden="true">What are you doing?</p>
          <span className="lbl2" aria-hidden="true">
            Pick one
          </span>
          <div className="opts2" aria-hidden="true">
            <span>
              <Icon name="footprints" /> Running
            </span>
            <span className="on">
              <Icon name="bike" /> Cycling
            </span>
            <span>
              <Icon name="feather" /> Badminton
            </span>
            <span>
              <Icon name="coffee" /> Coffee
            </span>
          </div>
          <span className="lbl2" aria-hidden="true">
            Call it
          </span>
          <div className="field" aria-hidden="true">
            Sunday ride along the coast
            <span className="caret" />
          </div>
          <div className="next" aria-hidden="true">
            Next
          </div>
        </div>
      </div>
    </Hx>
  );
}

export type CloseContent = { quiet: string; loud: Headline; title: string; body: string; href: string; action: string };


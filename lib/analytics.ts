/**
 * Google Analytics, only after a visitor says yes (owner, 2027-01-01). Without NEXT_PUBLIC_GA_ID nothing here runs and no
 * question is asked. Never send what someone types: no names, addresses or messages. See wiki/seo/measurement.md.
 */
export const GA_ID = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? "") ? process.env.NEXT_PUBLIC_GA_ID! : "";

export type Choice = "yes" | "no";
const KEY = "cosmonus-analytics";
const CHANGED = "cosmonus-analytics-changed";

type Tagged = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void } & Record<`ga-disable-${string}`, boolean>;
const tagged = () => window as unknown as Tagged;

/** Used when the browser will not store anything: the answer then lasts until the page is reloaded. */
let held: Choice | null = null;

export function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(KEY);
    return v === "yes" || v === "no" ? v : held;
  } catch {
    return held;
  }
}

/** Null asks again. Anything but yes stops counting at once and removes Google's cookies. */
export function saveChoice(v: Choice | null) {
  held = v;
  try {
    if (v) localStorage.setItem(KEY, v);
    else localStorage.removeItem(KEY);
  } catch {
    // Private windows may refuse storage; `held` covers this visit.
  }
  tagged()[`ga-disable-${GA_ID}`] = v !== "yes";
  if (v !== "yes") {
    const host = location.hostname.replace(/^www\./, "");
    for (const c of document.cookie.split(";")) {
      const name = c.split("=")[0].trim();
      if (!/^_ga(_|$)/.test(name)) continue;
      for (const domain of ["", `; domain=${location.hostname}`, `; domain=.${host}`]) document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function onChoice(run: () => void) {
  window.addEventListener(CHANGED, run);
  window.addEventListener("storage", run);
  return () => {
    window.removeEventListener(CHANGED, run);
    window.removeEventListener("storage", run);
  };
}

/** Loads Google's script once. Advertising features stay off. */
export function startAnalytics() {
  const w = tagged();
  w[`ga-disable-${GA_ID}`] = false;
  if (w.gtag) return;
  w.dataLayer = [];
  // Google's script reads the `arguments` object itself, not an array.
  w.gtag = function () {
    w.dataLayer!.push(arguments);
  };
  w.gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
  w.gtag("js", new Date());
  w.gtag("config", GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(s);
}

/** Counts something that happened, if the visitor agreed. */
export function track(event: string, details: Record<string, string> = {}) {
  if (GA_ID && readChoice() === "yes") tagged().gtag?.("event", event, details);
}

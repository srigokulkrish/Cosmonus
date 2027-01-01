/** The site's two looks. Dark is the one everybody starts on; a visitor's own choice is kept in their browser and nowhere else. */
export type Theme = "dark" | "light";
const KEY = "cosmonus-theme";
const CHANGED = "cosmonus-theme-changed";
/** The page colour of each, for the browser's own bar. The same values as --color-bg in globals.css. */
const GROUND: Record<Theme, string> = { dark: "#080808", light: "#f7f7f7" };

/**
 * Runs in <body> before anything is painted, so a light page never flashes dark first. It also makes the theme-color tag: one from
 * Next's `viewport` is written again when its content has changed, and the browser's bar would go back to dark.
 */
export const themeScript = `{let t="dark";try{if(localStorage.getItem("${KEY}")==="light")t="light"}catch(e){}if(t==="light")document.documentElement.dataset.theme=t;const m=document.createElement("meta");m.name="theme-color";m.content=t==="light"?"${GROUND.light}":"${GROUND.dark}";document.head.append(m)}`;

export const readTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

function put(theme: Theme) {
  if (theme === "light") document.documentElement.dataset.theme = "light";
  else delete document.documentElement.dataset.theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", GROUND[theme]);
  window.dispatchEvent(new Event(CHANGED));
}

export function saveTheme(theme: Theme) {
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Private windows may refuse storage; the choice then lasts until the page is reloaded.
  }
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || !document.startViewTransition) put(theme);
  else document.startViewTransition(() => put(theme));
}

/** Tells of a change here or in another tab. */
export function watchTheme(tell: () => void) {
  const other = (e: StorageEvent) => { if (e.key === KEY) put(e.newValue === "light" ? "light" : "dark"); };
  window.addEventListener(CHANGED, tell);
  window.addEventListener("storage", other);
  return () => {
    window.removeEventListener(CHANGED, tell);
    window.removeEventListener("storage", other);
  };
}

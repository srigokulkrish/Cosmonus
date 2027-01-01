"use client";

import { useSyncExternalStore } from "react";
import { readTheme, saveTheme, watchTheme } from "@/lib/theme";

/** Changes the whole site between dark and light. With `words` it is a line of text, otherwise a round button. */
export function ThemeButton({ words = false, className = "" }: { words?: boolean; className?: string }) {
  const theme = useSyncExternalStore(watchTheme, readTheme, () => "dark" as const);
  const next = theme === "dark" ? "light" : "dark";
  const say = `Switch to ${next} mode`;
  const change = () => saveTheme(next);
  if (words) return <button type="button" onClick={change} className={`cursor-pointer ${className}`}>{say}</button>;
  return (
    <button type="button" onClick={change} aria-label={say} title={say} className={`flex size-11 shrink-0 items-center justify-center rounded-full text-dim transition-colors duration-200 hover:text-fg ${className}`}>
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {theme === "dark" ? (
          <><circle cx="10" cy="10" r="3.6" /><path d="M10 1.8v1.8M10 16.4v1.8M1.8 10h1.8M16.4 10h1.8M4.2 4.2l1.3 1.3M14.5 14.5l1.3 1.3M15.8 4.2l-1.3 1.3M5.5 14.5l-1.3 1.3" /></>
        ) : (
          <path d="M16.8 11.9A7.2 7.2 0 0 1 8.1 3.2a7.2 7.2 0 1 0 8.7 8.7Z" />
        )}
      </svg>
    </button>
  );
}

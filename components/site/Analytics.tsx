"use client";

import Link from "next/link";
import { useEffect, useSyncExternalStore } from "react";
import { buttonClass } from "@/components/ui/Button";
import { GA_ID, onChoice, readChoice, saveChoice, startAnalytics, track } from "@/lib/analytics";

/** A press on a link to one of our products, or to our address. */
function onPress(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  if (a.protocol === "mailto:") return track("email_click", { page: location.pathname });
  const product = a.hostname.endsWith("stayonmap.com") ? "StayOnMap" : a.hostname === "play.google.com" && a.search.includes("com.happenous.app") ? "Happenous" : null;
  if (!product) return;
  const placement = a.href.match(/utm_campaign(?:=|%3D)([\w-]+)/)?.[1] ?? "unknown";
  track("product_click", { product, placement });
}

/** Asks once, with both answers equally easy, in a strip thin enough to leave every headline clear on a wide screen, and starts Google Analytics only on yes. */
export function Analytics() {
  // "wait" on the server and while the page wakes, so the question never flashes at someone who has answered.
  const choice = useSyncExternalStore(onChoice, () => readChoice() ?? "ask", () => "wait");

  useEffect(() => {
    if (!GA_ID || choice !== "yes") return;
    startAnalytics();
    document.addEventListener("click", onPress);
    return () => document.removeEventListener("click", onPress);
  }, [choice]);

  if (!GA_ID || choice !== "ask") return null;
  return (
    <section aria-label="Analytics cookies" className="fade-in fixed inset-x-3 bottom-3 z-40 flex flex-col gap-4 rounded-[14px] border border-edge bg-bg-2 p-5 lg:inset-x-0 lg:bottom-0 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:px-[clamp(20px,4vw,60px)] lg:py-2">
      <p className="t-small">
        May we use Google Analytics cookies to see what people read and how they found us?{" "}
        <Link href="/privacy#analytics" className="link">How we use them</Link>
      </p>
      <div className="grid shrink-0 grid-cols-2 gap-3">
        <button type="button" onClick={() => saveChoice("no")} className={buttonClass("secondary")}>Decline</button>
        <button type="button" onClick={() => saveChoice("yes")} className={buttonClass("secondary")}>Allow</button>
      </div>
    </section>
  );
}

/** Lets someone change their answer. Shown in the footer and on the privacy page. */
export function CookieChoice({ className = "" }: { className?: string }) {
  if (!GA_ID) return null;
  return <button type="button" onClick={() => saveChoice(null)} className={`cursor-pointer ${className}`}>Cookie choices</button>;
}

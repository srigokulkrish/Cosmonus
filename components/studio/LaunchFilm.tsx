"use client";

import { useEffect, useRef, useState } from "react";
import { Film } from "@/components/ui/Film";

/** The launch film on a phone, and its story beside it: each line jumps to its moment, and lights up when the film gets there. */
export function LaunchFilm({ src, poster, label, title, body, chapters }: { src: string; poster: string; label: string; title: string; body: string; chapters: { at: number; name: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(0);

  useEffect(() => {
    const v = ref.current?.querySelector("video");
    if (!v) return;
    const tick = () => setNow(chapters.findLastIndex((c) => v.currentTime >= c.at - 0.1));
    v.addEventListener("timeupdate", tick);
    return () => v.removeEventListener("timeupdate", tick);
  }, [chapters]);

  const jump = (i: number) => {
    const v = ref.current?.querySelector("video");
    if (!v) return;
    const go = () => { v.currentTime = chapters[i].at; };
    if (v.readyState) go();
    else v.addEventListener("loadedmetadata", go, { once: true });
    setNow(i);
  };

  return (
    <div className="shell grid12 items-center gap-y-12 py-[clamp(48px,6vw,96px)]">
      <div ref={ref} className="flex justify-center lg:col-span-5">
        <Film src={src} poster={poster} label={label} className="aspect-[9/16] w-[min(100%,330px)] rounded-[46px] border-[10px] border-black !bg-white" />
      </div>
      <div className="flex flex-col gap-8 lg:col-span-7">
        <h2 className="t-h1">{title}</h2>
        <p className="t-lead max-w-[38rem]">{body}</p>
        <ol className="m-0 max-w-[38rem] list-none border-b border-black/25 p-0">
          {chapters.map((c, i) => (
            <li key={c.at} className="border-t border-black/25">
              <button type="button" onClick={() => jump(i)} aria-current={now === i || undefined} className="group flex min-h-12 w-full items-center gap-5 text-left text-[17px] focus-visible:outline-black aria-[current]:font-medium">
                <span className="w-10 tabular-nums">0:{String(c.at).padStart(2, "0")}</span>
                <span className="transition-transform duration-200 ease-out group-hover:translate-x-1.5">{c.name}</span>
                <span aria-hidden="true" className={`ml-auto size-2.5 rounded-full bg-black transition-[scale] duration-200 ${now === i ? "" : "scale-0"}`} />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

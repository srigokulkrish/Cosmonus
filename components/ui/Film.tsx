"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Films with no AV1 copy, because no better original exists. Every other `x.mp4` has an `x.av1.mp4` beside it. */
const H264_ONLY = new Set(["/media/company/banner.mp4"]);

/**
 * A muted, looping film that fills its box. It is requested only when near the screen (never under Save-Data or on 2G),
 * plays only while visible, and always has a pause button. Under reduced motion it waits for a press on play.
 * `zoom` crops letterbox bars and marks recorded into some source files.
 */
export function Film({
  src,
  poster,
  label,
  mono = false,
  zoom,
  fit = "cover",
  className = "",
  first = false,
  button = "right-3 bottom-3",
}: {
  src: string;
  poster?: string;
  /** What it shows, for people who cannot see it. */
  label: string;
  mono?: boolean;
  zoom?: number;
  fit?: "cover" | "contain";
  className?: string;
  first?: boolean;
  /** Where the pause button sits. */
  button?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const net = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const frugal = !!net?.saveData || /2g$/.test(net?.effectiveType ?? "");
    if (frugal) held.current = true;
    const soon = new IntersectionObserver(([e]) => e.isIntersecting && !frugal && setNear(true), { rootMargin: "400px 0px" });
    const seen = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) v.pause();
        else if (!held.current) void v.play().catch(() => {});
      },
      { threshold: 0.2 },
    );
    soon.observe(v);
    seen.observe(v);
    return () => {
      soon.disconnect();
      seen.disconnect();
    };
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) {
      setNear(true);
      // The source may only just have been attached.
      requestAnimationFrame(() => void v.play().catch(() => {}));
    } else v.pause();
  };

  const style = zoom ? { transform: `scale(${zoom})` } : undefined;
  const look = `${fit === "cover" ? "object-cover" : "object-contain"} ${mono ? "mono" : ""}`;
  return (
    <div className={`relative overflow-hidden bg-bg-2 ${className}`}>
      {poster && <Image src={poster} alt="" fill sizes="100vw" unoptimized preload={first} className={look} style={style} />}
      <video
        ref={ref}
        aria-label={label}
        role="img"
        muted
        loop
        playsInline
        preload={near ? "auto" : "none"}
        disablePictureInPicture
        onLoadedData={() => {
          setReady(true);
          const v = ref.current;
          if (v && !held.current && v.getBoundingClientRect().top < window.innerHeight) void v.play().catch(() => {});
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${look} ${ready ? "opacity-100" : "opacity-0"}`}
        style={style}
      >
        {/* AV1 first: nearer the original at a third of the size. H.264 for browsers without it. */}
        {near && !H264_ONLY.has(src) && <source src={src.replace(/\.mp4$/, ".av1.mp4")} type='video/mp4; codecs="av01.0.09M.10"' />}
        {near && <source src={src} type="video/mp4" />}
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} film: ${label}`}
        className={`absolute ${button} z-10 flex size-11 items-center justify-center rounded-full bg-black/55 text-white transition-colors duration-200 hover:bg-black`}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
          <path d={playing ? "M3 2h3v10H3zM8 2h3v10H8z" : "M3.5 1.5v11l8.5-5.5z"} />
        </svg>
      </button>
    </div>
  );
}

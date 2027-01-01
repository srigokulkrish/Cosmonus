"use client";

import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";

/**
 * A photograph that arrives out of focus and then locks on, with the subject at its centre. Under a mouse the visitor pulls
 * the focus: sharp around the pointer, soft elsewhere. Without script or with reduced motion it is simply sharp.
 */
export function FocusPull({ src, alt, sizes, className = "" }: { src: string; alt: string; sizes: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.6) return;
    el.dataset.focus = "out";
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      el.dataset.focus = "in";
      seen.disconnect();
    }, { threshold: 0.5 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      delete el.dataset.focus;
    };
  }, []);

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = el.getBoundingClientRect();
    el.style.setProperty("--fx", `${e.clientX - b.left}px`);
    el.style.setProperty("--fy", `${e.clientY - b.top}px`);
    el.dataset.focus = "pull";
  };
  const leave = () => {
    const el = ref.current;
    if (!el || el.dataset.focus !== "pull") return;
    el.style.removeProperty("--fx");
    el.style.removeProperty("--fy");
    el.dataset.focus = "in";
  };

  return (
    <div ref={ref} onPointerMove={move} onPointerLeave={leave} className={`focus-pull overflow-hidden ${className}`}>
      <Image src={src} alt="" fill sizes="20vw" className="soft object-cover" />
      <div className="sharp absolute inset-0"><Image src={src} alt={alt} fill quality={85} sizes={sizes} className="object-cover" /></div>
      <span aria-hidden="true" className="brackets"><i /><i /><i /><i /></span>
    </div>
  );
}

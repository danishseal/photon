"use client";

import { useEffect } from "react";

/**
 * The colour bands behind the closing call-to-action tip up into place as the
 * section scrolls in: rotateX 90deg -> 0, 170px -> 0, opacity 0.5 -> 1, while
 * the heading fades in. Progress runs from "section top hits the bottom of the
 * viewport" to "section bottom hits the bottom of the viewport".
 */
export function CtaBands() {
  useEffect(() => {
    const cta = document.querySelector<HTMLElement>("#cta");
    if (!cta) return;
    const bands = Array.from(cta.querySelectorAll<HTMLElement>("[data-cta-band]"));
    const title = cta.querySelector<HTMLElement>("[data-cta-title]");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const r = cta.getBoundingClientRect();
      const p = Math.min(Math.max((window.innerHeight - r.top) / r.height, 0), 1);
      for (const band of bands) {
        band.style.opacity = String(0.5 + 0.5 * p);
        band.style.transform = p === 1 ? "none" : `translateY(${170 * (1 - p)}px) rotateX(${90 * (1 - p)}deg)`;
      }
      if (title) title.style.opacity = String(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}

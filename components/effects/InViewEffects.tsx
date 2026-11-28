"use client";

import { useEffect } from "react";
import { animate, inView } from "motion";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Entrance animations for elements marked with `data-inview`:
 *  - "rise": feature tiles spring up from 40px below at 90% scale
 *  - "zoom": the dashboard screenshot settles from 200px below at 120% scale
 *  - "bar":  latency bars wipe in from the left (longer bars take longer)
 * They replay each time the element re-enters the viewport, like the original.
 */
export function InViewEffects() {
  useEffect(() => {
    if (reduced()) return;
    const stops: (() => void)[] = [];

    document.querySelectorAll<HTMLElement>('[data-inview="rise"]').forEach((el) => {
      el.style.opacity = "0";
      stops.push(
        inView(el, () => {
          animate(el, { opacity: [0, 1], y: [40, 0], scale: [0.9, 1] }, { type: "spring", duration: 0.9, bounce: 0 });
          return () => {
            el.style.opacity = "0";
          };
        }),
      );
    });

    document.querySelectorAll<HTMLElement>('[data-inview="zoom"]').forEach((el) => {
      el.style.opacity = "0";
      stops.push(
        inView(el, () => {
          animate(el, { opacity: [0, 1], y: [200, 0], scale: [1.2, 1] }, { type: "spring", duration: 1.3, bounce: 0 });
          return () => {
            el.style.opacity = "0";
          };
        }),
      );
    });

    const barDurations = [0.9, 1.2, 1.3];
    document.querySelectorAll<HTMLElement>("[data-inview-bars]").forEach((group) => {
      const bars = Array.from(group.querySelectorAll<HTMLElement>('[data-inview="bar"]'));
      stops.push(
        inView(group, () => {
          bars.forEach((bar, i) => {
            animate(bar, { x: ["-100%", "0%"] }, { type: "spring", duration: barDurations[i % 3], bounce: 0 });
          });
        }),
      );
    });

    return () => stops.forEach((stop) => stop());
  }, []);

  return null;
}

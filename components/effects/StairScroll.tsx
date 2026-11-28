"use client";

import { useEffect } from "react";
import { LINE_FRAMES, STAIR_FRAMES } from "@/lib/stair-frames";

const CARD_NEED = 706;
const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);

/** Linear interpolation into a table whose first column is the scroll position. */
function sample(table: readonly (readonly number[])[], y: number, col: number) {
  if (y <= table[0][0]) return table[0][col];
  const last = table[table.length - 1];
  if (y >= last[0]) return last[col];
  const step = table[1][0] - table[0][0];
  const i = Math.min(Math.floor((y - table[0][0]) / step), table.length - 2);
  const t = (y - table[i][0]) / (table[i + 1][0] - table[i][0]);
  return table[i][col] + (table[i + 1][col] - table[i][col]) * t;
}

/**
 * Drives the hero while scrolling:
 *  - the card "staircase" collapses into a thin spectrum line (CSS variables
 *    on [data-stair], read by .stair-card in photon.css);
 *  - the spectrum bar under the header fades in as the staircase docks;
 *  - the product card below either stays pinned (tall viewports) or flows
 *    naturally, and its bottom edge fades to black as it leaves.
 */
export function StairScroll() {
  useEffect(() => {
    const seq = document.querySelector<HTMLElement>('[data-stair="sequence"]');
    const bar = document.querySelector<HTMLElement>("#gra-imsg");
    const spacer = document.querySelector<HTMLElement>("#channel");
    const end = document.querySelector<HTMLElement>("[data-hero-end]");
    const panel = document.querySelector<HTMLElement>("#gradient");
    const fade = document.querySelector<HTMLElement>("[data-backdrop-fade]");
    if (!seq || !bar || !spacer || !end || !panel || !fade) return;

    // The product card needs CARD_NEED px of height plus 100px of padding.
    // It is pinned only on desktop-width viewports tall enough to show it whole;
    // otherwise it flows with the page ("natural").
    let pinned = true;
    const measure = () => {
      pinned = window.innerWidth >= 1200 && window.innerHeight >= CARD_NEED + 100;
      if (pinned) panel.style.setProperty("--card-need", `${CARD_NEED}px`);
      else panel.style.removeProperty("--card-need");
      end.dataset.cardFit = pinned ? "pinned" : "natural";
      update();
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const set = (name: string, col: number) => seq.style.setProperty(name, sample(STAIR_FRAMES, y, col).toFixed(3));
      set("--dx", 1);
      set("--dy", 2);
      set("--cw", 3);
      set("--ch", 4);
      seq.style.setProperty("--line", pinned ? (y >= vh * 2.45 ? "1" : "0") : sample(LINE_FRAMES, y, 1).toFixed(3));

      // Spectrum bar: fades in while the spacer above it scrolls past the top.
      const s = spacer.getBoundingClientRect();
      bar.style.opacity = String(clamp01(-s.top / s.height));

      // Bottom fade on the product card.
      const e = end.getBoundingClientRect();
      const progress = pinned ? (vh * 1.5 - e.bottom) / (vh * 0.5) : (vh * 0.85 - e.bottom) / (vh * 0.35);
      fade.style.opacity = String(clamp01(progress));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
    };
  }, []);

  return null;
}

"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

type Props = {
  /** Pixels per second. Negative values scroll left-to-right. */
  speed?: number;
  gap: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

/**
 * Infinite horizontal ticker. The children are rendered twice and the track
 * slides by exactly one copy's width (plus the gap) so the loop is seamless.
 */
export function Marquee({ speed = 40, gap, className, style, children }: Props) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let anim: Animation | undefined;

    const start = () => {
      anim?.cancel();
      const first = el.firstElementChild as HTMLElement;
      const distance = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
      if (!distance) return;
      const frames = [{ transform: "translateX(0px)" }, { transform: `translateX(${-distance}px)` }];
      anim = el.animate(speed < 0 ? frames.reverse() : frames, {
        duration: (distance / Math.abs(speed)) * 1000,
        iterations: Infinity,
        easing: "linear",
      });
    };

    start();
    // Logo widths change once images load or the viewport resizes.
    const ro = new ResizeObserver(start);
    ro.observe(el.firstElementChild!);
    return () => {
      ro.disconnect();
      anim?.cancel();
    };
  }, [speed]);

  const row: CSSProperties = { display: "flex", flexDirection: "row", gap, flexShrink: 0 };
  return (
    <div className={className} style={{ overflow: "hidden", display: "flex", ...style }}>
      <div ref={track} style={row}>
        <div style={row}>{children}</div>
        <div style={row} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

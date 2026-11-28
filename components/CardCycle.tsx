"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type Props = {
  states: ReactNode[];
  /** Which state to show at each step; defaults to 0, 1, 2, ... */
  sequence?: number[];
  /** Milliseconds per step. */
  interval?: number;
};

/**
 * Cycles through full-card visual states with a short cross-fade (the
 * incoming state also rises 10px into place). Only runs while on screen.
 */
export function CardCycle({ states, sequence, interval = 2000 }: Props) {
  const order = sequence ?? states.map((_, i) => i);
  const [step, setStep] = useState(0);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      clearInterval(timer);
      if (!entry.isIntersecting) return;
      timer = setInterval(() => {
        setStep((s) => s + 1);
      }, interval);
    });
    io.observe(root.current!);
    return () => {
      io.disconnect();
      clearInterval(timer);
    };
  }, [interval, order.length]);

  const active = order[step % order.length];
  return (
    <div ref={root} className="absolute inset-0">
      {states.map((state, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-[opacity,transform] duration-500 ease-out"
          aria-hidden={i !== active}
          style={{
            opacity: i === active ? 1 : 0,
            transform: i === active ? "none" : "translateY(10px)",
            pointerEvents: i === active ? undefined : "none",
          }}
        >
          {state}
        </div>
      ))}
    </div>
  );
}

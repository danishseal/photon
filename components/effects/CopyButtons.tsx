"use client";

import { useEffect } from "react";

// What the hero's "Copy Agent Instruction" button puts on the clipboard.
// The original's exact text isn't visible in the page, so this is a stand-in.
const AGENT_INSTRUCTION =
  "Read the Photon docs at https://photon.codes/docs and help me connect my agent to iMessage, WhatsApp and Telegram with the Spectrum SDK.";

/** Wires up the page's copy buttons: the hero instruction and the code sample. */
export function CopyButtons() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const button = (e.target as HTMLElement).closest<HTMLElement>('button[aria-label="Copy"]');
      if (!button) return;
      const code = button.closest("#gradient")?.querySelector("pre");
      const text = code ? code.textContent ?? "" : AGENT_INSTRUCTION;
      navigator.clipboard?.writeText(text).then(() => {
        // Brief confirmation flash.
        button.animate([{ opacity: 0.4 }, { opacity: 1 }], { duration: 400 });
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}

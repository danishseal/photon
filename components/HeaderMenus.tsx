"use client";

import { useEffect, useRef, useState } from "react";
import { MobileMenu, ResourcesMenu } from "./sections/menus";

/**
 * Opens the header popups. The header itself is server-rendered; this
 * component finds its two triggers and renders the matching popup:
 *  - "Resources" (desktop): dropdown on hover/focus, closes shortly after the
 *    pointer leaves both the trigger and the panel;
 *  - burger button (mobile): full-screen menu, closed by its X, a link, or Esc.
 */
export function HeaderMenus() {
  const [dropdownLeft, setDropdownLeft] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const keepOpen = () => clearTimeout(closeTimer.current);
  const closeSoon = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setDropdownLeft(null), 150);
  };

  useEffect(() => {
    const trigger = document.querySelector<HTMLElement>("[data-nav-resources]");
    const burger = document.querySelector<HTMLElement>('button[aria-label="Open menu"]');
    const open = () => {
      keepOpen();
      if (trigger) setDropdownLeft(trigger.getBoundingClientRect().left);
    };
    const openMobile = () => setMobileOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDropdownLeft(null);
      setMobileOpen(false);
    };
    trigger?.addEventListener("pointerenter", open);
    trigger?.addEventListener("focus", open);
    trigger?.addEventListener("click", open);
    trigger?.addEventListener("pointerleave", closeSoon);
    burger?.addEventListener("click", openMobile);
    window.addEventListener("keydown", onKey);
    return () => {
      trigger?.removeEventListener("pointerenter", open);
      trigger?.removeEventListener("focus", open);
      trigger?.removeEventListener("click", open);
      trigger?.removeEventListener("pointerleave", closeSoon);
      burger?.removeEventListener("click", openMobile);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // Reflect the open state on the trigger so its label and chevron light up.
  useEffect(() => {
    const trigger = document.querySelector<HTMLElement>("[data-nav-resources]");
    trigger?.toggleAttribute("data-popup-open", dropdownLeft !== null);
    trigger?.setAttribute("aria-expanded", String(dropdownLeft !== null));
  }, [dropdownLeft]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  return (
    <>
      {dropdownLeft !== null && (
        <div
          className="menu-pop fixed top-[64px] z-[11] before:absolute before:inset-x-0 before:top-[-24px] before:h-6 before:content-['']"
          style={{ left: dropdownLeft }}
          onPointerEnter={keepOpen}
          onPointerLeave={closeSoon}
        >
          <ResourcesMenu />
        </div>
      )}
      {mobileOpen && (
        <div
          className="menu-fade"
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a, button[aria-label="Close menu"]')) setMobileOpen(false);
          }}
        >
          {/* Dim and blur the page behind the menu. */}
          <div className="fixed inset-0 z-[5] bg-black/75 backdrop-blur-[24px] min-[970px]:hidden" />
          <MobileMenu />
        </div>
      )}
    </>
  );
}

"use client";

import { useEffect } from "react";

/**
 * Delegated pointer effect (page-level listeners):
 * `.btn-fx` → hover fill grows from / shrinks to the pointer via --fx / --fy
 */
export default function Interactions() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    // Record where the pointer crosses a .btn-fx element's edge (entering or leaving)
    const onCross = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".btn-fx");
      if (!el || el.contains(e.relatedTarget as Node | null)) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${e.clientX - r.left}px`);
      el.style.setProperty("--fy", `${e.clientY - r.top}px`);
    };

    document.addEventListener("pointerover", onCross, { passive: true });
    document.addEventListener("pointerout", onCross, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onCross);
      document.removeEventListener("pointerout", onCross);
    };
  }, []);

  return null;
}

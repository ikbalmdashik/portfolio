"use client";

import { useEffect } from "react";

/**
 * Delegated pointer effects (page-level listeners):
 * - `.panel`       → cursor-tracking border/glow via --px / --py
 * - `.btn-fx`      → hover fill grows from / shrinks to the pointer via --fx / --fy
 */
export default function Interactions() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let frame = 0;
    let last: PointerEvent | null = null;

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target as Element | null;

      const panel = target?.closest?.<HTMLElement>(".panel");
      if (panel) {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--px", `${e.clientX - r.left}px`);
        panel.style.setProperty("--py", `${e.clientY - r.top}px`);
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    // Record where the pointer crosses a .btn-fx element's edge (entering or leaving)
    const onCross = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>(".btn-fx");
      if (!el || el.contains(e.relatedTarget as Node | null)) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--fx", `${e.clientX - r.left}px`);
      el.style.setProperty("--fy", `${e.clientY - r.top}px`);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onCross, { passive: true });
    document.addEventListener("pointerout", onCross, { passive: true });
    return () => {
      document.removeEventListener("pointerover", onCross);
      document.removeEventListener("pointerout", onCross);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}

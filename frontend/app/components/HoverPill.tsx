"use client";

import { useRef, useState } from "react";

/**
 * Wraps a row of links/buttons and slides a pill under whichever direct child is hovered or focused
 * (same look as the navbar pill). Children can be server-rendered; only this wrapper is client-side.
 */
export default function HoverPill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });

  const moveTo = (target: EventTarget | null) => {
    const row = ref.current;
    let el = target instanceof Element ? target : null;
    while (el && el.parentElement !== row) el = el.parentElement;
    if (!row || !(el instanceof HTMLElement) || el.dataset.pill === "skip") return;
    setPill({ left: el.offsetLeft, width: el.offsetWidth, visible: true });
  };
  const hide = () => setPill((p) => ({ ...p, visible: false }));

  return (
    <div
      ref={ref}
      onMouseOver={(e) => moveTo(e.target)}
      onMouseLeave={hide}
      onFocus={(e) => moveTo(e.target)}
      onBlur={hide}
      className={`relative ${className}`}
    >
      <span
        aria-hidden
        data-pill="skip"
        className={`pointer-events-none absolute inset-y-0 rounded-full border border-accent/50 bg-accent/10 transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          pill.visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ left: pill.left, width: pill.width }}
      />
      {children}
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";

/**
 * Vertical timeline whose line lights up as you scroll through it. Exposes the scroll progress (0–1)
 * as `--progress` on the container, and marks every `[data-node]` (and its `[data-row]`) as `.is-lit`
 * while the glowing head of the line is past it — so rows appear as the glow reaches them and
 * collapse again when you scroll back up. Children are server-rendered.
 */
export default function Timeline({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const nodes = Array.from(el.querySelectorAll<HTMLElement>("[data-node]"));
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      // The head of the line follows a point 60% down the viewport
      const head = window.innerHeight * 0.6 - rect.top;
      const progress = Math.min(1, Math.max(0, head / rect.height));
      el.style.setProperty("--progress", progress.toFixed(4));
      nodes.forEach((n) => {
        const top = n.getBoundingClientRect().top - rect.top + n.offsetHeight / 2;
        const lit = top <= head;
        n.classList.toggle("is-lit", lit);
        n.closest("[data-row]")?.classList.toggle("is-lit", lit);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    // Only hide not-yet-reached rows once JS is running, so content is never lost without it
    el.classList.add("timeline--ready");
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={`timeline relative ${className}`}>
      <div className="timeline-track" aria-hidden>
        <div className="timeline-fill" />
        <div className="timeline-head" />
      </div>
      {children}
    </div>
  );
}

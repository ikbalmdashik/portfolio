"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Soft glows that wander slowly through the developer card's lines: the outer edge and the two
 * inner dividers (marked with `data-edge-divider` inside the same parent). The lines form a small
 * network of six segments; whenever a glow reaches a junction it picks its next segment at random.
 *
 * Each glow is the line network revealed through a radial fade around a moving point, so it is
 * brightest in the middle and falls off smoothly. When two glows meet, a firecracker burst goes off.
 * The parent must be `position: relative`; this fills it and draws on its border line.
 */

type Seg = { from: Node; to: Node; d: string };
type Node = "L1" | "R1" | "L2" | "R2"; // where the top (1) and bottom (2) dividers meet the sides
type Light = { color: string; speed: number; seg: number; t: number; dir: 1 | -1 };

const COLORS = ["var(--color-accent)", "var(--color-sky)", "var(--code-keyword)", "var(--color-accent)"];
const SPARK_COLORS = ["var(--color-accent)", "var(--color-sky)", "var(--code-keyword)", "#facc15", "#fff"];
const RADIUS = 21;
const GLOW_R = 45; // reach of each glow along the line (px)
const TOUCH = 8; // glows this close (px) count as touching

function buildSegments(w: number, h: number, y1: number, y2: number): Seg[] {
  const r = Math.min(RADIUS, w / 2, y1, h - y2);
  const a = r - 0.5;
  const L = 0.5;
  const R = w - 0.5;
  return [
    // 0: top section — left side up, across the top, right side down
    { from: "L1", to: "R1", d: `M ${L} ${y1} V ${r} A ${a} ${a} 0 0 1 ${r} ${L} H ${w - r} A ${a} ${a} 0 0 1 ${R} ${r} V ${y1}` },
    // 1: top divider
    { from: "L1", to: "R1", d: `M ${L} ${y1} H ${R}` },
    // 2: left side between the dividers
    { from: "L1", to: "L2", d: `M ${L} ${y1} V ${y2}` },
    // 3: right side between the dividers
    { from: "R1", to: "R2", d: `M ${R} ${y1} V ${y2}` },
    // 4: bottom divider
    { from: "L2", to: "R2", d: `M ${L} ${y2} H ${R}` },
    // 5: bottom section — left side down, across the bottom, right side up
    { from: "L2", to: "R2", d: `M ${L} ${y2} V ${h - r} A ${a} ${a} 0 0 0 ${r} ${h - L} H ${w - r} A ${a} ${a} 0 0 0 ${R} ${h - r} V ${y2}` },
  ];
}

export default function EdgeLights() {
  const uid = useId().replace(/[^a-zA-Z0-9-]/g, "");
  const wrapRef = useRef<HTMLDivElement>(null);
  const segRefs = useRef<(SVGPathElement | null)[]>([]);
  const spotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const [geo, setGeo] = useState({ w: 0, h: 0, y1: 0, y2: 0 });

  // Measure the card and where its two dividers sit
  useEffect(() => {
    const el = wrapRef.current;
    const card = el?.parentElement;
    if (!el || !card) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const [top, bottom] = Array.from(card.querySelectorAll<HTMLElement>("[data-edge-divider]"));
      if (!top || !bottom) return;
      setGeo({
        w: Math.round(box.width),
        h: Math.round(box.height),
        y1: Math.round(top.getBoundingClientRect().bottom - box.top) - 0.5,
        y2: Math.round(bottom.getBoundingClientRect().top - box.top) + 0.5,
      });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);

  const segs = geo.w ? buildSegments(geo.w, geo.h, geo.y1, geo.y2) : [];

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !geo.w) return;
    const segments = buildSegments(geo.w, geo.h, geo.y1, geo.y2);
    const paths = segRefs.current.slice(0, segments.length);
    if (paths.some((p) => !p)) return;
    const lens = paths.map((p) => p!.getTotalLength());

    // One glow starting on each side-ish segment, alternating directions
    const lights: Light[] = [0, 3, 5, 2].map((seg, i) => ({
      color: COLORS[i],
      speed: 34 + i * 6, // px per second
      seg,
      t: lens[seg] * (0.3 + 0.15 * i),
      dir: i % 2 ? -1 : 1,
    }));
    const point = (l: Light) => paths[l.seg]!.getPointAtLength(l.t);

    const draw = () =>
      lights.forEach((l, i) => {
        const pt = point(l);
        spotRefs.current[i]?.setAttribute("cx", String(pt.x));
        spotRefs.current[i]?.setAttribute("cy", String(pt.y));
      });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw();
      return;
    }

    // At a junction, continue onto a random different segment that touches it
    const turn = (l: Light, node: Node) => {
      const options = segments
        .map((s, i) => ({ s, i }))
        .filter(({ s, i }) => i !== l.seg && (s.from === node || s.to === node));
      const next = options[Math.floor(Math.random() * options.length)];
      l.seg = next.i;
      l.dir = next.s.from === node ? 1 : -1;
      l.t = l.dir === 1 ? 0 : lens[next.i];
    };

    const burst = (x: number, y: number) => {
      const count = 16;
      for (let k = 0; k < count; k++) {
        const spark = document.createElement("span");
        const angle = (Math.PI * 2 * k) / count + Math.random() * 0.4;
        const dist = 18 + Math.random() * 26;
        const dot = 2 + Math.random() * 2;
        const color = SPARK_COLORS[k % SPARK_COLORS.length];
        spark.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${dot}px;height:${dot}px;margin:${-dot / 2}px 0 0 ${-dot / 2}px;border-radius:9999px;pointer-events:none;background:${color};box-shadow:0 0 6px 1px ${color}`;
        wrap.appendChild(spark);
        spark
          .animate(
            [
              { transform: "translate(0,0) scale(1)", opacity: 1 },
              { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist + 8}px) scale(0.3)`, opacity: 0 },
            ],
            { duration: 700 + Math.random() * 400, easing: "cubic-bezier(0.1, 0.7, 0.3, 1)" }
          )
          .finished.then(() => spark.remove(), () => spark.remove());
      }
      const flash = document.createElement("span");
      flash.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:9999px;pointer-events:none;background:radial-gradient(circle,#fff,rgb(139 156 255 / 0.6) 40%,transparent 70%)`;
      wrap.appendChild(flash);
      flash
        .animate([{ transform: "scale(0.2)", opacity: 1 }, { transform: "scale(1.6)", opacity: 0 }], { duration: 450, easing: "ease-out" })
        .finished.then(() => flash.remove(), () => flash.remove());
    };

    const touching = new Set<string>();
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      lights.forEach((l) => {
        l.t += l.dir * l.speed * dt;
        const len = lens[l.seg];
        if (l.t > len || l.t < 0) {
          const over = l.t > len ? l.t - len : -l.t;
          turn(l, l.t > len ? segments[l.seg].to : segments[l.seg].from);
          l.t += l.dir * over;
        }
      });
      draw();

      // Burst once each time two glows come together
      const pts = lights.map(point);
      for (let i = 0; i < lights.length; i++) {
        for (let j = i + 1; j < lights.length; j++) {
          const key = `${i}-${j}`;
          const close = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < TOUCH;
          if (close && !touching.has(key)) {
            touching.add(key);
            burst((pts[i].x + pts[j].x) / 2 - 1, (pts[i].y + pts[j].y) / 2 - 1);
          } else if (!close) {
            touching.delete(key);
          }
        }
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [geo]);

  const network = segs.map((s) => s.d).join(" ");

  return (
    <div ref={wrapRef} aria-hidden className="pointer-events-none absolute -inset-px z-[2]">
      {geo.w > 0 && (
        <svg width={geo.w} height={geo.h} className="absolute inset-0 overflow-visible">
          <defs>
            {/* Smooth falloff: many stops on an eased curve so no banding shows */}
            <radialGradient id={`${uid}-fade`}>
              {[0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1].map((t) => (
                <stop key={t} offset={t} stopColor="#fff" stopOpacity={Math.pow(1 - t, 2.2)} />
              ))}
            </radialGradient>
            {COLORS.map((_, i) => (
              <mask key={i} id={`${uid}-m${i}`} maskUnits="userSpaceOnUse" x={-20} y={-20} width={geo.w + 40} height={geo.h + 40}>
                <circle
                  ref={(el) => {
                    spotRefs.current[i] = el;
                  }}
                  cx={-100}
                  cy={-100}
                  r={GLOW_R}
                  fill={`url(#${uid}-fade)`}
                />
              </mask>
            ))}
          </defs>
          {segs.map((s, i) => (
            <path
              key={i}
              ref={(el) => {
                segRefs.current[i] = el;
              }}
              d={s.d}
              fill="none"
              stroke="none"
            />
          ))}
          {COLORS.map((color, i) => (
            <g key={i} mask={`url(#${uid}-m${i})`}>
              {/* soft halo + thin core, kept dim so the card stays calm */}
              <path d={network} fill="none" stroke={color} strokeWidth={4} strokeOpacity={0.25} style={{ filter: "blur(3px)" }} />
              <path d={network} fill="none" stroke={color} strokeWidth={1} strokeOpacity={0.6} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

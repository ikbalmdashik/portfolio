"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Maximize, Minus, Plus, X } from "lucide-react";

/**
 * Full-screen viewer shared by the thesis poster and the resume: dark blurred backdrop, a "Close"
 * button top-left, zoom controls top-right, and the content inside a frame. Zoom with the buttons,
 * mouse wheel, double-click or + / - / 0; drag to move around while zoomed (it can't leave the frame).
 * Escape also closes. Mount it only while open.
 */

const MIN = 1;
const MAX = 4;
const STEP = 0.5;
type View = { scale: number; x: number; y: number };
const FIT: View = { scale: 1, x: 0, y: 0 };

const roundBtn =
  "btn-fx flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white disabled:cursor-default disabled:opacity-40";

export default function Viewer({
  label,
  onClose,
  frameClassName,
  actions,
  children,
}: {
  label: string;
  onClose: () => void;
  /** Sizing and look of the frame that holds the content */
  frameClassName: string;
  /** Extra buttons shown before the zoom controls (e.g. Download) */
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const [view, setView] = useState<View>(FIT);
  const [dragging, setDragging] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; y: number } | null>(null);

  // Keep the zoomed content covering its frame: it can't be dragged past its own edges
  const clamp = useCallback((v: View): View => {
    const frame = frameRef.current;
    if (!frame || v.scale <= MIN) return FIT;
    const { width, height } = frame.getBoundingClientRect();
    const maxX = (width * (v.scale - 1)) / 2;
    const maxY = (height * (v.scale - 1)) / 2;
    return { scale: v.scale, x: Math.min(maxX, Math.max(-maxX, v.x)), y: Math.min(maxY, Math.max(-maxY, v.y)) };
  }, []);

  // Zoom to `next`, keeping the point `at` (frame coords from its centre) fixed under the cursor
  const zoomTo = useCallback(
    (next: number | ((scale: number) => number), at = { x: 0, y: 0 }) => {
      setView((v) => {
        const target = typeof next === "function" ? next(v.scale) : next;
        const scale = Math.min(MAX, Math.max(MIN, target));
        const k = scale / v.scale;
        return clamp({ scale, x: at.x - (at.x - v.x) * k, y: at.y - (at.y - v.y) * k });
      });
    },
    [clamp]
  );

  const fromCentre = (clientX: number, clientY: number) => {
    const r = frameRef.current!.getBoundingClientRect();
    return { x: clientX - r.left - r.width / 2, y: clientY - r.top - r.height / 2 };
  };

  const endDrag = () => {
    drag.current = null;
    setDragging(false);
  };

  // Keyboard shortcuts + lock page scroll while open
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "+" || e.key === "=") zoomTo((s) => s + STEP);
      else if (e.key === "-") zoomTo((s) => s - STEP);
      else if (e.key === "0") setView(FIT);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    // Move focus into the dialog (not onto Close, which would show its focus fill straight away)
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose, zoomTo]);

  // Mouse wheel / trackpad zoom (non-passive so the page doesn't scroll)
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = frame.getBoundingClientRect();
      zoomTo((s) => s * Math.exp(-e.deltaY * 0.0025), {
        x: e.clientX - r.left - r.width / 2,
        y: e.clientY - r.top - r.height / 2,
      });
    };
    frame.addEventListener("wheel", onWheel, { passive: false });
    return () => frame.removeEventListener("wheel", onWheel);
  }, [zoomTo]);

  const zoomed = view.scale > MIN;

  // Portalled to <body> so no transformed ancestor can trap the fixed overlay
  return createPortal(
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="viewer-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-black/85 px-2 py-[4.5rem] backdrop-blur-sm outline-none sm:px-4 sm:py-20"
    >
      {/* .btn-fx sets position: relative, so corner placement lives on wrappers */}
      <div className="absolute top-4 left-4 z-10 sm:top-6 sm:left-6">
        <button
          type="button"
          onClick={onClose}
          className="btn-fx inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-white/40 pr-5 pl-4 text-sm font-semibold text-white"
        >
          <X size={16} />
          Close
        </button>
      </div>

      <div className="absolute top-4 right-4 z-10 flex items-center gap-2 sm:top-6 sm:right-6">
        {actions}
        <button type="button" onClick={() => zoomTo((s) => s - STEP)} disabled={!zoomed} aria-label="Zoom out" className={roundBtn}>
          <Minus size={16} />
        </button>
        <span className="w-12 text-center font-mono text-sm text-white/80 sm:w-14" aria-live="polite">
          {Math.round(view.scale * 100)}%
        </span>
        <button type="button" onClick={() => zoomTo((s) => s + STEP)} disabled={view.scale >= MAX} aria-label="Zoom in" className={roundBtn}>
          <Plus size={16} />
        </button>
        <button type="button" onClick={() => setView(FIT)} disabled={!zoomed} aria-label="Fit to screen" className={`${roundBtn} hidden sm:flex`}>
          <Maximize size={15} />
        </button>
      </div>

      {/* Frame: clips the content, so zooming and dragging stay inside it */}
      <div
        ref={frameRef}
        onDoubleClick={(e) => zoomTo(zoomed ? MIN : 2.5, fromCentre(e.clientX, e.clientY))}
        onPointerDown={(e) => {
          if (!zoomed) return;
          drag.current = { id: e.pointerId, x: e.clientX - view.x, y: e.clientY - view.y };
          e.currentTarget.setPointerCapture(e.pointerId);
          setDragging(true);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (d && d.id === e.pointerId) setView((v) => clamp({ ...v, x: e.clientX - d.x, y: e.clientY - d.y }));
        }}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={`viewer-image relative touch-none overflow-hidden rounded-xl border border-white/20 shadow-2xl ring-8 ring-white/5 select-none ${
          zoomed ? (dragging ? "cursor-grabbing" : "cursor-grab") : "cursor-zoom-in"
        } ${frameClassName}`}
      >
        <div
          className="h-full w-full"
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
            transition: dragging ? "none" : "transform 0.25s cubic-bezier(0.2, 0.8, 0.2, 1)",
          }}
        >
          {children}
        </div>
        {/* While zoomed, a shield catches drags (embedded content like an iframe would swallow them) */}
        {zoomed && <div className="absolute inset-0" aria-hidden />}
      </div>
    </div>,
    document.body
  );
}

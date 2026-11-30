"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";

/**
 * Draws every page of the resume PDF (served by /api/resume) onto canvases with pdf.js, so it can sit
 * in the Viewer frame exactly like the poster: no PDF toolbar, sized to fit the screen.
 * Pages sit side by side; each fits the screen height. Falls back to Drive's viewer if loading fails.
 */

const RENDER_WIDTH = 2000; // px per page: sharp enough to zoom into

export default function ResumeDocument({ fallbackUrl, title }: { fallbackUrl: string; title: string }) {
  const holder = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url).toString();
        const data = await fetch("/api/resume").then((r) => {
          if (!r.ok) throw new Error(`Resume request failed: ${r.status}`);
          return r.arrayBuffer();
        });
        const pdf = await pdfjs.getDocument({ data }).promise;
        const canvases: HTMLCanvasElement[] = [];
        for (let n = 1; n <= pdf.numPages; n++) {
          const page = await pdf.getPage(n);
          const base = page.getViewport({ scale: 1 });
          const viewport = page.getViewport({ scale: RENDER_WIDTH / base.width });
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(viewport.width);
          canvas.height = Math.round(viewport.height);
          await page.render({ canvasContext: canvas.getContext("2d")!, viewport }).promise;
          canvases.push(canvas);
        }
        if (cancelled || !holder.current) return;
        holder.current.style.setProperty("--pages", String(canvases.length));
        canvases.forEach((c) => {
          c.className = "resume-page";
          c.setAttribute("role", "img");
          c.setAttribute("aria-label", `${title}, page ${canvases.indexOf(c) + 1}`);
        });
        holder.current.replaceChildren(...canvases);
        setState("ready");
      } catch (err) {
        console.error(err);
        if (!cancelled) setState("error");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [title]);

  if (state === "error") {
    return <iframe src={fallbackUrl} title={title} className="resume-fallback block border-0 bg-white" />;
  }

  return (
    <>
      <div ref={holder} className="flex bg-white" />
      {state === "loading" && (
        <div className="resume-placeholder flex items-center justify-center bg-white text-neutral-400">
          <LoaderCircle size={28} className="animate-spin" aria-label="Loading resume" />
        </div>
      )}
    </>
  );
}

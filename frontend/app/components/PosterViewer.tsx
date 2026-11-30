"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";

import Viewer from "./Viewer";

/**
 * Thesis poster card. Hovering blurs the poster and shows a "View poster" button; only pressing that
 * button opens the poster in the full-screen Viewer (zoom, drag, Close / Escape).
 */
export default function PosterViewer({ image, title }: { image: StaticImageData; title: string }) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      {/* The card itself isn't clickable — only the "View poster" button opens the viewer */}
      <div className="card-outline group p-4 sm:p-5">
        <div className="relative overflow-hidden rounded-xl border border-line bg-wash">
          <Image
            src={image}
            alt={`Research poster: ${title}`}
            placeholder="blur"
            sizes="(min-width: 1024px) 520px, 100vw"
            className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
          />
          {/* On hover (or keyboard focus): blur the poster and show a centred button */}
          <div className="absolute inset-0 flex items-center justify-center bg-bg/55 opacity-0 backdrop-blur-md transition-opacity duration-700 ease-out group-focus-within:opacity-100 group-hover:opacity-100">
            <div className="translate-y-2 transition-transform duration-700 ease-out group-focus-within:translate-y-0 group-hover:translate-y-0">
              {/* Same style as the education "Visit website" button */}
              <button
                type="button"
                onClick={() => setOpen(true)}
                className="btn-fx inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-ink/40 pr-4 pl-5 text-sm font-semibold text-ink"
              >
                View poster
                <ArrowRight size={15} className="btn-icon btn-icon--up" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {open && (
        <Viewer label="Thesis poster" onClose={close} frameClassName="bg-white">
          <Image
            src={image}
            alt={`Research poster: ${title}`}
            placeholder="blur"
            sizes="200vw"
            draggable={false}
            className="block h-auto max-h-[calc(100dvh-9.5rem)] w-auto max-w-[calc(100vw-1rem)] sm:max-h-[calc(100dvh-10.5rem)] sm:max-w-[calc(100vw-4rem)]"
          />
        </Viewer>
      )}
    </>
  );
}

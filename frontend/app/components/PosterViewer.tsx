"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useState } from "react";
import { ArrowRight } from "lucide-react";

import Viewer from "./Viewer";

/**
 * Thesis card: the summary (children) with a "View poster" button under it, beside the poster.
 * The button opens the poster in the full-screen Viewer (zoom, drag, Close / Escape).
 */
export default function PosterViewer({
  image,
  title,
  children,
}: {
  image: StaticImageData;
  title: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <div className="card-outline group grid gap-8 p-6 sm:p-8 md:grid-cols-[1fr_minmax(0,280px)]">
        <div className="flex flex-col items-start">
          {children}
          {/* Same style as the education "Visit website" button */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="btn-fx mt-8 inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line-strong pr-4 pl-5 text-sm font-semibold text-ink"
          >
            View poster
            <ArrowRight size={15} className="btn-icon btn-icon--up" />
          </button>
        </div>
        <div className="relative self-start overflow-hidden rounded-xl border border-line bg-wash">
          <Image
            src={image}
            alt={`Research poster: ${title}`}
            placeholder="blur"
            sizes="(min-width: 768px) 280px, 100vw"
            className="h-auto w-full transition-transform duration-700 group-hover:scale-[1.02]"
          />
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

"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { Download } from "lucide-react";

import { profile } from "../data/portfolio";
import ResumeDocument from "./ResumeDocument";
import Viewer from "./Viewer";

const ResumeContext = createContext<() => void>(() => {});

const previewUrl = `https://drive.google.com/file/d/${profile.resumeId}/preview`;
const downloadUrl = `https://drive.google.com/uc?export=download&id=${profile.resumeId}`;

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openResume = useCallback(() => setOpen(true), []);
  const closeResume = useCallback(() => setOpen(false), []);

  return (
    <ResumeContext.Provider value={openResume}>
      {children}
      {open && (
        <Viewer
          label="Resume"
          onClose={closeResume}
          frameClassName="bg-white"
          actions={
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Download resume"
              className="btn-fx inline-flex h-11 items-center gap-2 rounded-full border border-white/40 px-4 text-sm font-semibold text-white"
            >
              <Download size={16} />
              <span className="hidden sm:inline">Download</span>
            </a>
          }
        >
          <ResumeDocument fallbackUrl={previewUrl} title={`${profile.name} resume`} />
        </Viewer>
      )}
    </ResumeContext.Provider>
  );
}

export function ResumeButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const openResume = useContext(ResumeContext);
  return (
    <button type="button" onClick={openResume} className={`cursor-pointer ${className ?? ""}`}>
      {children}
    </button>
  );
}

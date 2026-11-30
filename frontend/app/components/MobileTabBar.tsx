"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Briefcase, FolderGit2, House, Layers, Mail, UserRound, type LucideIcon } from "lucide-react";

import { navItems } from "../data/portfolio";
import { navMenus } from "./NavMenus";

const icons: Record<string, LucideIcon> = {
  "#home": House,
  "#about": UserRound,
  "#skills": Layers,
  "#experience": Briefcase,
  "#projects": FolderGit2,
  "#contact": Mail,
};

const tabs = [{ name: "Home", href: "#home" }, ...navItems];

/**
 * Mobile navigation: a floating glass tab bar pinned to the bottom of the screen, like a native app.
 * Tapping a tab jumps to its section; tapping the tab you're already on opens a sheet with that
 * section's sub-sections (the same entries as the desktop dropdowns).
 */
export default function MobileTabBar({ active }: { active: string }) {
  const current = active || "#home";
  const [sheet, setSheet] = useState<string | null>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });
  const barRef = useRef<HTMLDivElement>(null);

  // Slide the highlight under the active tab
  const placeIndicator = useCallback(() => {
    const el = barRef.current?.querySelector<HTMLElement>(`a[href="${current}"]`);
    if (!el) return;
    setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
  }, [current]);

  useLayoutEffect(placeIndicator, [placeIndicator]);
  useEffect(() => {
    window.addEventListener("resize", placeIndicator);
    return () => window.removeEventListener("resize", placeIndicator);
  }, [placeIndicator]);

  useEffect(() => {
    if (!sheet) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheet(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sheet]);

  const onTab = (e: React.MouseEvent, href: string) => {
    if (sheet) {
      // Second tap on the open tab closes the sheet; tapping another tab just navigates
      setSheet(null);
      if (sheet === href) e.preventDefault();
      return;
    }
    if (href === current && navMenus[href]) {
      e.preventDefault();
      setSheet(href);
    }
  };

  const entries = sheet ? navMenus[sheet] ?? [] : [];
  const sheetTitle = tabs.find((t) => t.href === sheet)?.name;

  return (
    <div className="md:hidden">
      {/* Dim the page behind the sheet; tapping it closes the sheet */}
      <div
        aria-hidden
        onClick={() => setSheet(null)}
        className={`fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] transition-opacity duration-300 ${
          sheet ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        aria-label="Primary"
        className="tabbar fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(env(safe-area-inset-bottom)+12px)]"
      >
        {/* Sub-section sheet rises out of the bar */}
        <div
          id="tab-sheet"
          inert={!sheet}
          className={`tab-sheet absolute inset-x-3 bottom-full mx-auto mb-2.5 max-w-md overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-2xl ${
            sheet ? "is-open" : ""
          }`}
        >
          <div className="flex items-baseline justify-between px-5 pt-4 pb-2">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{sheetTitle}</p>
            <a
              href={sheet ?? "#"}
              onClick={() => setSheet(null)}
              className="text-xs font-medium text-muted transition-colors hover:text-ink"
            >
              Go to top
            </a>
          </div>
          <ul className="max-h-[50dvh] overflow-y-auto overscroll-contain px-2 pb-2">
            {entries.map((entry, i) => (
              <li key={entry.href} style={{ "--i": i } as React.CSSProperties} className="tab-sheet-item">
                <a
                  href={entry.href}
                  onClick={() => setSheet(null)}
                  className="block rounded-2xl px-3 py-2.5 transition-colors active:bg-accent/10"
                >
                  <span className="block text-[15px] font-medium text-ink">{entry.title}</span>
                  <span className="block truncate text-xs text-subtle">{entry.hint}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div
          ref={barRef}
          className="relative mx-auto flex max-w-md items-stretch justify-between rounded-full border border-line-strong bg-bg/85 p-1.5 shadow-[0_12px_40px_-12px_var(--card-shadow)] backdrop-blur-2xl"
        >
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-y-1.5 rounded-full border border-accent/40 bg-accent/15 transition-[left,width] duration-500 ease-[cubic-bezier(0.3,1.3,0.5,1)] ${
              indicator.ready ? "" : "opacity-0"
            }`}
            style={{ left: indicator.left, width: indicator.width }}
          />
          {tabs.map((tab) => {
            const Icon = icons[tab.href];
            const isActive = current === tab.href;
            const hasMenu = Boolean(navMenus[tab.href]);
            return (
              <a
                key={tab.href}
                href={tab.href}
                onClick={(e) => onTab(e, tab.href)}
                aria-current={isActive ? "location" : undefined}
                aria-haspopup={isActive && hasMenu ? "dialog" : undefined}
                aria-expanded={isActive && hasMenu ? sheet === tab.href : undefined}
                className={`tab relative flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full py-2 transition-colors duration-300 ${
                  isActive ? "text-ink" : "text-subtle"
                }`}
              >
                <Icon size={20} strokeWidth={isActive ? 2.2 : 1.8} className="tab-icon" />
                <span className="max-w-full truncate px-0.5 text-[10px] leading-none font-medium tracking-tight">
                  {tab.name}
                </span>
              </a>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

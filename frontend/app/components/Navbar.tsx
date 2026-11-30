"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { FileText } from "lucide-react";

import Icon from "../icon.png";
import { navItems, profile } from "../data/portfolio";
import { navMenus, navMenuWidth } from "./NavMenus";
import { ResumeButton } from "./Resume";
import MobileTabBar from "./MobileTabBar";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [pill, setPill] = useState({ left: 0, width: 0, visible: false });
  const linksRef = useRef<HTMLDivElement>(null);

  // Desktop dropdown: which section's menu is showing, and which entry is previewed
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [menuKey, setMenuKey] = useState("#about");
  const [sub, setSub] = useState(0);
  // True once an entry is hovered inside the current menu: only then does the preview animate on its own
  // (on a menu switch the whole content animates instead, so the preview shouldn't animate twice)
  const [entryChanged, setEntryChanged] = useState(false);
  // On a menu switch the previous menu stays underneath, fading out, while the new one slides in over it,
  // so the box never shows an empty frame
  const [leavingMenu, setLeavingMenu] = useState<{ key: string; sub: number; width: number; id: number } | null>(null);
  const leaveId = useRef(0);
  const previewEntry = (i: number) => {
    if (i === sub) return;
    setSub(i);
    setEntryChanged(true);
  };
  const closeTimer = useRef<number | undefined>(undefined);
  // The dropdown box morphs (position, width, height) from one menu to the next
  const dropdownAreaRef = useRef<HTMLDivElement>(null);
  const dropdownContentRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ left: 0, width: 640, height: 0 });
  const [morph, setMorph] = useState(false); // off while opening from closed, so it doesn't grow from the old size
  const fadingOut = useRef<number | undefined>(undefined); // timer while the closed box is still fading out

  // Slide the pill under a link; with no link, park it on the active section (or hide it)
  const movePill = useCallback(
    (el?: HTMLElement | null) => {
      const target = el ?? linksRef.current?.querySelector<HTMLElement>(`a[href="${active}"]`);
      if (!target) return setPill((p) => ({ ...p, visible: false }));
      setPill({ left: target.offsetLeft, width: target.offsetWidth, visible: true });
    },
    [active]
  );

  useEffect(() => {
    movePill();
  }, [movePill]);

  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const closeDropdown = useCallback(() => {
    cancelClose();
    setDropdownOpen(false);
    window.clearTimeout(fadingOut.current);
    fadingOut.current = window.setTimeout(() => (fadingOut.current = undefined), 300);
    movePill();
  }, [movePill]);
  // Small delay so the pointer can travel from the link down into the dropdown
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(closeDropdown, 160);
  };
  const openDropdown = (href: string, link: HTMLElement) => {
    cancelClose();
    if (!navMenus[href]) return setDropdownOpen(false);
    if (href !== menuKey) {
      setMenuKey(href);
      if (dropdownOpen) setLeavingMenu({ key: menuKey, sub, width: box.width, id: ++leaveId.current });
      setSub(0);
      setEntryChanged(false);
    }
    // Centre the box under the link, kept inside the page column
    const area = dropdownAreaRef.current;
    const width = navMenuWidth[href] ?? 640;
    if (area) {
      const a = area.getBoundingClientRect();
      const l = link.getBoundingClientRect();
      const left = Math.min(Math.max(0, l.left + l.width / 2 - a.left - width / 2), a.width - width);
      setBox((b) => ({ ...b, left, width }));
    }
    // Opening from fully closed: place the box without animating. Reopening while it is still
    // fading out (0.3s) keeps the morph on, or the visible box would jump to its new spot.
    if (!dropdownOpen && fadingOut.current === undefined) {
      setMorph(false);
      requestAnimationFrame(() => requestAnimationFrame(() => setMorph(true)));
    }
    setDropdownOpen(true);
  };

  // Follow the content's height so switching entries or menus animates from the previous size
  useEffect(() => {
    const el = dropdownContentRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const height = Math.ceil(entry.borderBoxSize?.[0]?.blockSize ?? entry.contentRect.height);
      setBox((b) => (b.height === height ? b : { ...b, height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDropdown();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [dropdownOpen, closeDropdown]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = [{ href: "#home" }, ...navItems]
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-line bg-bg/75 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="flex items-center gap-3">
          <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-line-strong">
            <Image src={Icon} alt="" fill sizes="32px" className="object-cover" />
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-ink">{profile.name}</span>
        </a>

        <div className="hidden items-center md:flex">
          <div ref={linksRef} onMouseLeave={scheduleClose} className="relative flex items-center gap-1">
          <span
            aria-hidden
            className={`pointer-events-none absolute inset-y-0 rounded-full border border-accent/50 bg-accent/10 transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
              pill.visible ? "opacity-100" : "opacity-0"
            }`}
            style={{ left: pill.left, width: pill.width }}
          />
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={(e) => {
                movePill(e.currentTarget);
                openDropdown(item.href, e.currentTarget);
              }}
              onFocus={(e) => {
                movePill(e.currentTarget);
                openDropdown(item.href, e.currentTarget);
              }}
              onBlur={scheduleClose}
              onClick={closeDropdown}
              aria-haspopup={navMenus[item.href] ? "true" : undefined}
              aria-expanded={navMenus[item.href] ? dropdownOpen && menuKey === item.href : undefined}
              className={`relative rounded-full px-3.5 py-2 text-sm transition-colors ${
                active === item.href ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {item.name}
            </a>
          ))}
          </div>
          <ResumeButton className="btn-fx ml-4 inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-ink">
            <FileText size={15} />
            Resume
          </ResumeButton>
        </div>

        {/* Mobile: navigation lives in the floating tab bar; the resume stays one tap away up here */}
        <ResumeButton className="btn-fx inline-flex h-9 items-center gap-1.5 rounded-full border border-line-strong px-3.5 text-xs font-medium text-ink md:hidden">
          <FileText size={14} />
          Resume
        </ResumeButton>
      </nav>
    </header>

      {/* Desktop dropdown: entries on the left, a glimpse of the hovered one on the right.
          Outside <header> so its backdrop blur reaches the page. */}
      <div className="pointer-events-none fixed inset-x-0 top-16 z-40 hidden md:block">
        <div className="mx-auto max-w-6xl px-6">
          <div ref={dropdownAreaRef} className="relative">
            <div
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
              inert={!dropdownOpen}
              style={{ left: box.left, width: box.width + 2, height: box.height ? box.height + 2 : undefined }} // +2: the 1px border
              className={`nav-dropdown absolute top-2 overflow-hidden rounded-2xl border border-line-strong bg-bg/80 shadow-2xl backdrop-blur-2xl ${
                dropdownOpen ? "is-open pointer-events-auto" : ""
              } ${morph ? "is-morphing" : ""}`}
            >
              {/* Laid out at the target width; the box around it animates to match */}
              {leavingMenu && (
                <div
                  key={leavingMenu.id}
                  aria-hidden
                  inert
                  onAnimationEnd={() => setLeavingMenu((l) => (l?.id === leavingMenu.id ? null : l))}
                  style={{ width: leavingMenu.width }}
                  className="nav-fade-out pointer-events-none absolute top-0 left-0 grid grid-cols-[230px_1fr]"
                >
                  <ul className="border-r border-line p-2">
                    {navMenus[leavingMenu.key].map((entry, i) => (
                      <li key={entry.href} className={`rounded-xl px-3 py-2.5 ${i === leavingMenu.sub ? "bg-accent/10 text-ink" : "text-muted"}`}>
                        <span className="block text-sm font-medium">{entry.title}</span>
                        <span className="block truncate text-xs text-subtle">{entry.hint}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="p-5">{navMenus[leavingMenu.key][leavingMenu.sub]?.preview}</div>
                </div>
              )}
              {/* relative: painted above the fading-out menu */}
              <div ref={dropdownContentRef} style={{ width: box.width }} className="relative">
                {/* Keyed by menu: switching menus slides the whole new content in while the box morphs */}
                <div key={menuKey} className="nav-preview grid grid-cols-[230px_1fr]">
                  <ul className="border-r border-line p-2">
                    {navMenus[menuKey].map((entry, i) => (
                      <li key={entry.href}>
                        <a
                          href={entry.href}
                          onMouseEnter={() => previewEntry(i)}
                          onFocus={() => previewEntry(i)}
                          onClick={closeDropdown}
                          className={`block rounded-xl px-3 py-2.5 transition-colors ${
                            i === sub ? "bg-accent/10 text-ink" : "text-muted hover:text-ink"
                          }`}
                        >
                          <span className="block text-sm font-medium">{entry.title}</span>
                          <span className="block truncate text-xs text-subtle">{entry.hint}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <a
                    key={`${menuKey}-${sub}`}
                    href={navMenus[menuKey][sub]?.href}
                    onClick={closeDropdown}
                    tabIndex={-1}
                    className={`block p-5 ${entryChanged ? "nav-preview" : ""}`}
                  >
                    {navMenus[menuKey][sub]?.preview}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <MobileTabBar active={active} />
    </>
  );
}

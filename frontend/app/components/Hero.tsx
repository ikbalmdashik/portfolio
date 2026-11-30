import { ArrowRight, FileText, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { profile, stats } from "../data/portfolio";
import EdgeLights from "./EdgeLights";
import HoverPill from "./HoverPill";
import RotatingWord from "./RotatingWord";
import { ResumeButton } from "./Resume";
import TechMarquee from "./TechMarquee";

const words = ["scalable", "performant", "reliable", "thoughtful"];

const code: [string, string, "str" | "arr"][] = [
  ["name", `"${profile.name}"`, "str"],
  ["role", `"${profile.role}"`, "str"],
  ["frontend", `["Next.js", "React"]`, "arr"],
  ["backend", `["NestJS", "Node.js"]`, "arr"],
  ["database", `["PostgreSQL"]`, "arr"],
  ["tools", `["Docker", "Git"]`, "arr"],
  ["mindset", `"Build. Learn. Improve."`, "str"],
];

export default function Hero() {
  return (
    <>
    {/* Hero fills the first screen; the marquee sits on its bottom edge (on mobile, just above the floating tab bar) */}
    <section id="home" className="relative flex min-h-[100svh] flex-col pt-[72px] pb-[calc(env(safe-area-inset-bottom)+86px)] sm:pt-24 md:pb-0">
      <div className="flex flex-1 items-center px-4 py-4 sm:px-6">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
        <div>
          <div className="fade-up mb-5 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              Available for opportunities
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
              <MapPin size={13} /> Dhaka, Bangladesh
            </span>
          </div>

          <p style={{ "--d": "60ms" } as React.CSSProperties} className="fade-up mb-4 text-xs font-medium uppercase tracking-[0.3em] text-accent">
            {profile.role}
          </p>

          {/* Font size is fitted to the column so "Engineering <word>" always stays on one line */}
          <h1 className="text-[clamp(1.75rem,calc((100vw-3rem)/10.2),4.5rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-ink lg:text-[clamp(2.5rem,calc((min(100vw,1200px)-7rem)*0.6/10.2),4.25rem)]">
            <span className="whitespace-nowrap">
              <span className="rise"><span style={{ "--d": "100ms" } as React.CSSProperties}>Engineering</span></span>{" "}
              <span className="rise">
                <span style={{ "--d": "220ms" } as React.CSSProperties}>
                  <RotatingWord words={words} />
                </span>
              </span>
            </span>
            <br />
            <span className="rise"><span style={{ "--d": "340ms" } as React.CSSProperties}>software</span></span>{" "}
            <span className="rise"><span style={{ "--d": "420ms" } as React.CSSProperties}>for</span></span>{" "}
            <span className="rise"><span style={{ "--d": "500ms" } as React.CSSProperties}>the</span></span>{" "}
            <span className="rise"><span style={{ "--d": "580ms" } as React.CSSProperties}>web.</span></span>
          </h1>

          <p style={{ "--d": "700ms" } as React.CSSProperties} className="fade-up mt-4 max-w-xl text-[15px] leading-6 text-muted sm:mt-5 sm:text-lg sm:leading-8 lg:mt-6">
            {profile.summary}
          </p>

          <div style={{ "--d": "820ms" } as React.CSSProperties} className="fade-up mt-5 flex items-center gap-2.5 sm:mt-6 sm:flex-wrap sm:gap-3 lg:mt-8">
            <a
              href="#projects"
              className="btn-fx inline-flex h-11 min-w-0 flex-auto items-center justify-center gap-2 rounded-full border border-line-strong px-3.5 text-sm font-semibold whitespace-nowrap text-ink sm:h-12 sm:flex-none sm:gap-2.5 sm:pr-5 sm:pl-6"
            >
              View selected work
              <ArrowRight size={16} className="btn-icon shrink-0" />
            </a>
            <a
              href="#contact"
              className="btn-fx inline-flex h-11 min-w-0 flex-auto items-center justify-center gap-2 rounded-full border border-line-strong px-3.5 text-sm font-semibold whitespace-nowrap text-ink sm:h-12 sm:flex-none sm:gap-2.5 sm:pr-5 sm:pl-6"
            >
              Get in touch
<Send size={15} className="btn-icon btn-icon--send shrink-0" />
            </a>
          </div>

          <div style={{ "--d": "920ms" } as React.CSSProperties} className="fade-up mt-4 lg:mt-5">
            <HoverPill className="-ml-3 flex w-fit items-center gap-1 text-sm text-subtle">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="relative flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none">
                <FaGithub size={16} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="relative flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none">
                <FaLinkedin size={16} /> LinkedIn
              </a>
              <ResumeButton className="relative flex items-center gap-2 rounded-full px-3 py-1.5 transition-colors hover:text-ink focus-visible:text-ink focus-visible:outline-none">
                <FileText size={16} /> Resume
              </ResumeButton>
            </HoverPill>
          </div>
        </div>

        {/* Code card */}
        <div style={{ "--d": "500ms" } as React.CSSProperties} className="fade-up relative mx-auto hidden w-full max-w-md lg:block">
          <div className="orbit hidden sm:block" aria-hidden />
          <div className="orbit orbit--slow hidden sm:block" aria-hidden />
          <div className="relative rounded-[21px]">
          <div className="absolute -inset-px rounded-[21px] border border-line-strong" />
          <EdgeLights />
          <div className="relative z-[1] overflow-hidden rounded-[20px] bg-surface/90 backdrop-blur-xl shadow-[0_30px_80px_-20px_var(--card-shadow)]">
            <div data-edge-divider className="flex items-center gap-2 border-b border-line px-5 py-3.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="h-2.5 w-2.5 rounded-full bg-line-strong" />
              <span className="ml-auto font-mono text-[11px] text-subtle">developer.ts</span>
            </div>
            <pre className="overflow-x-auto p-6 font-mono text-[13px] leading-7">
              <code>
                <span className="text-[var(--code-keyword)]">const</span> <span className="text-sky">developer</span>{" "}
                <span className="text-subtle">=</span> {"{"}
                {"\n"}
                {code.map(([key, value, kind]) => (
                  <span key={key}>
                    {"  "}
                    <span className="text-muted">{key}</span>
                    <span className="text-subtle">: </span>
                    <span className={kind === "str" ? "text-[var(--code-string)]" : "text-[var(--code-array)]"}>{value}</span>
                    <span className="text-subtle">,</span>
                    {"\n"}
                  </span>
                ))}
                {"};"}
                {"\n"}
                <span className="text-subtle">{"> "}</span>
                <span className="caret" aria-hidden />
              </code>
            </pre>
            <div data-edge-divider className="flex items-center justify-between border-t border-line px-5 py-3 font-mono text-[11px] text-subtle">
              <span>~/portfolio</span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> online
              </span>
            </div>
          </div>
          </div>
        </div>
      </div>

      </div>

      {/* Stats — on the first screen, just above the marquee */}
      <div className="px-4 pb-4 sm:px-6">
        <dl
          style={{ "--d": "1000ms" } as React.CSSProperties}
          className="fade-up mx-auto grid max-w-6xl grid-cols-2 overflow-hidden rounded-2xl border border-line bg-panel backdrop-blur-lg sm:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 py-2.5 sm:px-5 sm:py-3 ${i % 2 === 1 ? "border-l border-line" : ""} ${i >= 2 ? "border-t border-line sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""}`}
            >
              <dt className="text-[11px] leading-4 text-subtle sm:text-xs">{s.label}</dt>
              <dd className="mt-0.5 font-semibold tracking-tight text-xl text-ink sm:mt-1 sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <TechMarquee />
    </section>
    </>
  );
}

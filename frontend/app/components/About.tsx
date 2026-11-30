import Image from "next/image";
import { ArrowRight, BookOpen, FlaskConical, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { courses, education, profile, thesis } from "../data/portfolio";
import PosterViewer from "./PosterViewer";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";

/** Pill that sits on the timeline line to start a group (Education, Courses, Thesis) */
function TimelineLabel({ id, icon: Icon, children }: { id: string; icon: LucideIcon; children: React.ReactNode }) {
  return (
    <div id={id} data-row className="relative flex lg:justify-center">
      <span data-node className="timeline-label">
        <Icon size={14} />
        {children}
      </span>
    </div>
  );
}

/** One row of the timeline: a dot on the line and a card on the left or right (always right on mobile) */
function TimelineItem({ side, children }: { side: "left" | "right"; children: React.ReactNode }) {
  const left = side === "left";
  return (
    <div data-row className="relative pl-12 lg:grid lg:grid-cols-2 lg:gap-x-20 lg:pl-0">
      <span data-node className="timeline-node" aria-hidden />
      <span
        aria-hidden
        className={`timeline-connector hidden lg:block ${left ? "right-1/2" : "left-1/2"}`}
      />
      <div className={`timeline-card ${left ? "from-left lg:col-start-1" : "from-right lg:col-start-2"}`}>
        {children}
      </div>
    </div>
  );
}

export default function About() {
  let row = 0;
  const nextSide = (): "left" | "right" => (row++ % 2 === 0 ? "left" : "right");

  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="About" title="More than just" accent="code." />

        <p data-reveal className="max-w-3xl text-xl leading-9 text-ink/90 sm:text-2xl sm:leading-10">
          {profile.about}
        </p>

        <Timeline className="mt-20 flex flex-col gap-10 lg:gap-14">
          {/* Education */}
          <TimelineLabel id="education" icon={GraduationCap}>Education</TimelineLabel>
          {education.map((e) => (
            <TimelineItem key={e.institution} side={nextSide()}>
              <article className="card-outline p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-line">
                    <Image src={e.logo} alt="" width={48} height={48} className="h-full w-full object-contain" />
                  </span>
                  <div className="flex flex-col items-end gap-2 text-right">
                    <span className="chip">{e.level}</span>
                    <span className="font-mono text-xs text-accent">{e.timeline}</span>
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{e.degree}</h3>
                <p className="mt-1 text-sm text-muted">{e.institution}</p>
                <p className="mt-4 text-sm leading-6 text-muted">{e.description}</p>
                <a
                  href={e.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-fx mt-6 inline-flex h-10 items-center gap-2 rounded-full border border-line-strong pr-4 pl-5 text-sm font-semibold text-ink"
                >
                  Visit website
                  <ArrowRight size={15} className="btn-icon btn-icon--up" />
                </a>
              </article>
            </TimelineItem>
          ))}

          {/* Courses */}
          <TimelineLabel id="courses" icon={BookOpen}>Courses & Specialized Study</TimelineLabel>
          {courses.map((c, i) => (
            <TimelineItem key={c.title} side={nextSide()}>
              <div className="card-outline p-6">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">
                  Course {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink">{c.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{c.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {c.technologies.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </div>
            </TimelineItem>
          ))}

          {/* Thesis */}
          <TimelineLabel id="thesis" icon={FlaskConical}>Thesis</TimelineLabel>
          <TimelineItem side="left">
            <div className="card-outline p-8 sm:p-10">
              <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">{thesis.tag}</p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink">{thesis.title}</h3>
              <p className="mt-5 leading-7 text-muted">{thesis.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {thesis.technologies.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </div>
          </TimelineItem>
          <TimelineItem side="right">
            <PosterViewer image={thesis.image} title={thesis.title} />
          </TimelineItem>
        </Timeline>
      </div>
    </section>
  );
}

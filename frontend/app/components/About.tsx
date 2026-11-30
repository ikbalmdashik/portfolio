import Image from "next/image";
import { ArrowRight, BookOpen, FlaskConical, GraduationCap } from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { courses, education, profile, thesis } from "../data/portfolio";
import PosterViewer from "./PosterViewer";
import SectionHeading from "./SectionHeading";

/** One formal block: its title on the left (stays in view on desktop), its entries on the right */
function Block({
  id,
  icon: Icon,
  title,
  caption,
  children,
}: {
  id: string;
  icon: LucideIcon;
  title: string;
  caption: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-24 border-t border-line pt-10 lg:grid lg:grid-cols-[240px_1fr] lg:gap-12">
      <div data-reveal className="mb-8 lg:sticky lg:top-24 lg:mb-0 lg:self-start">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong text-accent">
          <Icon size={18} />
        </span>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">{title}</h3>
        <p className="mt-1 text-sm text-subtle">{caption}</p>
      </div>
      <div>{children}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="01" eyebrow="About" title="More than just" accent="code." />

        <p data-reveal className="max-w-3xl text-xl leading-9 text-ink/90 sm:text-2xl sm:leading-10">
          {profile.about}
        </p>

        <div className="mt-20 flex flex-col gap-16">
          {/* Education: one entry per institution, newest first */}
          <Block id="education" icon={GraduationCap} title="Education" caption={`${education.length} institutions`}>
            <ol className="flex flex-col gap-5">
              {education.map((e, i) => (
                <li
                  key={e.institution}
                  data-reveal
                  style={{ "--reveal-delay": `${i * 80}ms` } as React.CSSProperties}
                  className="card-outline flex flex-col gap-5 p-6 sm:flex-row sm:p-7"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5 ring-1 ring-line">
                    <Image src={e.logo} alt="" width={48} height={48} className="h-full w-full object-contain" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-2">
                      <div>
                        <h4 className="text-lg font-semibold tracking-tight text-ink">{e.degree}</h4>
                        <p className="mt-0.5 text-sm text-muted">{e.institution}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="chip">{e.level}</span>
                        <span className="font-mono text-xs text-accent">{e.timeline}</span>
                      </div>
                    </div>
                    <p className="mt-4 text-sm leading-6 text-muted">{e.description}</p>
                    <a
                      href={e.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-fx mt-5 inline-flex h-10 items-center gap-2 rounded-full border border-line-strong pr-4 pl-5 text-sm font-semibold text-ink"
                    >
                      Visit website
                      <ArrowRight size={15} className="btn-icon btn-icon--up" />
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          {/* Courses: numbered grid */}
          <Block id="courses" icon={BookOpen} title="Courses & Specialized Study" caption={`${courses.length} courses`}>
            <ol className="grid gap-5 md:grid-cols-2">
              {courses.map((c, i) => (
                <li
                  key={c.title}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 2) * 80}ms` } as React.CSSProperties}
                  className="card-outline flex flex-col p-6"
                >
                  <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                  <h4 className="mt-2 text-lg font-semibold tracking-tight text-ink">{c.title}</h4>
                  <p className="mt-2 text-sm leading-6 text-muted">{c.description}</p>
                  <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                    {c.technologies.map((t) => (
                      <span key={t} className="chip">{t}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </Block>

          {/* Thesis: summary and poster in one card */}
          <Block id="thesis" icon={FlaskConical} title="Thesis" caption="Academic research">
            <div data-reveal>
              <PosterViewer image={thesis.image} title={thesis.title}>
                <p className="text-xs font-medium uppercase tracking-[0.25em] text-accent">{thesis.tag}</p>
                <h4 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">{thesis.title}</h4>
                <p className="mt-5 leading-7 text-muted">{thesis.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {thesis.technologies.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </PosterViewer>
            </div>
          </Block>
        </div>
      </div>
    </section>
  );
}

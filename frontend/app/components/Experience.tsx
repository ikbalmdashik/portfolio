import { ArrowRight, Briefcase, Calendar, Check, MapPin } from "lucide-react";

import { experiences, slug } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <section id="experience" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="03" eyebrow="Experience" title="Where I've" accent="contributed." />

        <ol className="flex flex-col gap-8">
          {experiences.map((exp) => {
            const current = /present/i.test(exp.period);
            return (
              <li key={exp.company} id={`exp-${slug(exp.company)}`} data-reveal className="scroll-mt-24">
                <article className="card-outline overflow-hidden lg:grid lg:grid-cols-[320px_1fr]">
                  {/* Role details */}
                  <div className="border-b border-line p-6 sm:p-8 lg:border-r lg:border-b-0">
                    {current ? (
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs font-medium text-ink">
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                        </span>
                        Current role
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line-strong px-3 py-1 text-xs font-medium text-muted">
                        <Check size={12} className="text-accent" />
                        Completed
                      </span>
                    )}
                    <h3 className="mt-5 text-2xl font-semibold leading-tight tracking-tight text-ink">{exp.company}</h3>
                    <p className="mt-1 text-lg font-medium text-accent">{exp.role}</p>

                    <dl className="mt-8 space-y-4 text-sm">
                      {[
                        { icon: Calendar, label: "Period", value: exp.period },
                        { icon: MapPin, label: "Location", value: exp.location },
                        { icon: Briefcase, label: "Type", value: exp.type },
                      ].map(({ icon: Icon, label, value }) => (
                        <div key={label} className="flex items-start gap-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-line bg-wash text-subtle">
                            <Icon size={14} />
                          </span>
                          <div>
                            <dt className="text-xs uppercase tracking-[0.15em] text-subtle">{label}</dt>
                            <dd className="mt-0.5 text-ink">{value}</dd>
                          </div>
                        </div>
                      ))}
                    </dl>

                    {exp.website && (
                      <a
                        href={exp.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-fx mt-8 inline-flex h-10 items-center gap-2 rounded-full border border-line-strong pr-4 pl-5 text-sm font-semibold text-ink"
                      >
                        Visit website
                        <ArrowRight size={15} className="btn-icon btn-icon--up" />
                      </a>
                    )}
                  </div>

                  {/* What I did */}
                  <div className="flex flex-col p-6 sm:p-8">
                    <p className="text-xs font-medium uppercase tracking-[0.25em] text-subtle">Key contributions</p>
                    <ol className="mt-4 divide-y divide-line">
                      {exp.responsibilities.map((r, i) => (
                        <li key={r} className="flex gap-5 py-4 first:pt-2">
                          <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                          <p className="text-sm leading-6 text-muted">{r}</p>
                        </li>
                      ))}
                    </ol>

                    <div className="mt-auto border-t border-line pt-6">
                      <p className="text-xs font-medium uppercase tracking-[0.25em] text-subtle">Tech stack</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {exp.technologies.map((t) => (
                          <span key={t} className="chip">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

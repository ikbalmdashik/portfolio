import { ArrowRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import { profile, projects, slug } from "../data/portfolio";
import SectionHeading from "./SectionHeading";

const btn =
  "btn-fx inline-flex h-10 items-center gap-2 rounded-full border border-line-strong pr-4 pl-5 text-sm font-semibold text-ink";

export default function Projects() {
  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="04"
          eyebrow="Selected Work"
          title="Projects I'm"
          accent="proud of."
          description="A selection of web and mobile products — from cloud operations and real-time messaging to fintech."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <article
              key={p.title}
              id={`project-${slug(p.title)}`}
              data-reveal
              style={{ "--reveal-delay": `${(i % 2) * 100}ms` } as React.CSSProperties}
              className={`card-outline group flex flex-col p-7 sm:p-8 ${i === 0 ? "md:col-span-2" : ""}`} // newest project spans the full row
            >
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">
                {String(i + 1).padStart(2, "0")} — {p.category}
              </span>

              <h3 className="mt-10 font-semibold tracking-tight text-4xl leading-tight text-ink">{p.title}</h3>
              <p className="mt-4 flex-1 leading-7 text-muted">{p.description}</p>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {p.technologies.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              {/* Same style as the education "Visit website" button */}
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={btn}>
                  <FaGithub size={15} /> Source
                  <ArrowRight size={15} className="btn-icon btn-icon--up" />
                </a>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className={btn}>
                    Live site
                    <ArrowRight size={15} className="btn-icon btn-icon--up" />
                  </a>
                )}
              </div>
            </article>
          ))}

          {/* Last card: everything else lives on GitHub */}
          <article
            data-reveal
            style={{ "--reveal-delay": `${(projects.length % 2) * 100}ms` } as React.CSSProperties}
            className="card-outline flex flex-col p-7 sm:p-8"
          >
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">More work</span>
            <FaGithub size={40} className="mt-10 text-ink" aria-hidden />
            <h3 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-ink">View more on GitHub</h3>
            <p className="mt-4 flex-1 leading-7 text-muted">
              Coursework, experiments and other projects — browse all my repositories.
            </p>
            <div className="mt-6 border-t border-line pt-5">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className={btn}>
                <FaGithub size={15} /> View on GitHub
                <ArrowRight size={15} className="btn-icon btn-icon--up" />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

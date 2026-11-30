import { Layers } from "lucide-react";

import { skillCategories, slug } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Timeline from "./Timeline";
import { TimelineItem, TimelineLabel } from "./TimelineParts";

export default function Skills() {
  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="02"
          eyebrow="Expertise"
          title="Tools I use to"
          accent="ship."
          description="A pragmatic stack spanning the full product lifecycle — from interface to infrastructure."
        />

        {/* Scroll-lit timeline: each category appears as the glowing line reaches it */}
        <Timeline className="flex flex-col gap-10 lg:gap-14">
          <TimelineLabel icon={Layers}>The stack</TimelineLabel>
          {skillCategories.map((cat, i) => (
            <TimelineItem key={cat.title} id={`skill-${slug(cat.title)}`} side={i % 2 === 0 ? "left" : "right"}>
              <div className="card-outline p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-lg font-semibold text-ink">{cat.title}</h3>
                  <span className="text-xs text-subtle">{String(cat.skills.length).padStart(2, "0")}</span>
                </div>
                <p className="mt-1.5 text-sm text-muted">{cat.summary}</p>

                <ul className="mt-6 space-y-1">
                  {cat.skills.map(({ name, icon: Icon, color, description }) => (
                    <li key={name} className="-mx-2 flex items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-wash">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-wash">
                        <Icon size={17} style={{ color }} aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-medium text-ink">{name}</span>
                        <span className="block truncate text-xs text-subtle">{description}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </TimelineItem>
          ))}

          <TimelineItem side={skillCategories.length % 2 === 0 ? "left" : "right"}>
            <div
              className="card-outline flex flex-col justify-between p-6"
              style={{ background: "linear-gradient(140deg, rgb(111 125 255 / 0.14), rgb(92 200 255 / 0.04))" }}
            >
              <p className="text-2xl font-medium leading-snug tracking-tight text-ink">
                “Clean architecture, type safety and performance are defaults — not afterthoughts.”
              </p>
              <a href="#projects" className="mt-6 text-sm font-medium text-accent hover:text-ink">
                See it in practice →
              </a>
            </div>
          </TimelineItem>
        </Timeline>
      </div>
    </section>
  );
}

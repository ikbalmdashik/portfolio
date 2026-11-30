import Image from "next/image";
import { BookOpen, Briefcase, Calendar, FlaskConical, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

import { courses, education, experiences, profile, projects, skillCategories, slug, thesis } from "../data/portfolio";

/**
 * Content for the desktop navbar dropdowns: for each section, the list shown on the left and the
 * "glimpse" preview shown on the right for whichever entry is hovered. Each entry links to its spot
 * on the page.
 */

export type MenuEntry = { title: string; hint: string; href: string; preview: React.ReactNode };

function Chips({ items, max = 5 }: { items: string[]; max?: number }) {
  return (
    <div className="mt-4 flex flex-wrap gap-1.5">
      {items.slice(0, max).map((t) => (
        <span key={t} className="chip">{t}</span>
      ))}
      {items.length > max && <span className="chip">+{items.length - max}</span>}
    </div>
  );
}

function Eyebrow({ icon: Icon, children }: { icon: typeof BookOpen; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-accent">
      <Icon size={13} /> {children}
    </p>
  );
}

const aboutMenu: MenuEntry[] = [
  {
    title: "Education",
    hint: `${education.length} institutions`,
    href: "#education",
    preview: (
      <div>
        <Eyebrow icon={GraduationCap}>Education</Eyebrow>
        <ul className="mt-4 space-y-3">
          {education.map((e) => (
            <li key={e.institution} className="flex items-center gap-3 rounded-xl border border-line p-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                <Image src={e.logo} alt="" width={32} height={32} className="h-full w-full object-contain" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-ink">{e.degree}</span>
                <span className="block truncate text-xs text-muted">{e.institution}</span>
                <span className="mt-0.5 block font-mono text-[11px] text-accent">{e.timeline}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Courses & Specialized Study",
    hint: `${courses.length} courses`,
    href: "#courses",
    preview: (
      <div>
        <Eyebrow icon={BookOpen}>Courses & Specialized Study</Eyebrow>
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {courses.map((c) => (
            <li key={c.title} className="rounded-xl border border-line px-3 py-2.5">
              <span className="block text-sm font-medium text-ink">{c.title}</span>
              <span className="block truncate text-[11px] text-subtle">{c.technologies.join(" · ")}</span>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    title: "Thesis",
    hint: "Academic research",
    href: "#thesis",
    preview: (
      <div>
        {/* Label spans the full width so the poster beside the text doesn't squeeze it onto two lines */}
        <Eyebrow icon={FlaskConical}>{thesis.tag}</Eyebrow>
        <div className="mt-3 grid grid-cols-[120px_1fr] gap-4">
          {/* Fill the full height of the text column (no empty strip under the poster) */}
          <span className="relative block overflow-hidden rounded-lg border border-line bg-white">
            <Image src={thesis.image} alt="" fill sizes="120px" className="object-cover object-top" />
          </span>
          <div>
            <p className="text-base leading-snug font-semibold text-ink">{thesis.title}</p>
            <p className="mt-2 line-clamp-3 text-xs leading-5 text-muted">{thesis.description}</p>
            <Chips items={thesis.technologies} max={3} />
          </div>
        </div>
      </div>
    ),
  },
];

const skillsMenu: MenuEntry[] = skillCategories.map((cat) => ({
  title: cat.title,
  hint: `${cat.skills.length} skills`,
  href: `#skill-${slug(cat.title)}`,
  preview: (
    <div>
      <p className="text-base font-semibold text-ink">{cat.title}</p>
      <p className="mt-1 text-sm text-muted">{cat.summary}</p>
      <ul className="mt-4 grid grid-cols-2 gap-2">
        {cat.skills.map(({ name, icon: Icon, color, description }) => (
          <li key={name} className="flex items-center gap-2.5 rounded-xl border border-line px-3 py-2">
            <Icon size={16} style={{ color }} aria-hidden className="shrink-0" />
            <span className="min-w-0">
              <span className="block text-sm font-medium text-ink">{name}</span>
              <span className="block truncate text-[11px] text-subtle">{description}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  ),
}));

const experienceMenu: MenuEntry[] = experiences.map((exp) => ({
  title: exp.company,
  hint: exp.role,
  href: `#exp-${slug(exp.company)}`,
  preview: (
    <div>
      <Eyebrow icon={Briefcase}>{exp.type}</Eyebrow>
      <p className="mt-3 text-base font-semibold text-ink">{exp.role}</p>
      <p className="text-sm font-medium text-accent">{exp.company}</p>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-subtle">
        <span className="flex items-center gap-1"><Calendar size={12} /> {exp.period}</span>
        <span className="flex items-center gap-1"><MapPin size={12} /> {exp.location}</span>
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-4 text-xs leading-5 text-muted">
        {exp.responsibilities.slice(0, 3).map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
      <Chips items={exp.technologies} />
    </div>
  ),
}));

const projectsMenu: MenuEntry[] = projects.map((p) => ({
  title: p.title,
  hint: p.category,
  href: `#project-${slug(p.title)}`,
  preview: (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent">{p.category}</p>
      <p className="mt-3 text-xl font-semibold tracking-tight text-ink">{p.title}</p>
      <p className="mt-2 text-sm leading-6 text-muted">{p.description}</p>
      <Chips items={p.technologies} />
    </div>
  ),
}));

function ContactGlimpse({ icon: Icon, label, value }: { icon: typeof Mail; label: string; value: string }) {
  return (
    <div className="flex h-full flex-col justify-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-line-strong text-accent">
        <Icon size={20} />
      </span>
      <p className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-subtle">{label}</p>
      <p className="mt-1 text-xl font-semibold tracking-tight break-all text-ink">{value}</p>
    </div>
  );
}

const handle = (url: string) => url.replace(/\/$/, "").split("/").pop();

const contactMenu: MenuEntry[] = [
  {
    title: "Email",
    hint: profile.email,
    href: "#contact-email",
    preview: <ContactGlimpse icon={Mail} label="Email" value={profile.email} />,
  },
  {
    title: "Phone",
    hint: profile.phone,
    href: "#contact-phone",
    preview: <ContactGlimpse icon={Phone} label="Phone" value={profile.phone} />,
  },
  {
    title: "Location",
    hint: profile.location,
    href: "#contact-location",
    preview: <ContactGlimpse icon={MapPin} label="Location" value={profile.location} />,
  },
  {
    title: "Social profiles",
    hint: "GitHub · LinkedIn",
    href: "#contact-social",
    preview: (
      <div className="flex h-full flex-col justify-center gap-3">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-subtle">Find me on</p>
        {[
          { icon: FaGithub, name: "GitHub", url: profile.github },
          { icon: FaLinkedin, name: "LinkedIn", url: profile.linkedin },
        ].map(({ icon: Icon, name, url }) => (
          <span key={name} className="flex items-center gap-3 rounded-xl border border-line px-4 py-3">
            <Icon size={18} className="text-ink" />
            <span>
              <span className="block text-sm font-medium text-ink">{name}</span>
              <span className="block text-xs text-subtle">@{handle(url)}</span>
            </span>
          </span>
        ))}
      </div>
    ),
  },
];

/** Desktop dropdown width per menu (px); the box morphs between these as you move along the navbar */
export const navMenuWidth: Record<string, number> = {
  "#about": 640,
  "#skills": 680,
  "#experience": 600,
  "#projects": 580,
  "#contact": 540,
};

/** Dropdown content keyed by the nav item's href (also listed in the mobile menu). */
export const navMenus: Record<string, MenuEntry[]> = {
  "#about": aboutMenu,
  "#skills": skillsMenu,
  "#experience": experienceMenu,
  "#projects": projectsMenu,
  "#contact": contactMenu,
};

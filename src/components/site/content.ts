// Everything the pages show, derived from the resume data in one place.
import { Mail } from "lucide-react";
import { RESUME_DATA, SkillLevel } from "@/data/resume-data";

export const D = RESUME_DATA;

export const NAME = D.name
  .toLowerCase()
  .replace(/(^|\s|-)\w/g, (c) => c.toUpperCase());

export const TAGLINE = ["Builder.", "Tinkerer.", "Lifelong learner."];

// LinkedIn first: it's the best way to reach me.
export const CONTACTS = [
  {
    label: "LinkedIn",
    href: D.contact.social[1].url,
    icon: D.contact.social[1].icon,
    note: "Best way to reach me",
  },
  {
    label: "GitHub",
    href: D.contact.social[0].url,
    icon: D.contact.social[0].icon,
    note: "Code and open source",
  },
  {
    label: "Email",
    href: `mailto:${D.contact.email}`,
    icon: Mail,
    note: D.contact.email,
  },
];

// The focused pages, in reading order. Each page links on to the next.
export const PAGES = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/open-source", label: "Open source" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/posts", label: "Posts" },
  { href: "/contact", label: "Contact" },
];

export const MY_OPEN_SOURCE = D.projects.filter(
  (p) => "openSource" in p && p.openSource,
);

export const STATS = [
  { value: "7+", label: "years shipping across cloud, mobile and the field" },
  {
    value: String(D.projects.length),
    label: "products built, from SaaS to mobile to open source",
  },
  {
    value: String(D.moments.length + MY_OPEN_SOURCE.length),
    label: "open source projects I've contributed to",
  },
];

// Where each project was built, when it wasn't on my own.
export const BUILT_AT: Record<string, string> = {
  "Onsight NOW": "At LibreStream",
};

export const JOBS = [...D.work]
  .sort(
    (a, b) => Number(b.start.match(/\d{4}/)) - Number(a.start.match(/\d{4}/)),
  )
  .map((w) => ({
    company: w.company,
    logo: w.logo,
    title: w.title,
    link: w.link,
    start: w.start,
    end: w.end,
    badges: w.badges,
    location: w.location,
    highlights: w.highlights,
  }));

// Core skills show once, in the Core row, not again under Fluent.
const CORE = D.coreStack.map((c) => c.toLowerCase());
const inCore = (name: string) =>
  name
    .toLowerCase()
    .split("/")
    .some((n) => CORE.includes(n));

export const SKILL_ROWS = [
  { label: "Core", skills: D.coreStack },
  {
    label: "Fluent",
    skills: D.skills
      .filter((s) => s.level === SkillLevel.High && !inCore(s.name))
      .map((s) => s.name),
  },
  {
    label: "Working",
    skills: D.skills
      .filter((s) => s.level === SkillLevel.Mid && !inCore(s.name))
      .map((s) => s.name),
  },
  {
    label: "Agents",
    // every agent I use, even where it's also in Core
    skills: D.aiCoding.tools.map((t) => t.name),
  },
];

// What I'm going deeper on.
export const INTERESTS = [
  {
    key: "zk",
    title: "Zero-knowledge",
    status: "Studying",
    summary: D.zeroKnowledge.summary,
    chips: D.zeroKnowledge.topics.slice(0, 4),
    // a link to what I'm working on in ZK goes here once it's public
    link: null,
  },
  {
    key: "markets",
    title: "Markets",
    status: "Ongoing",
    summary: D.finance.summary,
    chips: D.finance.topics.slice(0, 4),
    link: { label: D.finance.theses[0].title, href: D.finance.theses[0].url },
  },
  {
    key: "agents",
    title: "Coding agents",
    status: "Daily",
    summary: D.aiCoding.summary,
    chips: D.aiCoding.tools.map((t) => t.name),
    link: null,
  },
];

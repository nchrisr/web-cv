import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import { D, JOBS, NAME } from "@/components/site/content";
import { PrintButton } from "@/components/site/print-button";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Resume" };

const strip = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

// "September 2024" → "09/2024"; anything else (like "Present") stays as it is.
function mmyyyy(date: string) {
  const [month, year] = date.trim().split(/\s+/);
  const m = MONTHS.indexOf(month?.toLowerCase());
  return m >= 0 && year ? `${String(m + 1).padStart(2, "0")}/${year}` : date;
}

// A sentence per bullet, for project descriptions written as one paragraph.
const sentences = (text: string) =>
  text
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

const social = (name: string) =>
  D.contact.social.find((s) => s.name === name)?.url;

// Email, then short labels for the links, as on the Word resume.
const HEADER_LINKS = [
  { label: D.contact.email, href: `mailto:${D.contact.email}` },
  { label: "LinkedIn", href: social("LinkedIn") },
  { label: "GitHub", href: social("GitHub") },
  { label: "Portfolio", href: "https://nchrisr.github.io/web-cv/" },
].filter((l): l is { label: string; href: string } => Boolean(l.href));

// Links look like Word's hyperlinks: blue and underlined.
const LINK = "text-[#0563C1] underline";

// Products I'd rather show off; the rest stay on the Projects page.
const PROJECTS = D.projects.filter((p) => p.title !== "Onsight NOW");

// Links the resume shows differently from the site.
const RESUME_LINK: Record<string, string> = {
  TradeShare: "https://tradeshare.app",
};

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mb-[1pt] mt-[10pt] break-after-avoid font-bold">
      {children}
    </h2>
  );
}

// A line with text on the left and something pinned to the right edge, like a Word right tab.
function Line({
  right,
  className = "",
  children,
}: {
  right?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`flex items-baseline justify-between gap-x-4 ${className}`}>
      <span className="min-w-0">{children}</span>
      {right && <span className="shrink-0">{right}</span>}
    </div>
  );
}

function Bullets({ items }: { items: ReactNode[] }) {
  return (
    <ul>
      {items.map((item, i) => (
        <li
          key={i}
          className="relative mb-[3pt] pl-[0.25in] before:absolute before:left-[0.11in] before:content-['•']"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

// The whole CV on one plain Letter sheet, built from the same data as the site. Printing it
// (or saving it as a PDF) prints only the sheet.
export default function Resume() {
  return (
    <PageShell
      href="/resume"
      title="Resume"
      intro="Everything on one sheet. Save it as a PDF to keep or share."
      sheet
    >
      <div className="mb-6 flex flex-wrap items-center gap-4 print:hidden">
        <PrintButton />
        <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-ink/45">
          Choose &quot;Save as PDF&quot; in the print dialog
        </span>
      </div>

      <div className="overflow-x-auto print:overflow-visible">
        <article
          className="resume-sheet mx-auto w-full max-w-[8.5in] bg-white px-5 py-6 text-[10.5pt] leading-[1.2] text-black shadow-2xl shadow-black/30 sm:px-[0.6in] sm:py-[0.5in]"
          style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
        >
          <header className="text-center leading-[1.38]">
            <h1 className="text-[14pt] font-bold uppercase">{NAME}</h1>
            <p className="text-[12pt]">
              {HEADER_LINKS.map((l, i) => (
                <Fragment key={l.label}>
                  {i > 0 && " | "}
                  <a href={l.href} className={LINK}>
                    {l.label}
                  </a>
                </Fragment>
              ))}
            </p>
            <p className="text-[12pt]">{D.location}</p>
          </header>

          <Heading>Education</Heading>
          {D.education.map((e) => (
            <div key={e.school} className="mb-[2pt] break-inside-avoid">
              <Line right={e.end} className="relative pl-[0.25in]">
                <span className="absolute left-[0.11in]">•</span>
                {e.degree}
              </Line>
              <p className="pl-[0.25in]">{e.school}</p>
            </div>
          ))}

          <Heading>Work History</Heading>
          {JOBS.map((j, i) => (
            <section
              key={j.company}
              className={`break-inside-avoid ${i ? "mt-[6pt]" : ""}`}
            >
              <Line
                className="mb-[2pt] italic"
                right={`${mmyyyy(j.start)} to ${mmyyyy(j.end)}`}
              >
                {j.title} at {j.company.trim()}
                {j.location && `, ${j.location}`}
              </Line>
              <Bullets items={j.highlights} />
            </section>
          ))}

          <Heading>Projects</Heading>
          {PROJECTS.map((p, i) => (
            <section
              key={p.title}
              className={`break-inside-avoid ${i ? "mt-[6pt]" : ""}`}
            >
              <Line
                className="mb-[2pt] italic"
                right={"openSource" in p && p.openSource ? "Open source" : null}
              >
                {p.title} |{" "}
                <a href={RESUME_LINK[p.title] ?? p.link.href} className={LINK}>
                  {RESUME_LINK[p.title] ?? p.link.href}
                </a>
              </Line>
              <Bullets items={sentences(p.description)} />
            </section>
          ))}

          <Heading>Open Source Contributions</Heading>
          <Bullets
            items={D.moments.map((m) => (
              <>
                <a href={m.url} className={`${LINK} italic`}>
                  {m.repo}
                </a>
                <i>:</i> {m.description}
              </>
            ))}
          />

          <Heading>Skills</Heading>
          <Bullets
            items={D.resumeSkills.map((r) => (
              <>
                <i>{r.label}:</i> {r.skills.join(", ")}
              </>
            ))}
          />
        </article>
      </div>
    </PageShell>
  );
}

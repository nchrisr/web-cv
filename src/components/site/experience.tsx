"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export type Job = {
  company: string;
  logo: StaticImageData;
  title: string;
  link: string;
  start: string;
  end: string;
  badges: string[];
  highlights: string[];
};

const FIRST = 2017;
const LAST = 2026;

const year = (s: string) => Number(s.match(/\d{4}/)?.[0] ?? LAST);
const span = (j: Job) => {
  const a = year(j.start);
  const b = year(j.end);
  return a === b ? `${a}` : `${a}–${String(b).slice(2)}`;
};

function Logo({
  src,
  className = "",
}: {
  src: StaticImageData;
  className?: string;
}) {
  return (
    <span
      className={`grid shrink-0 place-items-center overflow-hidden rounded-xl bg-white ring-1 ring-ink/5 ${className}`}
    >
      <Image src={src} alt="" className="size-[70%] object-contain" />
    </span>
  );
}

function Detail({ job }: { job: Job }) {
  const a = year(job.start);
  const b = year(job.end);
  const left = ((a - FIRST) / (LAST + 1 - FIRST)) * 100;
  const width = Math.max(4, ((b + 1 - a) / (LAST + 1 - FIRST)) * 100);
  return (
    <div
      key={job.company}
      className="spectra-swap rounded-2xl bg-raised p-6 text-ink shadow-2xl shadow-black/20 ring-1 ring-ink/10 print:bg-transparent print:p-0 print:shadow-none md:p-8"
    >
      <p className="text-sm text-ink/50">
        {job.start} – {job.end}
        {job.badges.length ? ` · ${job.badges.join(" · ")}` : ""}
      </p>
      <div className="mt-3 flex items-center gap-4">
        <Logo src={job.logo} className="size-12" />
        <h3 className="font-display text-2xl font-bold uppercase leading-tight md:text-3xl">
          {job.company.trim()}
        </h3>
      </div>
      <p className="mt-3 text-sm text-ink/70">{job.title}</p>

      {/* Where this role sits in the timeline */}
      <div className="mt-6 print:hidden">
        <div className="relative h-1.5 rounded-full bg-ink/10">
          <div
            className="spectra-bar absolute inset-y-0 rounded-full shadow-[0_0_16px_rgba(56,189,248,0.6)] transition-all duration-500"
            style={{ left: `${left}%`, width: `${width}%` }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-ink/35">
          <span>{FIRST}</span>
          <span>{LAST}</span>
        </div>
      </div>

      <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-ink/75">
        {job.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="mt-2.5 size-1 shrink-0 rounded-full bg-[#38bdf8]" />
            {h}
          </li>
        ))}
      </ul>
      <a
        href={job.link}
        target="_blank"
        rel="noreferrer"
        className="mt-6 inline-flex items-center gap-1 text-sm text-ink/60 transition-colors hover:text-ink print:hidden"
      >
        {job.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
        <ArrowUpRight className="size-4" />
      </a>
    </div>
  );
}

// When no role is picked, the card shows every role on one timeline, with none singled out.
function Overview({
  jobs,
  onPick,
}: {
  jobs: Job[];
  onPick: (i: number) => void;
}) {
  return (
    <div className="spectra-swap rounded-2xl bg-raised p-6 text-ink shadow-2xl shadow-black/20 ring-1 ring-ink/10 md:p-8">
      <p className="text-sm text-ink/50">
        {FIRST} – {LAST} · pick a role to read more
      </p>
      <ul className="mt-6 space-y-4">
        {jobs.map((job, i) => {
          const a = year(job.start);
          const b = year(job.end);
          const left = ((a - FIRST) / (LAST + 1 - FIRST)) * 100;
          const width = Math.max(4, ((b + 1 - a) / (LAST + 1 - FIRST)) * 100);
          return (
            <li key={job.company}>
              <button
                onClick={() => onPick(i)}
                className="group w-full text-left"
              >
                <span className="flex items-center gap-2 text-sm text-ink/75 transition-colors group-hover:text-ink">
                  <Logo src={job.logo} className="size-6 rounded-md" />
                  {job.company.trim()}
                </span>
                <span className="relative mt-2 block h-1.5 rounded-full bg-ink/10">
                  <span
                    className="spectra-bar absolute inset-y-0 rounded-full opacity-70 transition-opacity group-hover:opacity-100"
                    style={{ left: `${left}%`, width: `${width}%` }}
                  />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex justify-between text-[11px] text-ink/35">
        <span>{FIRST}</span>
        <span>{LAST}</span>
      </div>
    </div>
  );
}

// Rows on the left, all equal. Pick one and the dark card on the right shows what I did there;
// pick it again to go back to the timeline. On phones the details open under the row instead.
export function Experience({ jobs }: { jobs: Job[] }) {
  const [picked, setPicked] = useState<number | null>(null);
  const toggle = (i: number) => setPicked((p) => (p === i ? null : i));

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_minmax(0,30rem)] lg:gap-16">
      <ul className="border-t border-ink/10">
        {jobs.map((job, i) => (
          <li key={job.company} className="border-b border-ink/10">
            <button
              onClick={() => toggle(i)}
              aria-expanded={picked === i}
              className="group grid w-full grid-cols-[4.75rem_2.5rem_1fr_auto] items-center gap-3 py-5 text-left md:grid-cols-[7rem_2.75rem_1fr_auto] md:gap-4"
            >
              <span className="font-mono text-base text-ink/60 md:text-lg">
                {span(job)}
              </span>
              <Logo src={job.logo} className="size-10 md:size-11" />
              <span>
                <span className="block font-medium text-ink">
                  {job.company.trim()}
                </span>
                <span className="block text-sm text-ink/55">{job.title}</span>
              </span>
              <ChevronRight
                className={`size-4 text-ink/35 transition-transform duration-300 group-hover:text-ink/70 ${
                  picked === i ? "rotate-90 lg:rotate-0" : ""
                }`}
              />
            </button>
            {/* Phones: details inline. Print: every role's details. */}
            <div
              className={`pb-6 lg:hidden ${
                picked === i ? "block" : "hidden print:block"
              }`}
            >
              <Detail job={job} />
            </div>
          </li>
        ))}
      </ul>
      <div className="hidden print:hidden lg:block">
        <div className="sticky top-10">
          {picked === null ? (
            <Overview jobs={jobs} onPick={setPicked} />
          ) : (
            <Detail job={jobs[picked]} />
          )}
        </div>
      </div>
    </div>
  );
}

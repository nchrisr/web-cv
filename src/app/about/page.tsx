import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { D, INTERESTS, STATS } from "@/components/site/content";
import { Reveal } from "@/components/site/reveal";
import { PageShell, Section } from "@/components/site/shell";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <PageShell href="/about" title="About" intro={D.about}>
      <Reveal>
        <p className="max-w-[65ch] text-[15px] leading-relaxed text-ink/80">
          {D.summary}
        </p>
      </Reveal>

      <Reveal className="mt-14">
        <div className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 ring-1 ring-ink/10 sm:grid-cols-3">
          {STATS.map((s) => (
            <div key={s.label} className="bg-paper/90 px-6 py-8">
              <span className="spectra-text font-display text-5xl font-bold">
                {s.value}
              </span>
              <p className="mt-2 text-sm text-ink/60">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Section label="Going deeper" className="mt-20">
        <ol className="border-t border-ink/15">
          {INTERESTS.map((it, i) => (
            <li key={it.key} className="border-b border-ink/15">
              <Reveal delay={i * 70}>
                <div className="grid gap-3 py-7 md:grid-cols-[2.5rem_13rem_1fr_auto] md:items-baseline md:gap-6">
                  <span className="font-mono text-xs text-ink/35">
                    0{i + 1}
                  </span>
                  <h3 className="font-display text-2xl font-bold uppercase">
                    {it.title}
                  </h3>
                  <p className="max-w-[60ch] text-sm leading-relaxed text-ink/65">
                    {it.summary}
                    {it.link && (
                      <a
                        href={it.link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-2 inline-flex items-center gap-1 text-tint hover:underline"
                      >
                        {it.link.label}
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )}
                  </p>
                  <span className="w-fit rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.15em] text-tint ring-1 ring-tint/35">
                    {it.status}
                  </span>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section label="Education" className="mt-20">
        <ul className="grid gap-4 md:grid-cols-2">
          {D.education.map((e) => (
            <li key={e.school}>
              <a
                href={e.link}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-start gap-4 rounded-2xl bg-raised/80 p-5 ring-1 ring-ink/10 transition-colors hover:ring-ink/25"
              >
                <span className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-xl bg-white">
                  <Image
                    src={e.logo}
                    alt=""
                    className="size-8 object-contain"
                  />
                </span>
                <span>
                  <span className="block font-medium group-hover:underline">
                    {e.school}
                  </span>
                  <span className="mt-1 block text-sm text-ink/65">
                    {e.degree}
                  </span>
                  <span className="mt-1 block font-mono text-[11px] text-ink/45">
                    {e.start} · {e.end}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </PageShell>
  );
}

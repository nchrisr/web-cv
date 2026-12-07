import type { Metadata } from "next";
import { SKILL_ROWS } from "@/components/site/content";
import { Reveal } from "@/components/site/reveal";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Skills" };

export default function Skills() {
  return (
    <PageShell
      href="/skills"
      title="Skills"
      intro="The tools I reach for, from the ones I use every day to the ones I'm still growing into."
    >
      <ul className="border-t border-ink/15">
        {SKILL_ROWS.map((row, i) => (
          <li key={row.label} className="border-b border-ink/15">
            <Reveal delay={i * 70}>
              <div className="grid gap-4 py-8 md:grid-cols-[12rem_1fr]">
                <h2 className="font-display text-3xl font-bold uppercase">
                  {row.label}
                </h2>
                <div className="flex flex-wrap gap-2">
                  {row.skills.map((s) => (
                    <span
                      key={s}
                      className={`rounded-full px-3 py-1.5 text-sm ${
                        i === 0
                          ? "bg-ink text-paper"
                          : "bg-ink/[0.07] text-ink/80 ring-1 ring-ink/10"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}

import Image from "next/image";
import { ArrowUpRight, BadgeCheck, CheckCircle2 } from "lucide-react";
import { BUILT_AT, D, MY_OPEN_SOURCE } from "./content";
import { Reveal } from "./reveal";

// One colour per project, for its glow.
const HUES = ["#38bdf8", "#34d399", "#a78bfa", "#fbbf24", "#60a5fa"];

// One large card, two beside it, two below.
const SPANS = [
  "lg:col-span-4 lg:row-span-2",
  "lg:col-span-2",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function ProjectCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
      {D.projects.map((p, i) => {
        const hue = HUES[i % HUES.length];
        const big = i === 0;
        const onGitHub = p.link.href.includes("github.com");
        return (
          <Reveal
            key={p.title}
            delay={(i % 3) * 90}
            className={`h-full min-w-0 ${SPANS[i] ?? "lg:col-span-2"} ${
              big ? "sm:col-span-2" : ""
            }`}
          >
            <a
              href={p.link.href}
              target="_blank"
              rel="noreferrer"
              className={`group relative flex h-full flex-col overflow-hidden rounded-3xl bg-raised/95 ring-1 ring-ink/10 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:ring-ink/25 ${
                big ? "min-h-[420px] p-8 md:p-10" : "min-h-[260px] p-6 md:p-7"
              }`}
            >
              {/* the project's colour, glowing from the corner */}
              <span
                className="absolute -right-24 -top-24 size-72 rounded-full opacity-30 blur-3xl transition-opacity duration-500 group-hover:opacity-60"
                style={{ background: hue }}
              />
              <span
                className="absolute inset-x-8 top-0 h-px opacity-60 transition-opacity group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${hue}, transparent)`,
                }}
              />
              {big && (
                <Image
                  src={p.logo}
                  alt=""
                  className="pointer-events-none absolute -bottom-16 -right-10 size-80 rotate-[-8deg] object-contain opacity-[0.06] grayscale transition-transform duration-700 group-hover:rotate-0 group-hover:scale-105"
                />
              )}

              <div className="relative flex items-center gap-3">
                <span
                  className={`grid place-items-center overflow-hidden rounded-2xl bg-white ${
                    big ? "size-16" : "size-12"
                  }`}
                  style={{ boxShadow: `0 10px 40px -10px ${hue}` }}
                >
                  <Image
                    src={p.logo}
                    alt=""
                    className={
                      big ? "size-11 object-contain" : "size-8 object-contain"
                    }
                  />
                </span>
                <span className="rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink/70 ring-1 ring-ink/15">
                  {BUILT_AT[p.title] ??
                    ("openSource" in p && p.openSource
                      ? "Open source"
                      : "Built by me")}
                </span>
              </div>

              <h3
                className={`relative mt-6 font-display font-bold uppercase leading-[0.95] tracking-tight ${
                  big ? "text-5xl md:text-6xl" : "text-3xl"
                }`}
              >
                {p.title}
              </h3>
              <p
                className={`relative mt-3 leading-relaxed text-ink/70 ${
                  big ? "max-w-[46ch] text-base md:text-lg" : "text-sm"
                }`}
              >
                {p.description}
              </p>

              <div className="relative mt-auto flex flex-wrap items-end justify-between gap-4 pt-8">
                <span className="flex max-w-[80%] flex-wrap gap-1.5">
                  {p.techStack.slice(0, big ? 6 : 4).map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-ink/[0.06] px-2.5 py-1 text-[11px] text-ink/65"
                    >
                      {t}
                    </span>
                  ))}
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-ink/70 transition-colors group-hover:text-ink">
                  {onGitHub ? "GitHub" : "Visit"}
                  <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          </Reveal>
        );
      })}
    </div>
  );
}

export function OpenSource() {
  return (
    <>
      {/* My own open source projects are the cards above; link back to them here. */}
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-ink/55">My own, in the open</span>
        {MY_OPEN_SOURCE.map((p) => (
          <a
            key={p.title}
            href={p.link.href}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-raised py-1 pl-1 pr-3 ring-1 ring-ink/15 transition-colors hover:ring-tint/50"
          >
            <span className="grid size-6 place-items-center overflow-hidden rounded-full bg-white">
              <Image src={p.logo} alt="" className="size-4 object-contain" />
            </span>
            {p.title}
            <ArrowUpRight className="size-3.5 text-ink/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        ))}
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {D.moments.map((m, i) => (
          <Reveal key={m.repo} delay={(i % 2) * 90} className="h-full min-w-0">
            <div className="flex h-full flex-col rounded-2xl bg-raised/95 p-6 ring-1 ring-ink/10">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={m.url}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all font-mono text-sm text-ink/80 underline-offset-4 hover:underline"
                >
                  {m.repo}
                </a>
                <span className="inline-flex items-center gap-1 rounded-full bg-tint/10 px-2 py-0.5 text-[11px] font-medium text-tint ring-1 ring-inset ring-tint/25">
                  <BadgeCheck className="size-3" />
                  {m.label}
                </span>
              </div>
              <p className="mt-3 text-lg font-medium leading-snug">
                {m.description}
              </p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/65">
                {m.points.map((pt) => (
                  <li key={pt.text} className="flex gap-3">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-tint/60" />
                    <span>
                      {pt.url ? (
                        <a
                          href={pt.url}
                          target="_blank"
                          rel="noreferrer"
                          className="hover:underline"
                        >
                          {pt.text}
                        </a>
                      ) : (
                        pt.text
                      )}
                      {"badge" in pt && pt.badge && (
                        <span className="ml-2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-emerald-500/10 px-2 py-0.5 align-middle text-[11px] font-medium text-emerald-500 ring-1 ring-inset ring-emerald-500/25">
                          <CheckCircle2 className="size-3" />
                          {pt.badge}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </>
  );
}

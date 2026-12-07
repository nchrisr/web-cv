import type { Metadata } from "next";
import { Fragment } from "react";
import { MapPin } from "lucide-react";
import { CodeArc } from "@/components/site/arc";
import { CONTACTS, D, NAME, PAGES, TAGLINE } from "@/components/site/content";
import { Scramble } from "@/components/site/motion";
import { Nodes } from "@/components/site/nodes";
import { Toggles } from "@/components/site/theme";

export const metadata: Metadata = {
  title: { absolute: "Rodney N-Chris · Builder, tinkerer, lifelong learner" },
  description: D.about,
};

// The hub: the name, the arc of words, and a way into each page. Nothing to scroll through.
export default function Home() {
  return (
    <main className="relative flex min-h-[100svh] flex-col items-center overflow-hidden bg-[radial-gradient(ellipse_70%_55%_at_50%_100%,rgb(var(--glow)/0.28),transparent),linear-gradient(180deg,rgb(var(--paper-deep)),rgb(var(--paper)))] px-6 pb-10 pt-8 text-center text-ink">
      <header className="flex w-full items-center justify-between">
        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
          <MapPin className="size-3.5" />
          {D.location}
        </span>
        <Toggles />
      </header>

      <h1
        className="spectra-fade-up relative mt-10 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.04em] sm:mt-16 md:mt-20"
        style={{ animationDelay: "120ms" }}
      >
        {/* each word stays whole, so "N-Chris" never breaks at the hyphen */}
        {NAME.split(" ").map((w, i) => (
          <Fragment key={w}>
            {i > 0 && " "}
            <span className="whitespace-nowrap">
              <Scramble text={w} hover={false} delay={i * 120} />
            </span>
          </Fragment>
        ))}
      </h1>
      <p
        className="spectra-fade-up spectra-text relative mt-5 font-mono text-[clamp(1rem,2.4vw,1.6rem)] font-medium leading-snug"
        style={{ animationDelay: "260ms" }}
      >
        {"> "}
        {TAGLINE.join(" ")}
        <span
          aria-hidden
          className="spectra-cursor ml-1 inline-block h-[1em] w-[0.55em] translate-y-[0.12em] bg-tint"
        />
      </p>
      <p
        className="spectra-fade-up relative mt-6 max-w-[56ch] text-[15px] leading-relaxed text-ink/70"
        style={{ animationDelay: "380ms" }}
      >
        {D.about}
      </p>
      <div
        className="spectra-fade-up relative mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
        style={{ animationDelay: "480ms" }}
      >
        {CONTACTS.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.href.startsWith("mailto:") ? undefined : "_blank"}
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-ink/60 transition-colors hover:text-ink"
          >
            <c.icon className="size-4" />
            {c.label}
          </a>
        ))}
      </div>

      {/* the arc rises behind the way in */}
      <CodeArc
        id="arc-home"
        className="spectra-rise absolute inset-x-0 bottom-0 h-[52svh] min-h-[300px]"
      />
      <div className="relative z-10 mt-auto w-full pt-8 sm:pt-16">
        <div className="flex justify-center">
          <Nodes items={[...PAGES, { href: "/resume", label: "Resume" }]} />
        </div>
      </div>
    </main>
  );
}

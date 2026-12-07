import { TLink as Link } from "./transitions";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { CONTACTS, PAGES } from "./content";
import { FlowField } from "./flow";
import { Toggles } from "./theme";

// One focused page: back to the hub, a big title, the content, and a link on to the next page.
// Behind it, rows of words drift past, blurred, so the page stays calm.
export function PageShell({
  href,
  title,
  intro,
  sheet = false,
  children,
}: {
  href: string;
  title: string;
  intro?: string;
  // the page holds a printable sheet: printing shows only that, flowing over as many pages as it needs
  sheet?: boolean;
  children: React.ReactNode;
}) {
  const i = PAGES.findIndex((p) => p.href === href);
  const next = i >= 0 ? PAGES[(i + 1) % PAGES.length] : null;
  const chrome = sheet ? "print:hidden" : "";

  return (
    <div
      className={`relative min-h-screen overflow-hidden bg-paper text-ink ${
        sheet ? "print:min-h-0 print:overflow-visible print:bg-white" : ""
      }`}
    >
      <FlowField className="fixed inset-0 size-full opacity-[0.14] print:hidden" />
      <span className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_0%,transparent,rgb(var(--paper)/0.85))] print:hidden" />

      <div
        className={`relative mx-auto max-w-5xl px-6 pb-24 pt-8 md:px-10 ${
          sheet ? "print:max-w-none print:p-0" : ""
        }`}
      >
        <header className="flex items-center justify-between print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55 transition-colors hover:text-ink"
          >
            <ArrowLeft className="size-3.5" />
            Back
          </Link>
          <Toggles />
        </header>

        <h1
          className={`${chrome} spectra-fade-up mt-16 font-display text-[clamp(2.5rem,9vw,5.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] md:mt-24`}
        >
          {title}
        </h1>
        <div className={`${chrome} mt-8 h-px bg-ink/15`} />
        {intro && (
          <p
            className={`${chrome} mt-8 max-w-[60ch] text-base leading-relaxed text-ink/70 md:text-lg`}
          >
            {intro}
          </p>
        )}

        <main className={`mt-12 ${sheet ? "print:mt-0" : ""}`}>{children}</main>

        <footer className="mt-24 flex flex-col gap-6 border-t border-ink/15 pt-8 print:hidden sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-5 text-ink/55">
            {CONTACTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={c.label}
                className="transition-colors hover:text-ink"
              >
                <c.icon className="size-4" />
              </a>
            ))}
          </div>
          {next && (
            <Link
              href={next.href}
              className="group inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-ink"
            >
              <span className="text-ink/35">Next</span>
              {next.label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </footer>
      </div>
    </div>
  );
}

// A small section heading inside a page.
export function Section({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/50">
        {label}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

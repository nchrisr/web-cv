import type { Metadata } from "next";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CONTACTS, D } from "@/components/site/content";
import { Scramble } from "@/components/site/motion";
import { Reveal } from "@/components/site/reveal";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <PageShell
      href="/contact"
      title="Contact"
      intro="Building something, hiring, or want to talk ZK, energy or markets? LinkedIn is the quickest way to reach me."
    >
      <ul className="border-t border-ink/15">
        {CONTACTS.map((c, i) => (
          <li key={c.label} className="border-b border-ink/15">
            <Reveal delay={i * 70}>
              <a
                href={c.href}
                target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                rel="noreferrer"
                className="group flex items-center gap-5 py-7"
              >
                <c.icon className="size-6 shrink-0 text-ink/50 transition-colors group-hover:text-tint" />
                <span className="min-w-0">
                  <span className="block font-display text-3xl font-bold uppercase transition-colors group-hover:text-tint md:text-5xl">
                    <Scramble text={c.label} />
                  </span>
                  <span className="mt-1 block truncate font-mono text-xs text-ink/50">
                    {c.note}
                  </span>
                </span>
                <ArrowUpRight className="ml-auto size-6 shrink-0 text-ink/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-tint" />
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-ink/45">
        <MapPin className="size-4" />
        Based in {D.location}
      </p>
    </PageShell>
  );
}

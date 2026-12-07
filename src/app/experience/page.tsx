import type { Metadata } from "next";
import { TLink as Link } from "@/components/site/transitions";
import { ArrowRight } from "lucide-react";
import { JOBS } from "@/components/site/content";
import { Experience } from "@/components/site/experience";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Experience" };

export default function ExperiencePage() {
  return (
    <PageShell
      href="/experience"
      title="Experience"
      intro="Where I've worked, newest first. Pick a role to see what I did there."
    >
      <Experience jobs={JOBS} />
      <Link
        href="/resume"
        className="group mt-12 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-tint hover:underline"
      >
        View and download the full resume
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </PageShell>
  );
}

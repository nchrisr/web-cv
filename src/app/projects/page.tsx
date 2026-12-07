import type { Metadata } from "next";
import { ProjectCards } from "@/components/site/cards";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Projects" };

export default function Projects() {
  return (
    <PageShell
      href="/projects"
      title="Projects"
      intro="Products I've shipped on my own, in the open, and with the teams I've worked in."
    >
      <ProjectCards />
    </PageShell>
  );
}

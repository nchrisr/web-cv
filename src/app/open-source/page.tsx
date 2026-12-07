import type { Metadata } from "next";
import { OpenSource } from "@/components/site/cards";
import { PageShell } from "@/components/site/shell";

export const metadata: Metadata = { title: "Open source" };

export default function OpenSourcePage() {
  return (
    <PageShell
      href="/open-source"
      title="Open source"
      intro="What I've built in the open, and the contributions and proud moments in other people's projects."
    >
      <OpenSource />
    </PageShell>
  );
}

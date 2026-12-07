"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { D } from "./content";

type Post = { title: string; description: string; kind: string; url: string };

const GROUPS: { id: string; label: string; posts: Post[]; empty?: string }[] = [
  {
    id: "markets",
    label: "Financial markets",
    posts: D.finance.theses.map((t) => ({
      title: t.title,
      description: t.description,
      kind: `${t.type} · TradeShare`,
      url: t.url,
    })),
  },
  {
    id: "zk",
    label: "ZK",
    posts: [],
    empty:
      "Notes on zero-knowledge proofs and the circuits I'm building are on the way.",
  },
];

// Posts grouped by category. A pill picks the group; All shows every group in turn.
export function PostList() {
  const [pick, setPick] = useState("all");
  const shown = pick === "all" ? GROUPS : GROUPS.filter((g) => g.id === pick);
  const pills = [
    {
      id: "all",
      label: "All",
      count: GROUPS.reduce((n, g) => n + g.posts.length, 0),
    },
    ...GROUPS.map((g) => ({ id: g.id, label: g.label, count: g.posts.length })),
  ];

  return (
    <div>
      <div
        role="tablist"
        aria-label="Post categories"
        className="flex flex-wrap gap-2"
      >
        {pills.map((p) => (
          <button
            key={p.id}
            role="tab"
            aria-selected={pick === p.id}
            onClick={() => setPick(p.id)}
            className={`rounded-full px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] ring-1 transition-colors ${
              pick === p.id
                ? "bg-ink text-paper ring-ink"
                : "text-ink/70 ring-ink/20 hover:text-ink hover:ring-ink/40"
            }`}
          >
            {p.label}
            <span className="ml-2 opacity-60">{p.count}</span>
          </button>
        ))}
      </div>

      <div key={pick} className="spectra-swap">
        {shown.map((g) => (
          <section key={g.id} className="mt-12">
            {pick === "all" && (
              <h2 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/45">
                {g.label}
              </h2>
            )}
            {g.posts.length ? (
              <ul className="mt-4 border-t border-ink/15">
                {g.posts.map((t) => (
                  <li key={t.url} className="border-b border-ink/15">
                    <a
                      href={t.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex items-start justify-between gap-6 py-7"
                    >
                      <span>
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">
                          {t.kind}
                        </span>
                        <span className="mt-2 block font-display text-2xl font-bold uppercase transition-colors group-hover:text-tint md:text-3xl">
                          {t.title}
                        </span>
                        <span className="mt-2 block max-w-[60ch] text-sm text-ink/65">
                          {t.description}
                        </span>
                      </span>
                      <ArrowUpRight className="mt-6 size-5 shrink-0 text-ink/40 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-tint" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 rounded-2xl border border-dashed border-ink/25 p-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-tint">
                  Coming soon
                </span>
                <p className="mt-3 max-w-[60ch] text-ink/70">{g.empty}</p>
              </div>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}

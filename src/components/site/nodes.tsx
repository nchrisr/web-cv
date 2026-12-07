"use client";

import { TLink as Link } from "./transitions";
import { useState } from "react";
import { CharField, Scramble } from "./motion";

const CLOUD = [{ x: 0.5, y: 0.5, rx: 66, ry: 28, count: 240 }];

// The way into each page: a label inside a small cloud of characters that brightens on hover.
export function Nodes({ items }: { items: { href: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <nav
      aria-label="Pages"
      className="grid w-full max-w-6xl grid-cols-2 gap-x-1 gap-y-1 min-[480px]:grid-cols-4 lg:grid-cols-8"
    >
      {items.map((p, i) => (
        <Link
          key={p.href}
          href={p.href}
          onMouseEnter={() => setActive(p.href)}
          onMouseLeave={() => setActive(null)}
          onFocus={() => setActive(p.href)}
          onBlur={() => setActive(null)}
          className="group relative grid h-[4.5rem] place-items-center sm:h-24"
        >
          <CharField
            clouds={CLOUD}
            fit={150}
            active={active === p.href ? 0 : -1}
            className="absolute inset-0 size-full opacity-80 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="relative whitespace-nowrap rounded-md bg-paper/85 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-ink/85 ring-1 ring-ink/10 transition-colors group-hover:text-tint group-hover:ring-tint/40 sm:px-2.5 sm:text-[11px] sm:tracking-[0.18em]">
            <Scramble text={p.label} delay={500 + i * 110} />
          </span>
        </Link>
      ))}
    </nav>
  );
}

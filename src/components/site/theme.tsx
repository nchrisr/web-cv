"use client";

import { useEffect, useState } from "react";

type Key = "theme" | "palette";

function useAttr(key: Key, fallback: string) {
  const [value, setValue] = useState(fallback);
  useEffect(() => {
    setValue(document.documentElement.dataset[key] ?? fallback);
  }, [key, fallback]);
  const set = (v: string) => {
    document.documentElement.dataset[key] = v;
    try {
      localStorage.setItem(key, v);
    } catch {}
    setValue(v);
  };
  return [value, set] as const;
}

const pill =
  "font-mono text-[11px] uppercase tracking-[0.18em] text-ink/55 transition-colors hover:text-ink";

// [DARK] / [LIGHT]
export function ThemeToggle() {
  const [theme, setTheme] = useAttr("theme", "dark");
  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      onClick={() => setTheme(next)}
      className={pill}
      aria-label={`Switch to ${next} mode`}
    >
      [{next}]
    </button>
  );
}

// Charcoal by default, with deep blue a click away.
export function PaletteToggle() {
  const [palette, setPalette] = useAttr("palette", "charcoal");
  const next = palette === "blue" ? "charcoal" : "blue";
  return (
    <button
      onClick={() => setPalette(next)}
      className={pill}
      aria-label={`Switch to the ${next} palette`}
    >
      [{next}]
    </button>
  );
}

export function Toggles({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-4 print:hidden ${className}`}>
      <PaletteToggle />
      <ThemeToggle />
    </div>
  );
}

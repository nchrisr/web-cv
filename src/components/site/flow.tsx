"use client";

import { useEffect, useRef } from "react";
import { rand, whenFont } from "./glyphs";

// A faint flow behind each page: rows of ones and zeros, with the odd market move, drifting
// left to right. Each row is drawn once to an image and slid along, so it glides.
const MOVES = ["▲ 1.8%", "▼ 0.6%", "▲ 3.2%", "▼ 2.4%", "▲ 0.9%", "▼ 1.1%"];
const ROW = 46; // px between rows
const SIZE = 12;

function rowText(seed: number) {
  const parts: { text: string; tone: 0 | 1 | 2 }[] = [];
  let len = 0;
  for (let n = seed * 97; len < 220; n++) {
    const r = rand(n);
    let text: string;
    let tone: 0 | 1 | 2 = 0;
    if (r < 0.12) {
      text = MOVES[Math.floor(rand(n + 11) * MOVES.length)];
      tone = text.startsWith("▲") ? 1 : 2;
    } else {
      const bits = 4 + Math.floor(rand(n + 5) * 12);
      text = Array.from({ length: bits }, (_, b) =>
        rand(n * 7 + b) < 0.5 ? "0" : "1",
      ).join("");
    }
    parts.push({ text: text + "   ", tone });
    len += text.length + 3;
  }
  return parts;
}

export function FlowField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family = getComputedStyle(canvas).fontFamily;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let strips: { img: HTMLCanvasElement; width: number; speed: number }[] = [];
    let ready = false;

    // Draw each row of text once, at the screen's pixel density.
    const build = () => {
      if (!ready) return;
      const light = document.documentElement.dataset.theme === "light";
      const tint =
        getComputedStyle(canvas).getPropertyValue("--tint").trim() ||
        "125 211 252";
      const up = light ? "#059669" : "#34d399";
      const down = light ? "#e11d48" : "#fb7185";
      const rows = Math.ceil(h / ROW) + 1;
      strips = Array.from({ length: rows }, (_, r) => {
        const parts = rowText(r + 1);
        const adv = SIZE * 0.6;
        const chars = parts.reduce((n, p) => n + p.text.length, 0);
        const width = chars * adv;
        const img = document.createElement("canvas");
        img.width = Math.ceil(width * dpr);
        img.height = Math.ceil(ROW * dpr);
        const g = img.getContext("2d")!;
        g.scale(dpr, dpr);
        g.font = `${SIZE}px ${family}`;
        g.textBaseline = "middle";
        let x = 0;
        parts.forEach((p) => {
          g.fillStyle =
            p.tone === 1 ? up : p.tone === 2 ? down : `rgb(${tint} / 0.8)`;
          g.fillText(p.text, x, ROW / 2);
          x += p.text.length * adv;
        });
        return { img, width, speed: 10 + rand(r + 40) * 16 };
      });
      if (still) draw(0);
    };

    const draw = (t: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      strips.forEach((s, r) => {
        const shift = ((t / 1000) * s.speed) % s.width;
        // slide right; tile the strip so the row never runs out
        for (let x = shift - s.width; x < w; x += s.width) {
          ctx.drawImage(
            s.img,
            x * dpr,
            r * ROW * dpr,
            s.img.width,
            s.img.height,
          );
        }
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      build();
    };

    let raf = 0;
    const loop = (t: number) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const mo = new MutationObserver(build);
    mo.observe(document.documentElement, { attributes: true });
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    whenFont(family, () => {
      ready = true;
      build();
      if (!still) raf = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`pointer-events-none font-mono ${className}`}
    />
  );
}

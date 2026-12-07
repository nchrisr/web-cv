"use client";

import { useEffect, useRef } from "react";
import { makeAtlas, rand, stamp, whenFont, type Atlas } from "./glyphs";

// The arc on the home page: nested half-ellipses carrying ones and zeros, words from my world,
// and the odd market move. Each character is stamped from a pre-drawn image so the flow glides.
const W = 1600;
const BASE = 760;
const SEP = "  ·  ";

export const WORDS = [
  "EV charging",
  "V2G",
  "energy",
  "sustainability",
  "ZK proofs",
  "privacy",
  "Rust",
  "Python",
  "agents",
  "learning",
  "curiosity",
  "build",
  "ship",
  "iterate",
  "TradeShare",
  "field teams",
  "ask why",
];

const MOVES = [
  "▲ 1.8%",
  "▼ 0.6%",
  "▲ 3.2%",
  "▼ 2.4%",
  "▲ 0.9%",
  "▼ 1.1%",
  "▲ 4.7%",
];

type Line = {
  rx: number;
  ry: number;
  size: number;
  speed: number; // px per second along the line; negative runs right to left
  text: string;
  tone: Uint8Array; // per character: 0 plain, 1 up, 2 down
  opacity: number;
};

const LINES: Line[] = Array.from({ length: 14 }, (_, i) => {
  const t = i / 13;
  let text = "";
  let n = i * 41;
  while (text.length < 280) {
    n += 1;
    const r = rand(n);
    let word: string;
    if (r < 0.45) {
      // a run of bits
      const bits = 4 + Math.floor(rand(n + 700) * 9);
      word = Array.from({ length: bits }, (_, b) =>
        rand(n * 13 + b) < 0.5 ? "0" : "1",
      ).join("");
    } else if (r < 0.58) {
      word = MOVES[Math.floor(rand(n + 300) * MOVES.length)];
    } else {
      word = WORDS[Math.floor(rand(n + 500) * WORDS.length)];
    }
    text += word + SEP;
  }
  const tone = new Uint8Array(text.length);
  // up moves green, down moves red
  text.split(SEP).reduce((at, word) => {
    if (word.startsWith("▲")) tone.fill(1, at, at + word.length);
    if (word.startsWith("▼")) tone.fill(2, at, at + word.length);
    return at + word.length + SEP.length;
  }, 0);
  return {
    rx: 560 + t * 260,
    ry: 300 + t * 230,
    size: 11 + rand(i + 3) * 5,
    speed: (16 + rand(i + 21) * 18) * (i % 2 ? -1 : 1),
    text,
    tone,
    opacity: 0.45 + rand(i + 9) * 0.5,
  };
});

const CHARS = LINES.map((l) => l.text).join("");

// Arc-length table for a half-ellipse from left to right, so things move at an even pace.
function table(rx: number, ry: number, steps = 480) {
  const pts: { x: number; y: number; a: number; d: number }[] = [];
  let d = 0;
  let px = W / 2 - rx;
  let py = BASE;
  for (let s = 0; s <= steps; s++) {
    const th = Math.PI - (s / steps) * Math.PI;
    const x = W / 2 + rx * Math.cos(th);
    const y = BASE - ry * Math.sin(th);
    d += Math.hypot(x - px, y - py);
    const a = Math.atan2(ry * Math.cos(th), rx * Math.sin(th)); // tangent angle
    pts.push({ x, y, a, d });
    px = x;
    py = y;
  }
  return pts;
}

// The point at distance d along the line, blended between the two nearest samples.
const P = { x: 0, y: 0, a: 0 };
function at(pts: ReturnType<typeof table>, d: number) {
  let lo = 0;
  let hi = pts.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (pts[mid].d < d) lo = mid + 1;
    else hi = mid;
  }
  const b = pts[lo];
  const a = pts[Math.max(0, lo - 1)];
  const f = b.d === a.d ? 0 : (d - a.d) / (b.d - a.d);
  P.x = a.x + (b.x - a.x) * f;
  P.y = a.y + (b.y - a.y) * f;
  P.a = a.a + (b.a - a.a) * f;
  return P;
}

const DARK = ["#34d399", "#22d3ee", "#60a5fa", "#818cf8", "#c4b5fd"];
const LIGHT = ["#059669", "#0891b2", "#2563eb", "#4f46e5", "#7c3aed"];
const UP = { dark: "#34d399", light: "#059669" };
const DOWN = { dark: "#fb7185", light: "#e11d48" };

export function CodeArc({
  className = "",
}: {
  id?: string;
  className?: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const family = getComputedStyle(canvas).fontFamily;
    const tables = LINES.map((l) => table(l.rx, l.ry));
    let atlas: Record<string, Atlas> | null = null;
    let light = document.documentElement.dataset.theme === "light";
    const mo = new MutationObserver(() => {
      light = document.documentElement.dataset.theme === "light";
      if (still) draw(0);
    });
    mo.observe(document.documentElement, { attributes: true });

    let cw = 0;
    let ch = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cw = canvas.clientWidth;
      ch = canvas.clientHeight;
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      if (still) draw(0);
    };

    // Draws the plain characters (pass 0) or the coloured market moves (pass 1).
    const lines = (
      pass: 0 | 1,
      sec: number,
      k: number,
      ox: number,
      oy: number,
    ) => {
      const up = atlas![light ? "upLight" : "upDark"];
      const down = atlas![light ? "downLight" : "downDark"];
      LINES.forEach((line, li) => {
        const pts = tables[li];
        const len = pts[pts.length - 1].d;
        const adv = line.size * 0.6;
        const n = line.text.length;
        const unit = n * adv;
        const shift = (((sec * line.speed) % unit) + unit) % unit;
        ctx.globalAlpha = line.opacity;
        for (let d = adv / 2 - (shift % adv); d <= len; d += adv) {
          if (d < 0) continue;
          const ci = Math.floor((d + shift) / adv) % n;
          const tone = line.tone[ci];
          if ((tone === 0) !== (pass === 0)) continue;
          const glyph = line.text[ci];
          if (glyph === " ") continue;
          const p = at(pts, d);
          const c = Math.cos(p.a) * k;
          const s = Math.sin(p.a) * k;
          ctx.setTransform(c, s, -s, c, ox + k * p.x, oy + k * p.y);
          stamp(
            ctx,
            pass === 0 ? atlas!.plain : tone === 1 ? up : down,
            glyph,
            line.size,
          );
        }
      });
    };

    const draw = (time: number) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!atlas) return;
      // like preserveAspectRatio="xMidYMax slice"
      const k = Math.max(cw / W, ch / BASE) * dpr;
      const ox = (cw * dpr - W * k) / 2;
      const oy = ch * dpr - BASE * k;
      const sec = time / 1000;

      // plain characters in white, then coloured left to right by a gradient laid over them
      lines(0, sec, k, ox, oy);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-in";
      const g = ctx.createLinearGradient(ox, 0, ox + W * k, 0);
      (light ? LIGHT : DARK).forEach((c, i, all) =>
        g.addColorStop(i / (all.length - 1), c),
      );
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
      // the market moves keep their own green and red
      lines(1, sec, k, ox, oy);
    };

    let raf = 0;
    let visible = true;
    const loop = (t: number) => {
      draw(t);
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(loop);
    });

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    whenFont(family, () => {
      atlas = {
        plain: makeAtlas(CHARS, family, "#fff"),
        upDark: makeAtlas(CHARS, family, UP.dark),
        upLight: makeAtlas(CHARS, family, UP.light),
        downDark: makeAtlas(CHARS, family, DOWN.dark),
        downLight: makeAtlas(CHARS, family, DOWN.light),
      };
      if (still) draw(0);
      else io.observe(canvas);
    });

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden
      // Fades at the top and bottom so the arc never ends on a hard edge, however it's cropped.
      className={`pointer-events-none [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)] print:hidden ${className}`}
    >
      <canvas ref={ref} className="size-full font-mono" />
    </div>
  );
}

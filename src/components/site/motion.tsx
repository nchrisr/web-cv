"use client";

// Motion pieces for the site: text that decodes from random characters, and a canvas of
// drifting clouds of ones and zeros.
import { useEffect, useRef, useState } from "react";
import { makeAtlas, rand, stamp, whenFont, type Atlas } from "./glyphs";

const GLYPHS = "01ABCDEFGHJKLMNPQRSTUVWXYZ#%&*+<>/\\{}[]=";

// Text that resolves from random characters, on mount and again on hover.
export function Scramble({
  text,
  className = "",
  delay = 0,
  hover = true,
}: {
  text: string;
  className?: string;
  delay?: number;
  hover?: boolean;
}) {
  const [out, setOut] = useState(text);
  const timer = useRef<number>();

  const run = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);
    // Progress comes from elapsed time, so it still finishes if the browser slows timers down.
    const start = performance.now();
    const duration = 700;
    timer.current = window.setInterval(() => {
      const p = Math.min(1, (performance.now() - start) / duration);
      const done = Math.floor(p * text.length);
      setOut(
        text
          .split("")
          .map((c, i) =>
            c === " " || i < done
              ? c
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
          )
          .join(""),
      );
      if (p >= 1) {
        window.clearInterval(timer.current);
        setOut(text);
      }
    }, 40);
  };

  useEffect(() => {
    const t = window.setTimeout(run, delay);
    return () => {
      window.clearTimeout(t);
      window.clearInterval(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={hover ? run : undefined}
      aria-label={text}
    >
      <span aria-hidden>{out}</span>
    </span>
  );
}

export type Cloud = {
  x: number; // 0..1 of the canvas
  y: number;
  rx: number; // radius in px
  ry: number;
  count: number;
};

// Clouds of ones and zeros that drift slowly around their centre. Hovering eases them brighter
// and a little faster, never jumping.
export function CharField({
  clouds,
  className = "",
  active = -1,
  fit = 1100,
}: {
  clouds: Cloud[];
  className?: string;
  active?: number;
  fit?: number; // width at which clouds show at full size; narrower canvases shrink them
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Canvas can't read CSS variables, so take the resolved mono family from the element.
    const family = getComputedStyle(canvas).fontFamily;
    let atlas: Atlas | null = null;
    // Colours follow the theme: redraw the characters whenever the theme or palette changes.
    let tint = "";
    const readTint = () => {
      const next =
        getComputedStyle(canvas).getPropertyValue("--tint").trim() ||
        "125 211 252";
      if (next === tint && atlas) return;
      tint = next;
      atlas = makeAtlas("01·", family, `rgb(${tint})`);
      if (still) draw(0);
    };
    const mo = new MutationObserver(readTint);
    mo.observe(document.documentElement, { attributes: true });
    // Only animate while on screen.
    let visible = true;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !still) raf = requestAnimationFrame(loop);
    });
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;

    const parts = clouds.map((c, ci) =>
      Array.from({ length: c.count }, (_, i) => ({
        a: rand(ci * 1000 + i) * Math.PI * 2,
        r: Math.sqrt(rand(ci * 1000 + i + 7)),
        // slow orbits, some clockwise and some not, quicker near the middle
        w: (0.15 + rand(ci * 31 + i) * 0.3) * (rand(i + 3) < 0.5 ? -1 : 1),
        ch:
          rand(ci * 77 + i) < 0.12 ? "·" : rand(ci * 53 + i) < 0.5 ? "0" : "1",
        o: 0.2 + rand(ci * 13 + i) * 0.8,
        ph: rand(i + ci) * Math.PI * 2,
      })),
    );
    const lit = clouds.map(() => 0);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      if (still) draw(0);
    };

    let last = 0;
    const draw = (t: number) => {
      const dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      if (!atlas) return;
      const scale = Math.min(1, w / fit);
      clouds.forEach((c, ci) => {
        // ease towards lit or unlit
        const target = activeRef.current === ci ? 1 : 0;
        lit[ci] += (target - lit[ci]) * Math.min(1, dt * 6);
        const l = lit[ci];
        parts[ci].forEach((p) => {
          p.a += p.w * (1 + 1.5 * l) * dt;
          const x = c.x * w + Math.cos(p.a) * p.r * c.rx * scale;
          const y = c.y * h + Math.sin(p.a) * p.r * c.ry * scale;
          const breathe = still ? 1 : 0.7 + 0.3 * Math.sin(t / 1400 + p.ph);
          ctx.globalAlpha = p.o * breathe * (0.75 + 0.25 * l);
          stamp(ctx, atlas!, p.ch, 11, x, y);
        });
      });
      ctx.globalAlpha = 1;
    };
    const loop = (t: number) => {
      draw(t);
      if (visible) raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    whenFont(family, () => {
      readTint();
      if (still) draw(0);
      else io.observe(canvas);
    });
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      mo.disconnect();
      io.disconnect();
    };
  }, [clouds, fit]);

  return <canvas ref={ref} aria-hidden className={`font-mono ${className}`} />;
}

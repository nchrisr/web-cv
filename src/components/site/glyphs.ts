// Characters drawn once into an image, then stamped as pictures. Text drawn with fillText snaps
// to whole pixels as it moves, which reads as stepping; stamped images glide between pixels.

export function rand(i: number) {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

export type Atlas = {
  img: HTMLCanvasElement;
  cell: number;
  px: number;
  at: Map<string, [number, number]>;
};

export function makeAtlas(
  chars: string,
  family: string,
  color: string,
  px = 40,
): Atlas {
  const list = Array.from(new Set(Array.from(chars)));
  const cell = Math.ceil(px * 1.4);
  const cols = 16;
  const img = document.createElement("canvas");
  img.width = cols * cell;
  img.height = Math.max(1, Math.ceil(list.length / cols)) * cell;
  const g = img.getContext("2d")!;
  g.font = `${px}px ${family}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillStyle = color;
  const at = new Map<string, [number, number]>();
  list.forEach((ch, i) => {
    const sx = (i % cols) * cell;
    const sy = Math.floor(i / cols) * cell;
    g.fillText(ch, sx + cell / 2, sy + cell / 2);
    at.set(ch, [sx, sy]);
  });
  return { img, cell, px, at };
}

// Draws one character centred on (x, y) in the current transform, `size` px tall.
export function stamp(
  ctx: CanvasRenderingContext2D,
  a: Atlas,
  ch: string,
  size: number,
  x = 0,
  y = 0,
) {
  const p = a.at.get(ch);
  if (!p) return;
  const s = (a.cell * size) / a.px;
  ctx.drawImage(a.img, p[0], p[1], a.cell, a.cell, x - s / 2, y - s / 2, s, s);
}

// Runs `cb` once the web font is ready, so the images are drawn in it and not a fallback.
export function whenFont(family: string, cb: () => void) {
  const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
  if (!fonts) return cb();
  fonts.load(`40px ${family}`).then(cb, cb);
}

import {
  type View,
  type Tiles,
  TAU,
  box,
  line,
  oval,
  gem,
  clamp,
  sin,
  cos,
  round,
  abs,
  floor,
  min,
  letters,
} from "./drawing";

// The dot and the plotted curve use exactly the same expression.
export const equations = [
  "y = x squared minus four",
  "y = two x",
  "y = four minus x squared",
];
const traceTime = 0.7;
const traceRate = 1.3;

// A full sweep ends at the edge of the board, with the chalk at rest.
export const lessonDuration = 2 * (traceTime + Math.PI / traceRate);

export function chalk(c: View, t: number, mode: number, elapsed: number) {
  const chalk = "#fff8c6",
    paper = "#f5ffe2",
    mint = "#84ebbc";
  if (mode === 1) letters(c, 175, 57, "y=2x", paper, 2);
  else {
    letters(c, 169, 57, mode === 0 ? "y=x" : "y=4-x", paper, 2);
    letters(c, 204 + (mode === 0 ? 0 : 24), 53, "2", paper);
    if (mode === 0) letters(c, 212, 57, "-4", paper, 2);
  }
  const f = (n: number) =>
    mode === 0 ? n * n - 4 : mode === 1 ? n * 2 : 4 - n * n;
  const xy = (n: number) => [197 + n * 13, 109 - f(n) * 5];
  line(c, 147, 109, 247, 109, "#73aca1");
  line(c, 197, 78, 197, 143, "#73aca1");
  for (let k = -3; k <= 3; k++)
    line(c, 197 + k * 13, 107, 197 + k * 13, 111, mint);
  for (const i of [-1, 1]) {
    line(c, 197 + i * 3, 83, 197, 78, mint);
    line(c, 243, 109 + i * 3, 247, 109, mint);
  }
  const reach = clamp(elapsed / traceTime) * 6 - 3;
  for (let v = -3; v < reach; v += 0.049) {
    const [x, y] = xy(v),
      [u, w] = xy(v + 0.049);
    line(c, x, y, u, w, chalk, 2);
  }
  if (reach >= 3) {
    for (const z of mode === 1 ? [0] : [-2, 2])
      oval(c, 197 + z * 13, 109, 2, 2, "#f89372");
  }
  const [x, y] = xy(
    elapsed < traceTime ? reach : 2.92 * cos((elapsed - traceTime) * traceRate),
  );
  oval(c, x, y, 4, 4, "#e47e3b");
  oval(c, x - 1, y - 1, 2, 2, "#fff3a3");
  for (let i = 0; i < 11; i++) {
    const u = (t * 0.09 + i * 0.42) % 1;
    box(
      c,
      43 + sin(i) * 26 + u * 23,
      55 + u * 83,
      1,
      1,
      i % 3 ? "#fff7b7" : "#ffd78e",
    );
  }
  gem(c, 46, 114, "#fff7b7", 2 + round(sin(t * 2.3)));
}

export const cartridges = ["Brix", "Pong", "Catch"];
export function machine(c: View, t: number, mode: number) {
  const warm = "#ffcd62",
    lite = "#fff0b8",
    scarlet = "#ed5434";
  const bit = (x: number, y: number, w: number, h: number, col: string) =>
    box(c, 82 + 2 * round(x), 46 + 2 * round(y), w * 2, h * 2, col);
  const wave = (u: number) => abs(1 - (u % 2));
  if (mode === 0) {
    const u = t * 0.8,
      leg = floor(u),
      s = u - leg;
    const slot = [8, 4, 6, 3, 1, 7, 2, 5, 0, 9];
    const first = slot[leg % 10] * 6 + 4,
      end = slot[(leg + 1) % 10] * 6 + 4;
    for (let i = 0; i < 10; i++)
      for (let j = 0; j < 4; j++) {
        if (j === 3 && slot.indexOf(i) <= leg % 10) continue;
        bit(2 + i * 6, 1 + 2 * j, 5, 1, [scarlet, "#fc933b", warm, lite][j]);
      }
    const x = first + (end - first) * s;
    bit(x, 7 + 22 * (1 - wave(s * 2)), 1, 1, lite);
    bit(min(52, x - 4), 30, 10, 1, warm);
    if (s < 0.19)
      for (let n = 0; n < 5; n++)
        bit(first + cos(n * 2) * s * 19, 8 + sin(n * 2) * s * 13, 1, 1, warm);
  } else if (mode === 1) {
    const y = 3 + 24 * wave(t * 1.42);
    for (let i = 0; i < 32; i += 3) bit(31, i, 1, 1, "#816247");
    bit(3 + 56 * wave(t * 1.2), y, 2, 2, lite);
    bit(1, clamp((y - 3 + 5 * sin(t * 2)) / 24) * 24, 2, 8, warm);
    bit(61, clamp((y - 3 - 5 * cos(t * 3)) / 24) * 24, 2, 8, scarlet);
  } else {
    for (let i = 0; i < 5; i++) {
      const a = t * 0.7 + i / 5;
      bit(
        4 + 54 * wave(floor(a) * 0.69 + i * 0.4),
        round((a % 1) * 28),
        2,
        2,
        i % 2 ? warm : lite,
      );
    }
    const x = 2 + 48 * wave(t * 0.87);
    bit(x, 30, 12, 1, "#86ffba");
    bit(x, 27, 1, 3, "#86ffba");
    bit(x + 11, 27, 1, 3, "#86ffba");
  }
  if (mode > 0) {
    box(c, 24, 75, 32, 16, "#e59543");
    letters(c, 25, 80, mode === 1 ? "PONG" : "CATCH", "#140f17");
  }
  for (let y = 39; y < 115; y += 3) box(c, 80, y, 130, 1, "#1b1b382a");
  box(c, 215, 129, 6, 3, sin(t * 2.5) > 0 ? "#acff8c" : "#6fbb72");
}
export const tempi = [60, 90, 120];
export const heartBounds = [78, 20, 222, 186] as const;
export function pulse(
  c: View,
  heart: View,
  t: number,
  tiles: Tiles,
  mode: number,
  margin = 0,
  previousBeat = -1,
) {
  const speed = tempi[mode] / 60,
    u = (t * speed) % 1;
  const pump = (z: number, width: number) =>
    Math.exp(-(((u - z) / width) ** 2));
  const a = pump(0.2, 0.058),
    b = pump(0.4, 0.1),
    size = 1 - 0.053 * a + 0.024 * b;
  const w = round(156 * size),
    h = round(175 * (1 + 0.025 * a - 0.025 * b));
  const flare = round(2 + 3 * a);
  const beat = (w * 256 + h) * 8 + flare;
  // The scrolling ECG sits above the heart. Its narrow strip advances every
  // frame, while the heart only needs repainting when its pixel size changes.
  if (beat !== previousBeat) {
    heart.clearRect(...heartBounds);
    heart.drawImage(tiles.heart, 160 - round(w / 2), 113 - round(h / 2), w, h);
    const digits = String(tempi[mode]);
    letters(heart, 272 - digits.length * 12, 65, digits, "#ffcdac", 2);
    letters(heart, 276, 71, "BPM", "#ffa5a2");
    gem(heart, 234, 50, "#ffe4ac", flare);
  }
  const signal = (x: number) => {
    const phase = (x / 132 - t) * speed;
    const v = phase - floor(phase);
    const spike = (n: number, d: number) => Math.exp(-(((v - n) / d) ** 2));
    return round(
      128 -
        6 * spike(0.18, 0.037) +
        9 * spike(0.34, 0.019) -
        31 * spike(0.39, 0.021) +
        14 * spike(0.45, 0.021) -
        10 * spike(0.68, 0.062),
    );
  };
  for (let x = margin ? -margin : 4; x < (margin ? 320 + margin : 316); x++) {
    if (x > 99 && x < 224) continue;
    const y = signal(x),
      z = signal(x + 1);
    line(c, x, y, x + 1, z, "#441025", 3);
    line(c, x, y, x + 1, z, "#ffb6a0", 2);
    box(c, x, y, 1, 1, "#fff0d7");
  }
  return beat;
}
export function scanner(c: View, t: number) {
  const k = (1 - cos(t * 0.82)) * 0.5;
  // The patient platform travels along the bore axis.
  const x = round(75 + 48 * k),
    y = round(106 + 63 * k),
    w = round(22 + 13 * k);
  for (let j = 0; j < y - 100; j++) {
    const f = j / (y - 100),
      span = round(17 + (w - 17) * f),
      left = round(76 + f * (x - 76)) - span;
    box(c, left, 105 + j, span * 2, 5, "#496a83");
    box(c, left, 104 + j, span * 2, 2, "#87baca");
    box(c, left + 2, 104 + j, span * 2 - 4, 2, "#d2e9e4");
    box(c, left + span * 2 - 7, 104 + j, 4, 1, "#92bdcd");
  }
  box(c, x - w, y + 4, 2 * w, 7, "#557684");
  box(c, x - w, y + 3, 2 * w, 4, "#daf1ed");
  box(c, x + w / 3, y + 8, 13, 2, "#ffd186");
  for (let j = 0; j < 14; j++) {
    const a = t * 1.35 - j * 0.034;
    box(
      c,
      76 + 44 * cos(a),
      96 + 45 * sin(a),
      2,
      2,
      j < 6 ? "#ffffda" : "#8ceded",
    );
  }
  box(c, 74, 65, 5, 1, sin(t * 2) > 0 ? "#ffb657" : "#ff7251");
}
export function lab(c: View, t: number, selected: number) {
  const points = [62, 178, 318, 434],
    colors = ["#86ffe0", "#9acaff", "#ffbc67", "#ff96cc"];
  for (let i = 0; i < 4; i++) {
    const x = points[i],
      col = colors[i];
    const wave = (t * 0.28 + i * 0.21) % 1;
    const via = round((x + 248) / 2);
    const route = [
      [248, 106],
      [248, 119],
      [via, 150 - (i % 2) * 5],
      [x, 134],
    ];
    for (let j = 0; j < route.length - 1; j++) {
      const [a, b] = route[j],
        [u, v] = route[j + 1];
      line(c, a, b, u, v, selected === i ? col : "#32707a");
      const pos = wave * 3 - j;
      if (pos >= 0 && pos < 1)
        gem(c, a + (u - a) * pos, b + (v - b) * pos, col, 3);
    }
    for (let j = 0; j < 7; j++) {
      const v = (j * 0.32 + t * 0.2 + i * 0.3) % 1;
      box(
        c,
        x + (j % 2 ? 1 : -1) * (17 + 4 * sin(t + j + i)),
        103 - v * 54,
        j % 2 ? 1 : 2,
        1,
        col,
      );
    }
    const y = round(52 + wave * 52);
    box(c, x - 25, y, 51, 1, col + "71");
    box(c, x - 24, y - 2, 49, 2, col + "18");
    if (selected === i || wave < 0.25) {
      box(c, x - 6, 31, 12, 2, "#fdffea");
      gem(c, x + 9, 31, col, 3);
    }
  }
  for (let j = 0; j < 4; j++) {
    const u = (j * 0.45 + t * 0.5) % 1;
    box(c, 245 + 6 * cos(u * TAU + j), 76 - 24 * u, 2, 2, "#ffd8ae");
  }
}

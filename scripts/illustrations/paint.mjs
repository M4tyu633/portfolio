// Pixel brush shared by the original illustrations. All coordinates are on
// the native grid. Keep a fixed seed so a scene can be redrawn independently.
import sharp from "sharp";
const I = Math.round,
  colors = new Map();
let W, H, buf, seed;
export function sprite(w = 320, h = 224, s = 128) {
  W = w;
  H = h;
  buf = Buffer.alloc(w * h * 4);
  seed = s;
}
export async function save(name) {
  await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
    .png({ palette: true, effort: 10 })
    .toFile("public/scenes/" + name + ".png");
}
// Render the wide background with the same foreground used in the interactive scene.
// Keep the two grids centered. Motion and still layers align in SceneDrawing.
export async function cover(name) {
  const input = "public/scenes/" + name + ".png";
  const { width, height } = await sharp(input).metadata();
  const left = Math.floor((W - width) / 2);
  const top = Math.floor((H - height) / 2);
  await sharp(buf, { raw: { width: W, height: H, channels: 4 } })
    .composite([{ input, left, top }])
    .png({ palette: true, effort: 10 })
    .toFile("public/scenes/covers/" + name + ".png");
}
export function rx(n = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return (seed * n) / 4294967296;
}
export function pick(a) {
  return a[Math.floor(rx(a.length))];
}
export function r(x, y, w, h, c) {
  if (!colors.has(c)) colors.set(c, Number.parseInt(c + "ff", 16) >>> 0);
  const rgba = colors.get(c);
  x = I(x);
  y = I(y);
  for (let j = Math.max(0, y); j < Math.min(H, y + I(h)); j++)
    for (let i = Math.max(0, x); i < Math.min(W, x + I(w)); i++)
      buf.writeUInt32BE(rgba, (j * W + i) * 4);
}
export function p(x, y, c) {
  r(x, y, 1, 1, c);
}
export function l(x, y, u, v, c, d = 1) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(u - x), Math.abs(v - y))));
  for (let i = 0; i <= n; i++)
    r(x + ((u - x) * i) / n, y + ((v - y) * i) / n, d, d, c);
}
export function path(a, c, d = 1) {
  for (let i = 2; i < a.length; i += 2)
    l(a[i - 2], a[i - 1], a[i], a[i + 1], c, d);
}
export function bezier(points, c, d = 1) {
  const a = [];
  for (let i = 0; i <= 100; i++) {
    let t = i / 100,
      s = 1 - t;
    for (let j = 0; j < 2; j++)
      a.push(
        s * s * s * points[j] +
          3 * s * s * t * points[j + 2] +
          3 * s * t * t * points[j + 4] +
          t * t * t * points[j + 6],
      );
  }
  path(a, c, d);
}
export function e(x, y, a, b, c) {
  b = I(b);
  for (let j = -b; j <= b; j++) {
    let m = I(a * Math.sqrt(1 - (j / (b || 1)) ** 2));
    r(x - m, y + j, 2 * m + 1, 1, c);
  }
}
export function arc(x, y, a, b, start, end, c, d = 1) {
  const steps = Math.max(6, Math.ceil((a + b) * Math.abs(end - start) * 0.018));
  for (let j = 0; j <= steps; j++) {
    let t = (Math.PI * (start + ((end - start) * j) / steps)) / 180;
    r(x + a * Math.cos(t), y + b * Math.sin(t), d, d, c);
  }
}
export function o(x, y, a, b, c, d) {
  arc(x, y, a, b, 0, 360, c, d);
}
export function round(x, y, w, h, b, c) {
  for (let j = 0; j < h; j++) {
    const f = Math.max(0, b - j, b - h + j + 1),
      m = Math.ceil(b - Math.sqrt(b * b - f * f));
    r(x + m, y + j, w - 2 * m, 1, c);
  }
}
export function poly(a, c) {
  const ys = a.filter((_, i) => i % 2);
  for (let y = I(Math.min(...ys)); y <= Math.max(...ys); y++) {
    const xs = [];
    for (let i = 0; i < a.length; i += 2) {
      let j = (i + 2) % a.length;
      if (a[i + 1] > y !== a[j + 1] > y)
        xs.push(
          I(a[i] + ((a[j] - a[i]) * (y - a[i + 1])) / (a[j + 1] - a[i + 1])),
        );
    }
    xs.sort((a, b) => a - b);
    for (let i = 0; i < xs.length; i += 2)
      r(xs[i], y, xs[i + 1] - xs[i] + 1, 1, c);
  }
}
const letters = {
  A: "0e11111f111111",
  B: "1e11111e11111e",
  C: "0f10101010100f",
  D: "1e11111111111e",
  E: "1f10101e10101f",
  F: "1f10101e101010",
  G: "0f10101311110e",
  H: "1111111f111111",
  I: "0e04040404040e",
  J: "0702020212120c",
  K: "11121418141211",
  L: "1010101010101f",
  M: "111b1515111111",
  N: "11191513111111",
  O: "0e11111111110e",
  P: "1e11111e101010",
  Q: "0e11111115120d",
  R: "1e11111e141211",
  S: "0f10100e01011e",
  T: "1f040404040404",
  U: "1111111111110e",
  V: "111111110a0a04",
  W: "1111111515150a",
  X: "11110a040a1111",
  Y: "11110a04040404",
  Z: "1f01020408101f",
  0: "0e11131519110e",
  1: "040c040404040e",
  2: "0e11010204081f",
  3: "1e01010e01011e",
  4: "02060a121f0202",
  5: "1f101e0101110e",
  6: "0608101e11110e",
  7: "1f010202040808",
  8: "0e11110e11110e",
  9: "0e11110f01020c",
  "+": "0004041f040400",
  "-": "0000001f000000",
  "=": "00001f001f0000",
  "/": "01010204081010",
  ":": "00040400040400",
  "?": "0e111002040004",
  x: "0000110a040a11",
};
export function word(x, y, s, c, k = 1, gap = 1) {
  for (const ch of s) {
    const shape = letters[ch];
    if (shape)
      for (let j = 0; j < 7; j++) {
        const row = parseInt(shape.slice(j * 2, j * 2 + 2), 16);
        for (let i = 0; i < 5; i++)
          if (row & (16 >> i)) r(x + i * k, y + j * k, k, k, c);
      }
    x += 5 * k + gap;
  }
}
export function spark(x, y, s, c, h) {
  l(x, y - s, x, y + s, c);
  l(x - s + 1, y, x + s - 1, y, c);
  p(x, y, h);
}
export function stars(x, y, w, h, count, a) {
  for (let i = 0; i < count; i++) p(x + rx(w), y + rx(h), pick(a));
}
export function cloud(x, y, w, h, shades) {
  for (let i = 0; i < 20; i++) {
    let q = rx() - 0.5;
    let a = I((1 - Math.abs(q) * 1.8) * h * rx()) + 1;
    e(x + q * w, y - a * 0.55, 2 + rx(w * 0.21), a, shades[0]);
  }
  for (let i = 0; i < 26; i++)
    r(
      x + rx(w) - w * 0.61,
      y + rx(h * 0.6),
      rx(w * 0.42),
      pick([1, 1, 2]),
      pick(shades),
    );
}
export function leaves(x, y, k, pal) {
  for (let i = 0; i < k * 3; i++) {
    let a = rx(5.7),
      d = rx(k),
      X = x + Math.sin(a) * d,
      Y = y + Math.cos(a) * d * 0.68;
    e(X, Y, 1 + rx(k * 0.18), 1 + rx(k * 0.12), pick(pal.slice(0, 3)));
    if (i % 3) r(X - 2, Y - 1, rx(5) + 1, 1, pick(pal));
  }
}
export function tree(x, y, h, pal) {
  const top = y - h;
  r(x - 2, top + 5, 5, h - 5, pal[0]);
  for (let i = 0; i < 6; i++) {
    let u = x + (rx() - 0.5) * h * 0.9,
      v = top + rx(h * 0.3);
    l(x, y - h * 0.3, u, v, pal[0], 2);
    e(u, v, h * 0.3, h * 0.24, pal[0]);
    leaves(u, v, h * 0.38, pal);
  }
}
export function palm(x, y, h, pal) {
  const X = x + h * 0.08,
    Y = y - h;
  bezier(
    [x, y, x + 1, y - h * 0.4, X + 3, Y + 10, X, Y],
    pal[0],
    Math.max(2, I(h / 18)),
  );
  for (let f = 0; f < 9; f++) {
    const dir = f % 2 ? -1 : 1,
      len = h * (0.16 + rx(0.22)),
      up = h * (0.1 + rx(0.28)),
      drop = up + rx(h * 0.25) - h * 0.16;
    for (let j = 0; j < len; j++) {
      let t = j / len,
        u = X + j * dir,
        v = Y - up * t + drop * t * t;
      let frond = Math.sin(t * Math.PI) * h * 0.105 * (0.4 + rx(0.8));
      l(u, v, u + dir * 2, v + frond, pick(pal.slice(0, 2)));
      p(u, v, pal[2]);
    }
  }
}
export function silhouette(x, base, w, h, pal) {
  for (let u = x; u < x + w;) {
    let a = I(5 + rx(16)),
      b = I(h * (0.22 + rx(0.78))),
      v = base - b;
    r(u, v, a, b, pal[0]);
    r(u + a * 0.7, v, a * 0.3, b, pal[1]);
    r(u + 1, v - 2, a - 4, 3, pal[1]);
    if (b > h * 0.7) {
      r(u + 3, v - 6, 1, 6, pal[0]);
      p(u + 3, v - 6, pal[3]);
    }
    for (let i = u + 1; i < u + a - 1; i += 3)
      for (let j = v + 3; j < base - 2; j += 4)
        if (rx() > 0.53) r(i, j, 2, 1, pick(pal.slice(1)));
    u += a - 1;
  }
}

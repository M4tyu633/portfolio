// Run with node scripts/draw-waterfront.mjs. Each unit is one pixel at native scale.
import sharp from "sharp";

const width = 1080,
  height = 184,
  quay = 141;
const rgb = (hex) => [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => Math.round(v * (1 - t) + b[i] * t));
const data = Buffer.alloc(width * height * 3);
let seed = 241;
function dice(n) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return Math.floor((seed / 4294967296) * n);
}
const pick = (arr) => arr[dice(arr.length)];
const offset = (x, y) => 3 * (x + y * width);
const color = (x, y) =>
  Array.from(data.subarray(offset(x, y), offset(x, y) + 3));
function rect(x, y, w, h, c) {
  const ink = typeof c === "string" ? rgb(c) : c;
  for (let j = Math.max(0, y); j < Math.min(y + h, height); j++) {
    for (let i = Math.max(0, x); i < Math.min(x + w, width); i++)
      data.set(ink, offset(i, j));
  }
}
function haze(x, y, r, w, h, c, alpha) {
  const ink = rgb(c);
  for (let j = Math.max(0, y - r * h); j < Math.min(y + r * h, height); j++)
    for (let i = Math.max(0, x - r * w); i < Math.min(x + r * w, width); i++) {
      const t = 1 - Math.hypot((i - x) / w, (j - y) / h) / r;
      if (t > 0) rect(i, j, 1, 1, mix(color(i, j), ink, t * t * alpha));
    }
}
const sky = [
  [0, "0b0c1c"],
  [50, "161a3b"],
  [87, "383260"],
  [117, "975474"],
  [141, "eb906c"],
];
for (let n = 1; n < sky.length; n++) {
  const [lo, a] = sky[n - 1],
    [hi, b] = sky[n];
  for (let y = lo; y < hi; y++)
    rect(0, y, width, 1, mix(rgb(a), rgb(b), (y - lo) / (hi - lo)));
}
haze(609, 132, 57, 7, 1, "ffa15f", 0.64);
haze(185, 114, 52, 4, 1, "fb878a", 0.22);
for (let i = 0; i < 225; i++) {
  const x = dice(width),
    y = 4 + dice(88);
  rect(x, y, 1, 1, mix(color(x, y), rgb("f5eaff"), (1 + dice(7)) / 9));
  if (i % 41 === 0) {
    rect(x - 1, y, 3, 1, "9d8fbc");
    rect(x, y - 1, 1, 3, "fdf4e6");
  }
}
haze(612, 62, 56, 1, 1, "ffc689", 0.41);
for (let y = -12; y <= 12; y++)
  for (let x = -12; x <= 12; x++) {
    if (x * x + y * y <= 155)
      rect(
        x + 612,
        y + 62,
        1,
        1,
        y > 8 ? "ffcc84" : y > 2 ? "ffde9c" : "fff0bd",
      );
  }
for (const [x, y, length] of [
  [120, 83, 150],
  [703, 67, 132],
  [590, 75, 60],
  [487, 100, 121],
  [15, 60, 165],
  [890, 98, 197],
  [282, 104, 255],
  [756, 88, 94],
  [942, 59, 175],
]) {
  const wash = mix(color(x, y), rgb("fe9a92"), 0.18);
  for (let c = 0; c < 18; c++)
    rect(x + dice(length), y + dice(6) - 4, dice(38) + 4, 1 + dice(2), wash);
}
// Three banks of progressively nearer towers.
const lights = [
  "fcaa76",
  "ffd992",
  "e68373",
  "9898df",
  "7065a4",
  "ffedbc",
  "99bce1",
];
function tower(x, w, h, depth, style = 0) {
  const y = quay - h,
    side = Math.floor(w * 0.72);
  const face = pick(
    [
      ["674163", "7d4964", "573960"],
      ["352c54", "44345f", "45305b"],
      ["171831", "1e1b40", "211c3c"],
    ][depth],
  );
  const shade = ["57345a", "2c264d", "12132c"][depth];
  const trim = pick(["ffb970", "e6777a", "9592ee"]);
  rect(x, y, w, h, face);
  rect(x + side, y, w - side, h, shade);
  if (style === 1 || style === 4) {
    for (let n = 0; n < 3; n++)
      rect(x + 2 + n * 2, y - 4 * (n + 1), w - 5 - n * 4, 4, face);
    const cx = x + (w >> 1) - 1;
    rect(cx, y - 25, 1, 15, shade);
    rect(cx, y - 26, 1, 1, "ff6674");
    haze(cx, y - 26, 6, 1, 1, "ff4747", 0.62);
    rect(x + 5, y - 8, w - 11, 1, trim);
  } else if (style === 2) {
    for (let n = 0; n < w; n++)
      rect(x + n, y - (n >> 1), 1, (n >> 1) + 1, face);
  } else {
    rect(x + 2, y - 2, Math.max(2, dice(w - 4)), 2, shade);
    if (dice(5) === 1) rect(x + 3, y - 6, 1, 6, shade);
  }
  if (style === 4 || style === 2) rect(x + 1, y + 1, 1, h - 2, trim);
  if (!depth) return;
  const gap = style === 3 ? 4 : 3;
  for (let j = y + 2; j < quay; j += gap) {
    const bright = dice(6) === 0;
    if (style === 3) rect(x, j - 1, w, 1, shade);
    for (let i = x + 2; i < x + w - 1; i += 3) {
      const c = pick(lights);
      if (dice(6) < (bright ? 4 : 2))
        rect(i, j, 1 + dice(2), 1, mix(rgb(face), rgb(c), 0.2 + dice(8) / 10));
    }
  }
  if (style === 3 || style === 4) rect(x + 1, y + 1, w - 2, 1, trim);
}
for (let x = 0; x < width; x += 6 + dice(7))
  tower(x, 7 + dice(12), 6 + dice(19), 0);
for (let x = 0; x < width; x += 11 + dice(9)) {
  const h =
    9 +
    Math.round((19 + dice(28)) * (0.32 + 0.68 * Math.abs(Math.cos(x / 138))));
  tower(x, 12 + dice(12), h, 1);
}
for (const args of [
  [5, 31, 73, 3],
  [54, 26, 58, 4],
  [98, 24, 74, 2],
  [141, 30, 57, 3],
  [324, 25, 61, 1],
  [355, 36, 67, 3],
  [397, 19, 54, 2],
  [706, 28, 45, 3],
  [752, 28, 74, 2],
  [783, 25, 82, 4],
  [820, 37, 66, 3],
  [876, 21, 91, 1],
  [947, 24, 59, 2],
  [980, 30, 51, 3],
  [1027, 32, 72, 1],
]) {
  const [x, w, h, s] = args;
  tower(x, w, h, 2, s);
}
// A lit wheel on the bay. Draw the steel spokes first, then the gondolas.
for (let i = 0; i < 24; i++) {
  const a = (i / 12) * Math.PI;
  for (let r = 1; r < 30; r++)
    rect(
      242 + Math.round(Math.cos(a) * r),
      103 + Math.round(Math.sin(a) * r),
      1,
      1,
      "6c4566",
    );
}
for (let i = 0; i < 360; i++) {
  const a = (i * Math.PI) / 180;
  for (const r of [26, 30])
    rect(
      242 + Math.round(r * Math.cos(a)),
      103 + Math.round(r * Math.sin(a)),
      1,
      1,
      r === 26 ? "cd6e85" : "ffce95",
    );
  if (i % 15 === 0)
    rect(
      241 + Math.round(31 * Math.cos(a)),
      103 + Math.round(31 * Math.sin(a)),
      3,
      2,
      "fff1b8",
    );
}
for (let i = 0; i < 36; i++)
  for (let s of [-1, 1])
    rect(241 + s * Math.floor(i * 0.4), 103 + i, 3, 1, "392947");
rect(240, 101, 5, 5, "ffd789");
for (let x = 0; x < width; x += 13 + dice(19)) {
  const h = 6 + dice(Math.abs(x - 600) < 75 ? 4 : 24);
  tower(x, 20 + dice(21), h, 2, dice(2) * 3);
}
rect(0, quay - 5, width, 6, "0d0f23");
for (let x = 3; x < width; x += 9 + dice(16)) {
  rect(x, quay - 6, 1, 3, "26223d");
  rect(x, quay - 7, 2, 1, "ffd798");
  haze(x, quay - 7, 6, 1, 1, "ff9865", 0.46);
  rect(x + dice(10), quay - 3, dice(8) + 2, 1, pick(lights));
}
// Each patch of water reflects lights directly above it.
for (let y = quay + 1; y < height; y++) {
  const d = y - quay;
  const fade = d / (height - quay);
  for (let x = 0; x < width;) {
    const n = 1 + dice(3 + Math.floor(fade * 11));
    const shore = color(
      Math.max(0, Math.min(width - 1, x + dice(8) - 4)),
      Math.max(0, quay - 1 - Math.floor(d * (1 + dice(4) * 0.4))),
    );
    const sea = mix(rgb("34325d"), rgb("0a0b19"), fade);
    const ripple = mix(sea, shore, 0.12 + dice(6) * 0.09);
    rect(x, y, n, 1, mix(ripple, rgb("0a0b19"), fade * fade));
    x += n;
  }
  for (let n = 0; n < 8; n++) {
    const x = 612 + dice(d * 2 + 12) - d - 6;
    rect(
      x,
      y,
      2 + dice(9),
      1,
      mix(color(x, y), rgb("ffd390"), (1 - fade) * (dice(7) + 1) * 0.08),
    );
  }
}
await sharp(data, { raw: { width, height, channels: 3 } })
  .webp({ lossless: true })
  .toFile("public/manila/waterfront.webp");

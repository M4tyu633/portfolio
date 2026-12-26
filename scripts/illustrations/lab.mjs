import {
  sprite,
  save,
  r,
  p,
  l,
  path,
  poly,
  e,
  o,
  arc,
  spark,
  stars,
} from "./paint.mjs";
sprite(496, 158);
const ink = "07131e",
  slate = "11323e",
  line = "2d6670",
  mint = "8decd2",
  white = "c5ffee";
const samples = [62, 178, 318, 434];
stars(11, 14, 475, 90, 165, ["1a3b48", "205051", "235e5e", "4da69f"]);
for (let [x, y] of [
  [13, 53],
  [105, 37],
  [147, 16],
  [284, 15],
  [373, 39],
  [480, 54],
])
  spark(x, y, 3, "3b8a7d", mint);
function base(x, y, w, h, d) {
  const diamond = (off, c) =>
    poly([x - w, y + off, x, y - h + off, x + w, y + off, x, y + h + off], c);
  for (let j = d; j >= 0; j--)
    diamond(j, j > d - 3 ? ink : j === 2 ? line : slate);
  diamond(0, "24545d");
  diamond(-1, "46838a");
  diamond(-2, "183441");
  path([x - w + 3, y - 2, x, y + h - 2, x + w - 4, y - 2], "55a6a2");
}
function disc(x, y, w, h, d, c) {
  for (let j = d; j >= 0; j--)
    e(
      x,
      y + j,
      w,
      h,
      j === d ? ink : j === d - 3 ? line : j === d - 4 ? c : slate,
    );
  e(x, y, w, h, "507984");
  e(x, y - 1, w - 1, h, "2b5264");
  o(x, y - 1, w - 3, h - 1, c);
  e(x, y, w - 8, h - 3, ink);
}
for (const x of samples) base(x, 114, 60, 23, 10);
for (let i = 0; i < 4; i++) {
  const x = samples[i],
    c = ["6efad1", "83bfff", "ffbd64", "fa93bd"][i],
    low = ["167e79", "315779", "8b4e30", "953357"][i];
  for (const s of [-1, 1]) {
    r(x + 33 * s - 3, 69, 7, 49, ink);
    r(x + 33 * s - 2, 71, 4, 43, "37606c");
    r(x + 33 * s - 1, 81, 2, 19, c);
    for (let j = 0; j < 4; j++) r(x + 33 * s - 3, 89 + j * 5, 7, 1, line);
  }
  disc(x, 107, 35, 12, 8, c);
  // Suspended glass vessel
  r(x - 29, 42, 59, 62, "0b2636");
  e(x, 104, 29, 9, "0b2636");
  for (let j = 0; j < 5; j++)
    arc(x, 92 + j * 3, 28, 9, 0, 180, j === 3 ? low : slate);
  for (let a of [-29, 28]) {
    r(x + a, 42, 2, 62, low);
    r(x + a + 1, 45, 1, 60, c);
    r(x + a * 0.83, 50, 2, 49, "204554");
  }
  r(x - 24, 48, 2, 17, mint);
  r(x - 24, 69, 2, 4, mint);
  r(x + 24, 78, 1, 18, c);
  r(x - 19, 46, 2, 9, "528283");
  disc(x, 35, 32, 9, 8, c);
  e(x, 34, 19, 6, slate);
  e(x, 33, 12, 3, line);
  r(x - 5, 31, 11, 2, c);
  for (let j = 0; j < 6; j++) r(x - 9 + j * 3, 42, 1, 4, ink);
  // The symbols mark the four specialist paths.
  if (i === 0) {
    for (let d of [-1, 1]) {
      e(x + d * 10, 72, 8, 12, low);
      e(x + d * 10, 71, 7, 11, c);
      e(x + d * 5, 73, 4, 6, "0b2636");
      arc(x + d * 9, 71, 5, 8, 204, 288, white, 2);
      path([x + 6 * d, 72, x + 3 * d, 74, x + 2 * d, 85, x + 4 * d, 90], c, 1);
    }
  } else if (i === 1) {
    poly(
      [
        x - 21,
        72,
        x - 11,
        63,
        x,
        60,
        x + 11,
        63,
        x + 21,
        72,
        x + 11,
        81,
        x,
        84,
        x - 11,
        81,
      ],
      c,
    );
    poly(
      [x - 17, 72, x - 8, 65, x + 8, 65, x + 17, 72, x + 8, 79, x - 8, 79],
      slate,
    );
    e(x, 72, 9, 9, low);
    e(x, 72, 6, 6, c);
    e(x, 72, 4, 4, ink);
    e(x + 4, 68, 2, 2, white);
  } else if (i === 2) {
    for (let t = 0; t < 8; t++) {
      const X = x + Math.cos(t * 0.785) * 13,
        Y = 73 + Math.sin(t * 0.785) * 13;
      l(x, 73, X, Y, c, 2);
      l(X, Y, X - 3, Y - 6, c);
      l(X, Y, X + 5, Y + 2, c);
      e(X - 3, Y - 6, 1, 1, white);
    }
    e(x, 73, 6, 6, c);
    e(x, 72, 3, 3, low);
    p(x, 72, white);
  } else {
    for (let d of [-1, 1]) e(x + d * 8, 68, 9, 9, c);
    poly([x - 17, 68, x + 17, 68, x, 89], c);
    path(
      [x - 16, 72, x - 6, 72, x - 3, 66, x + 1, 79, x + 4, 71, x + 16, 71],
      ink,
      2,
    );
    path([x - 12, 65, x - 10, 63, x - 7, 63], white, 2);
  }
  // Console and status lights
  poly([x - 17, 118, x + 14, 118, x + 18, 129, x - 20, 129], ink);
  r(x - 13, 120, 25, 6, "2a444b");
  for (let t = 0; t < 9; t++) r(x - 12 + t * 2, 121, 1, 3, t < 6 ? c : low);
  r(x + 8, 121, 3, 3, white);
}
base(248, 88, 44, 20, 12);
disc(248, 85, 27, 9, 8, mint);
for (let s of [-1, 1]) {
  r(246 + s * 22, 48, 5, 36, line);
  r(247 + s * 22, 49, 1, 28, mint);
}
e(248, 73, 15, 12, "93d5ca");
r(233, 31, 31, 44, "92c3cd");
e(248, 73, 12, 9, "902f4f");
r(236, 50, 25, 25, "bf395b");
r(239, 51, 9, 25, "ff656e");
e(248, 50, 12, 4, "ff9b87");
r(237, 39, 3, 34, white);
r(243, 40, 2, 8, white);
disc(248, 26, 21, 6, 9, "ffc363");
e(248, 25, 11, 4, "fc8867");
e(248, 23, 10, 3, "ffd38c");
path([244, 62, 249, 57, 253, 63, 251, 68, 245, 68, 244, 62], "fff4ba", 1);
await save("gly");

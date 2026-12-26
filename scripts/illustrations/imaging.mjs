import {
  sprite,
  save,
  r,
  l,
  path,
  poly,
  e,
  o,
  arc,
  round,
  word,
} from "./paint.mjs";
sprite(346, 219);
const ink = "080d16",
  slate = "364350",
  teal = "4c8292",
  gray = "7992a0",
  hi = "c0d4dc",
  paper = "deebea",
  white = "f6feff",
  amber = "ffb057";
for (let x of [31, 81, 128, 177, 224, 271]) {
  r(x, 47, 1, 127, "1c232c");
  r(x + 1, 150, 46, 1, "272f39");
}
for (let y = 172; y < 210; y += 10) l(18, y, 317, y, "22232b");
for (let x = 31; x < 316; x += 31)
  l(167 + (x - 167) * 0.5, 151, x, 208, "1b2531");
e(112, 177, 86, 13, ink);
e(249, 178, 81, 8, ink);
for (let x = 109; x > 78; x -= 3) {
  round(x - 54, 41, 112, 128, 45, x > 95 ? slate : gray);
}
round(16, 39, 127, 135, 49, "687787");
round(15, 37, 126, 135, 49, hi);
e(79, 99, 64, 65, hi);
e(76, 95, 62, 63, paper);
arc(76, 95, 61, 61, 161, 334, white, 2);
e(76, 96, 49, 51, gray);
e(76, 95, 48, 48, "b7cbcf");
e(76, 96, 45, 46, teal);
e(76, 96, 42, 43, "1a2a39");
o(76, 96, 44, 45, "5dcbd1", 2);
arc(76, 96, 44, 45, 210, 326, "b4ffff", 2);
e(76, 96, 35, 38, slate);
e(82, 98, 33, 35, ink);
arc(82, 99, 32, 34, 142, 297, "75a2b4");
for (let i = 0; i < 36; i++) {
  const x = Math.cos(i * 0.17453),
    y = Math.sin(i * 0.17453);
  l(76 + 38 * x, 96 + 39 * y, 76 + 40 * x, 96 + 41 * y, "6992a5");
}
for (let x of [17, 119]) {
  round(x, 99, 16, 24, 2, slate);
  r(x + 2, 101, 12, 6, ink);
  r(x + 3, 103, 8, 2, amber);
  for (let y of [110, 115])
    for (let i = 0; i < 3; i++) r(x + 2 + 4 * i, y, 3, 3, hi);
}
r(64, 39, 24, 5, slate);
r(66, 40, 20, 2, "77e1dd");
r(76, 61, 1, 9, amber);
r(72, 65, 9, 1, amber);
r(147, 86, 8, 48, ink);
for (let i = 0; i < 10; i++) r(148, 88 + i * 4, 7, 2, teal);
// Fixed base under the sliding table
poly([54, 125, 98, 125, 164, 200, 107, 200], slate);
poly([58, 126, 89, 127, 145, 194, 105, 194], teal);
path([80, 139, 110, 175, 127, 175], hi, 3);
r(100, 193, 66, 10, ink);
r(104, 191, 58, 8, gray);
r(105, 192, 48, 2, hi);
// Film display, with an opening for the real sample scan.
r(246, 162, 19, 25, slate);
r(247, 164, 8, 20, gray);
r(216, 182, 77, 6, slate);
r(220, 181, 70, 3, gray);
round(166, 16, 173, 161, 9, ink);
round(167, 14, 170, 160, 9, slate);
round(168, 14, 166, 156, 8, "53616c");
round(169, 16, 164, 154, 7, "252b33");
round(181, 25, 142, 138, 3, ink);
r(187, 28, 130, 130, "020507");
for (let j = 0; j < 40; j++) {
  r(170, 30 + j * 3, j % 4 ? 3 : 6, 1, "8396a4");
}
for (let i = 0; i < 4; i++) r(325, 42 + i * 18, 5, 14, i === 0 ? amber : gray);
r(313, 166, 11, 1, "b7ffc9");
word(190, 17, "MRI", hi);
for (let i = 0; i < 12; i++) r(220 + i * 6, 20, 3, 1, gray);
// Low-profile control keys
poly([192, 187, 265, 187, 277, 204, 182, 204], slate);
for (let j = 0; j < 3; j++)
  for (let i = 0; i < 13; i++)
    r(195 + i * 5.4 - j * 2, 189 + j * 5, 4, 3, i === 12 ? amber : gray);
e(297, 194, 12, 6, slate);
e(297, 192, 11, 6, hi);
r(296, 187, 1, 6, gray);
r(295, 188, 3, 3, amber);
await save("mri");

import {
  sprite,
  save,
  r,
  p,
  l,
  path,
  poly,
  e,
  arc,
  round,
  rx,
  pick,
  leaves,
  word,
  cloud,
  bezier,
  silhouette,
  palm,
  tree,
} from "./paint.mjs";
sprite(360, 232);
const ink = "241329",
  plum = "452037",
  cream = "ffdb90",
  red = "aa422e",
  foliage = ["281a33", "463034", "714337", "aa6139", "ec974f"];
// Sunset through an opening in the street.
for (let y = 15; y < 167; y++) {
  const w = Math.floor(Math.sqrt(1 - ((y - 166) / 152) ** 2) * 166);
  r(
    180 - w,
    y,
    w * 2,
    1,
    y < 39
      ? "894264"
      : y < 56
        ? "cd5666"
        : y < 82
          ? "fb8461"
          : y < 94
            ? "ffb363"
            : "ffcf6a",
  );
}
cloud(105, 59, 93, 10, ["9a435a", "bf525c", "ea6461", "ffb35f"]);
cloud(237, 69, 112, 12, ["c14d58", "e96e5b", "ff9b63", "ffb86a"]);
e(180, 101, 30, 30, "fff4b1");
for (let i = 0; i < 12; i++)
  r(109 + rx(136), 81 + rx(30), 8 + rx(31), 1, pick(["ffbf67", "ffe09b"]));
silhouette(69, 151, 224, 34, ["ba5c51", "d57251", "ffc06b", "ff8d55"]);
for (let i = 0; i < 6; i++)
  tree(105 + i * 27, 161, 24 + rx(10), [
    "7b3a44",
    "8e4241",
    "ba5d48",
    "f49044",
  ]);
// Concrete with warm seams of evening light
poly(
  [
    19, 144, 335, 144, 359, 193, 335, 205, 303, 205, 310, 212, 234, 218, 115,
    218, 94, 211, 36, 211, 5, 195,
  ],
  "8f4d48",
);
poly([140, 147, 214, 147, 324, 213, 283, 215, 114, 220, 55, 207], "f59959");
for (let i = 0; i < 573; i++) {
  let x = 23 + rx(307),
    y = 151 + rx(57);
  r(
    x,
    y,
    rx(10),
    1,
    Math.abs(x - 175) < y - 95
      ? pick(["cf6b47", "d87949", "ffb367", "ffa861"])
      : pick(["6d3a42", "5c3442", "ab5750"]),
  );
}
for (let x of [84, 174, 286]) l(168 + (x - 175) * 0.25, 154, x, 211, "b36142");
for (let j of [159, 172, 195]) l(33, j, 330, j, "bd6e4a");
poly([12, 151, 170, 147, 29, 185], "6e3942");
poly([209, 151, 343, 151, 346, 182], "753445");
// Rows of capiz windows and corrugated roofs
function house(x, y, w, h, c, trim, sign = false) {
  const side = Math.floor(w * 0.28);
  r(x, y, w, h, c);
  r(x + w - side, y, side, h, trim);
  r(x, y, w, 4, ink);
  for (let i = 3; i < w; i += 6) r(x + i, y, 1, h, trim);
  r(x - 4, y - 4, w + 9, 5, ink);
  poly([x - 4, y - 5, x + 6, y - 15, x + w - 9, y - 15, x + w + 5, y - 5], red);
  for (let i = 4; i < w - 8; i += 4)
    l(x + i, y - 15, x + i - 7, y - 6, "e17142", 2);
  r(x - 2, y - 5, w + 8, 2, cream);
  for (let i = x + 3; i < x + w - 12; i += 14) {
    r(i, y + 7, 12, 19, ink);
    r(i + 1, y + 8, 10, 16, i < x + w - side ? "c06842" : "793645");
    for (let a = 0; a < 2; a++)
      for (let j = 0; j < 3; j++)
        r(
          i + 2 + a * 5,
          y + 9 + 5 * j,
          4,
          4,
          pick([cream, "ed9756", "f9ae51", "8e4d46"]),
        );
  }
  r(x, y + 28, w, 2, ink);
  r(x - 3, y + 31, w + 7, 4, plum);
  r(x + 3, y + 34, w - 5, h - 34, trim);
  for (let i = x + 6; i < x + w - 11; i += 13) {
    r(i, y + 37, 12, h - 37, ink);
    for (let j = y + 41; j < y + h - 1; j += 4) r(i + 1, j, 8, 1, "593044");
  }
  if (sign) {
    r(x + 3, y + 33, w - 7, 19, "6f2932");
    r(x + 4, y + 34, w - 9, 16, "ffc567");
    r(x + 5, y + 35, w - 11, 14, "9b332b");
    word(x + 15, y + 38, "SARI-SARI", "fff2a4");
    for (let i = x + 3; i < x + w - 9; i += 6) {
      r(i, y + 52, 6, 6, i % 4 === 1 ? "d34638" : "f8ae63");
      e(i + 3, y + 58, 3, 2, i % 4 === 1 ? "942b2c" : "eb7844");
    }
    r(x + 10, y + 61, w - 24, 12, "68353b");
    for (let j = 0; j < 13; j++)
      r(
        x + 10 + j * 4,
        y + 63,
        2,
        10,
        pick(["f2844f", "fec170", "ae4141", "2e3346"]),
      );
    r(x + 4, y + 74, w - 13, 3, "d86a36");
  }
}
house(102, 109, 44, 45, "c38050", "724245");
house(72, 87, 53, 72, "c66543", "6c3942");
house(26, 66, 79, 98, "bc784e", "814241", true);
house(209, 106, 57, 49, "d79062", "86414a");
house(244, 87, 52, 72, "d0674d", "683344");
house(272, 73, 63, 94, "775759", "482c41");
for (let x of [14, 113, 222, 305, 334]) {
  tree(x, 166, 34 + rx(22), foliage);
  leaves(x, 161, 15, foliage);
}
palm(56, 53, 38, ["583044", "965350", "ae6255"]);
palm(298, 66, 50, ["583044", "965350", "ae6255"]);
for (let [x, y] of [
  [98, 44],
  [146, 92],
  [264, 35],
  [223, 101],
]) {
  r(x, y, 4, 162 - y, plum);
  r(x + 2, y, 1, 162 - y, "aa6547");
  r(x - 11, y + 5, 26, 3, ink);
  r(x - 7, y + 10, 18, 2, ink);
  for (let i = -10; i <= 10; i += 10) r(x + i, y + 2, 2, 3, ink);
}
for (let k = 0; k < 3; k++) {
  bezier(
    [98, 47 + k * 4, 151, 115 + k * 5, 233, 73 + k * 5, 267, 38 + k * 4],
    plum,
  );
  bezier([99, 48 + k * 3, 54, 56, 27, 42 + k * 4, 11, 28 + k * 5], ink);
  bezier([265, 41 + k * 4, 302, 51 + k * 3, 332, 38, 353, 41 + k * 4], ink);
}
bezier([265, 41, 237, 76, 232, 99, 224, 105], ink, 2);
r(260, 120, 10, 17, ink);
r(262, 122, 6, 5, "ffce75");
r(146, 126, 5, 9, "ef9151");
// Chalk target, traffic paint and scattered pebbles
for (let i = 0; i < 5; i++)
  arc(195, 187, 65 + (i % 2), 12 + (i % 3), 4 + i * 72, i * 72 + 66, "ffe6aa");
arc(195, 187, 52, 9, 180, 352, "ffc987");
for (let i = 0; i < 42; i++) {
  let x = 28 + rx(284),
    y = 170 + rx(33);
  if (Math.abs(x - 195) > 70)
    r(x, y, 1 + rx(3), 1, pick(["f0b36b", "653145", "ffb075"]));
}
for (let x of [123, 170, 195]) {
  const y = x === 170 ? 50 : 63;
  path([x - 3, y, x, y + 2, x + 3, y - 1], ink);
}
await save("tump");
sprite(36, 54);
r(3, 5, 30, 44, ink);
r(4, 5, 28, 44, "973e31");
r(7, 5, 21, 44, "be4a2b");
r(10, 5, 9, 44, "ee6b34");
r(11, 5, 3, 44, "ff9751");
for (let y of [5, 10, 16, 36, 41, 47]) {
  r(3, y, 30, 2, "6b3831");
  r(4, y, 26, 1, "e69a60");
  r(10, y, 5, 1, "ffd993");
}
for (let i = 0; i < 51; i++)
  p(4 + rx(25), 10 + rx(32), pick(["d16440", "933630", "ec803e"]));
e(18, 49, 15, 3, "311e2d");
arc(18, 48, 14, 2, 0, 180, "ffad64");
e(18, 5, 15, 4, "f7c17d");
e(18, 5, 12, 3, "633138");
e(18, 6, 10, 1, "422132");
word(9, 23, "ML", "ffdf85", 1, 2);
r(23, 28, 2, 2, cream);
await save("can");
sprite(49, 23);
round(2, 3, 45, 18, 7, ink);
round(4, 2, 41, 16, 7, "d24733");
round(4, 1, 41, 14, 7, "ff8150");
round(6, 3, 37, 11, 5, "ee5030");
for (let i = 0; i < 12; i++) r(10 + i * 2, 5, 1, 7, "cc3423");
path([17, 0, 34, 7, 16, 14], "432035", 4);
path([17, 0, 34, 7, 16, 14], "ffdb75", 2);
await save("slipper");

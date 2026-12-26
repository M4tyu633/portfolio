import {
  sprite,
  save,
  r,
  p,
  l,
  poly,
  e,
  arc,
  round,
  rx,
  pick,
  spark,
  stars,
  leaves,
  word,
  cloud,
  silhouette,
  palm,
  tree,
} from "./paint.mjs";
sprite();
const ink = "0c2353",
  white = "eee8d8",
  brass = "ffb548",
  night = "0e326e",
  forest = ["092458", "104681", "137b89", "4db696", "91d875"];
// A dense city behind two wings of a hospital
stars(30, 12, 262, 118, 82, ["70b2ee", "3471e4", "8ccceb", "5286dd"]);
for (let [x, y] of [
  [269, 25],
  [191, 16],
  [69, 31],
  [39, 72],
  [300, 82],
])
  spark(x, y, 3, "91c8ea", "ffffcd");
cloud(58, 81, 55, 7, ["2d6dd2", "5388e3", "82aee8"]);
cloud(255, 55, 71, 5, ["4271d7", "6294e7", "9ec3ee"]);
silhouette(19, 160, 268, 67, ["214ca5", "163c95", "4080d6", "2e5db5"]);
silhouette(241, 158, 49, 77, ["254fa8", "10357c", "6a94e5", "2961b5"]);
function windows(x, y, n, h, dx, dy) {
  r(x - 2, y - 2, n * dx + 3, h + 4, ink);
  for (let i = 0; i < n; i++) {
    const X = x + i * dx,
      lit = rx() > 0.52;
    r(X, y, dx - 1, h, lit ? "f5ac53" : "3265a3");
    r(X, y, dx - 1, h - 3, lit ? "ffe7a2" : "5b97c5");
    r(X, y, dx - 1, 2, lit ? "fff6c8" : "88c1da");
    if (i % 3 === 1) r(X + 2, y + 2, 1, h - 4, lit ? "fff4ba" : "7ac3dc");
    r(X, y + dy, dx - 1, 1, lit ? "ad6b3e" : "194685");
    r(X, y + h - 1, dx - 1, 1, lit ? "f78946" : "1e4786");
  }
}
function wing(x, y, w, levels) {
  r(x, y, w, 166 - y, "4668a0");
  r(x + 1, y + 4, w - 14, 158 - y, "a5c4d6");
  for (let k = 0; k < levels; k++) {
    let top = y + 24 * k;
    r(x - 2, top, w + 4, 6, "425d94");
    r(x - 2, top, w - 9, 4, "b6cee1");
    r(x - 3, top, w - 8, 2, white);
    windows(x + 5, top + 8, Math.floor((w - 23) / 8), 13, 8, 4);
    r(x + w - 10, top + 6, 9, 15, "183b7b");
    r(x + w - 10, top + 7, 9, 2, "2d5283");
  }
}
r(63, 63, 20, 22, night);
r(64, 64, 18, 22, "6080a8");
r(70, 48, 2, 18, ink);
p(70, 48, "ff7864");
r(230, 58, 2, 37, "97bcd8");
r(219, 86, 24, 13, ink);
r(218, 83, 21, 8, "95adc1");
wing(40, 77, 86, 4);
wing(182, 91, 93, 3);
// Central block with narrow glass stairwell
r(106, 58, 105, 111, ink);
r(108, 52, 93, 115, "9fb6d3");
r(192, 54, 18, 111, "607bb1");
for (let i = 0; i < 6; i++) r(195 + i * 3, 62, 1, 78, "335781");
r(115, 43, 74, 20, "557baa");
r(116, 42, 68, 13, "d7e1e6");
r(104, 52, 107, 6, ink);
r(105, 52, 92, 4, "fff3dc");
r(106, 56, 91, 2, "719cc2");
for (let j = 0; j < 3; j++) {
  windows(114, 65 + 24 * j, 9, 15, 9, 5);
  r(107, 82 + 24 * j, 91, 5, "7395bc");
  r(107, 82 + 24 * j, 91, 3, white);
}
r(137, 28, 36, 95, "335483");
r(133, 26, 35, 100, "ebebdc");
r(133, 26, 35, 2, "fff9e7");
r(136, 30, 29, 29, ink);
r(137, 31, 27, 27, "87414f");
r(138, 31, 25, 25, "cd3648");
r(146, 34, 8, 19, "fff7dd");
r(140, 40, 20, 7, "fff7dd");
for (let i = 0; i < 7; i++) {
  r(137 + i * 4, 66, 3, 49, "839bae");
  r(137 + i * 4, 65, 2, 48, "466387");
}
r(91, 118, 127, 48, "173971");
r(94, 120, 118, 43, "aad3e4");
windows(103, 129, 10, 29, 10, 7);
for (let x of [97, 113, 189, 205]) {
  r(x, 131, 7, 32, "6784a5");
  r(x, 131, 4, 32, "eceddb");
}
r(132, 132, 39, 29, ink);
r(135, 133, 33, 28, "5eacd2");
r(136, 138, 31, 22, "3381ab");
r(151, 133, 2, 29, white);
for (let x of [139, 155]) {
  l(x, 154, x + 8, 145, "4ab7c5", 2);
  r(x + 5, 147, 2, 6, brass);
}
r(86, 111, 135, 22, ink);
r(86, 110, 135, 19, "eff4e0");
r(87, 128, 134, 3, brass);
r(89, 112, 128, 14, "0e4584");
word(128, 115, "HOSPITAL", "fff4c9", 1, 2);
for (let x of [94, 197]) {
  r(x, 118, 14, 1, "98cff8");
  r(x, 121, 14, 1, "399ad7");
}
for (let i = 0; i < 4; i++) {
  r(111 - i * 5, 159 + i * 3, 83 + i * 10, 3, "597599");
  r(111 - i * 5, 159 + i * 3, 83 + i * 10, 1, white);
}
// Road and verge
for (let x of [28, 77, 228, 275]) tree(x, 165, 24 + rx(15), forest);
palm(46, 164, 88, forest);
palm(252, 168, 90, forest);
palm(277, 163, 67, forest);
for (let x = 22; x < 294; x += 9)
  if (x < 95 || x > 210) leaves(x, 160, 14, forest);
r(14, 168, 288, 10, "7386a1");
r(13, 168, 289, 2, "dddacd");
for (let i = 0; i < 27; i++) r(11 + i * 11, 174, 11, 4, i % 2 ? "f4b753" : ink);
r(5, 178, 307, 26, "162951");
r(18, 179, 285, 9, "233e64");
for (let j = 0; j < 4; j++)
  r(17 + j * 3, 179 + j * 6, 285 - j * 5, 1, pick(["2b4265", "1a2c52"]));
for (let j = 0; j < 10; j++) r(8 + j * 32, 199, 17, 2, "e2b371");
for (let i = 0; i < 88; i++)
  r(
    26 + rx(250),
    180 + rx(26),
    2 + rx(14),
    1,
    pick(["6e5262", "1b4080", "263766", "314d6d"]),
  );
for (let x = 28; x < 110; x += 16)
  poly([x, 180, x + 8, 180, x - 5, 196, x - 15, 196], "b5cbdb");
for (let x of [29, 277]) {
  r(x - 1, 121, 3, 52, ink);
  r(x - 3, 167, 7, 6, night);
  const d = x === 29 ? 1 : -1;
  l(x, 123, x + 7 * d, 117, ink, 2);
  round(x + 7 * d - 6, 116, 13, 4, 1, ink);
  r(x + 7 * d - 5, 119, 11, 2, "ffe592");
}
// Gold-lined, blue public utility jeep
await save("gov");
sprite(126, 53);
e(63, 46, 58, 4, ink);
round(4, 17, 116, 24, 3, "132341");
r(12, 9, 76, 17, ink);
for (let x of [22, 91]) {
  e(x, 40, 10, 10, "0d172e");
  e(x, 40, 6, 6, "a4bcc8");
  e(x, 40, 5, 5, "34344b");
  e(x, 40, 3, 3, "eee3b9");
  p(x, 40, "646688");
}
r(9, 8, 79, 19, "c27422");
r(10, 8, 77, 15, "ffba3e");
for (let i = 0; i < 6; i++) {
  const x = 12 + i * 11;
  r(x, 10, 9, 12, ink);
  r(x, 11, 9, 7, "345a7a");
  l(x + 2, 16, x + 6, 12, "5493b1");
  r(x, 20, 9, 1, "e8dfb1");
  if ([0, 2, 3, 5].includes(i)) {
    e(x + 5, 16, 2, 3, "16192a");
    e(x + 4, 20, 3, 2, "1d253b");
  }
}
poly([79, 7, 94, 7, 104, 23, 79, 23], "eca03c");
poly([82, 9, 93, 9, 100, 21, 82, 21], night);
l(84, 17, 89, 11, "55abd1", 2);
r(78, 10, 2, 28, "e48027");
round(4, 4, 92, 5, 2, "ffaf26");
r(8, 3, 85, 2, "fff9bf");
r(5, 8, 91, 1, "fff0a1");
r(5, 24, 112, 9, "ffc449");
r(5, 24, 108, 2, "fff3a0");
r(6, 31, 79, 4, "df532d");
r(6, 35, 6, 5, "667789");
r(32, 35, 50, 5, "a1bcd1");
r(33, 37, 49, 1, "fff4da");
r(30, 40, 53, 2, ink);
r(32, 25, 42, 9, "16508a");
word(35, 26, "MANILA", "fff0be");
r(102, 23, 14, 16, "6682a5");
r(104, 26, 12, 9, "29334b");
for (let i = 0; i < 4; i++) r(105 + 3 * i, 25, 1, 11, "b6c7cb");
r(116, 26, 3, 7, "fff7bf");
r(102, 38, 20, 3, "d1d9cf");
r(3, 25, 3, 6, "ee5234");
for (let x of [22, 91]) {
  arc(x, 40, 11, 10, 180, 360, "ffaf30", 2);
  arc(x, 40, 12, 11, 180, 360, "fff2a2");
}
await save("jeep");

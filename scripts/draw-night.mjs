// Pixel illustrations for the portfolio. Run with node scripts/draw-night.mjs.
// Coordinates are in the low resolution sprite grid. No external artwork.
import sharp from "sharp";
let seed = 2612;
function random(n = 1) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return (seed / 4294967296) * n;
}
const pick = (a) => a[Math.floor(random(a.length))];
const int = Math.round;
const colors = new Map();
let width, height, data;
function sprite(w, h) {
  width = w;
  height = h;
  data = Buffer.alloc(w * h * 4);
}
function block(x, y, w, h, color) {
  if (!colors.has(color)) colors.set(color, parseInt(color + "ff", 16));
  const rgb = colors.get(color);
  x = int(x);
  y = int(y);
  for (let j = Math.max(0, y); j < Math.min(y + int(h), height); j++) {
    for (let i = Math.max(0, x); i < Math.min(x + int(w), width); i++)
      data.writeUInt32BE(rgb, (j * width + i) * 4);
  }
}
function pt(x, y, c) {
  block(x, y, 1, 1, c);
}
function line(x, y, X, Y, c) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(x - X), Math.abs(y - Y))));
  for (let i = 0; i <= n; i++)
    pt(x + ((X - x) * i) / n, y + ((Y - y) * i) / n, c);
}
function oval(x, y, rx, ry, c) {
  for (let j = -ry; j <= ry; j++) {
    const d = int(rx * Math.sqrt(1 - (j / ry) ** 2));
    block(x - d, y + j, d * 2 + 1, 1, c);
  }
}
function ring(x, y, r, c) {
  for (let i = 0; i < r * 8; i++) {
    const a = (Math.PI * i) / (r * 4);
    pt(x + Math.cos(a) * r, y + Math.sin(a) * r, c);
  }
}
async function save(name) {
  await sharp(data, { raw: { width, height, channels: 4 } })
    .png({ palette: true, effort: 10, colors: 256 })
    .toFile("public/manila/" + name + ".png");
}
const night = "0b0c1c";
function stars(x, y, w, h, count) {
  for (let i = 0; i < count; i++) {
    const X = x + random(w),
      Y = y + random(h);
    pt(
      X,
      Y,
      pick([
        "686594",
        "3c3e6d",
        "3b3565",
        "a79abd",
        "676086",
        "353258",
        "2d2c54",
      ]),
    );
  }
}
function sparkle(x, y) {
  line(x - 2, y, x + 2, y, "544774");
  line(x, y - 2, x, y + 2, "746288");
  line(x - 1, y, x + 1, y, "e0ac99");
  line(x, y - 1, x, y + 1, "f8d9a8");
  pt(x, y, "fffad5");
}
function sky() {
  stars(32, 5, 382, 108, 172);
  for (const [x, y] of [
    [96, 42],
    [170, 13],
    [258, 56],
    [351, 10],
    [399, 41],
    [118, 86],
  ])
    sparkle(x, y);
  // Two torn banks of clouds. Break the silhouette into stepped lobes.
  for (const [x, y, w] of [
    [108, 98, 84],
    [262, 77, 124],
    [360, 94, 140],
    [160, 62, 57],
    [364, 48, 32],
    [76, 72, 28],
  ]) {
    for (let i = 0; i < w * 0.74; i++) {
      let X = x + random(w) - w / 2,
        Y = y + Math.cos(X * 0.14) * 1.8 - random(4),
        d = (Math.abs(X - x) * 2) / w;
      let h = 1 + int((1 - d) * random(8));
      if (i < w * 0.42) oval(X, Y, 4 + int(random(8)), h, "191830");
      else
        block(
          X,
          Y + 1 + random(4),
          random(18),
          1,
          pick(["282345", "191830", "201d3a", "423155", "32254a"]),
        );
    }
  }
  // Faceted purple silhouettes across the far bank.
  for (let x = 28; x < 420; x++) {
    const h = int(
      6 + Math.min(x / 18, 18) + Math.sin(x / 23) * 6 + Math.cos(x / 11) * 1.4,
    );
    block(x, 124 - h, 1, h, "292244");
  }
}
const lights = [
  "c88076",
  "ffad6e",
  "ffe5ad",
  "ab8191",
  "997892",
  "726d9f",
  "736796",
  "754c76",
  "ffc582",
];
function tower(x, w, h, depth, spike = false) {
  const base = 122,
    y = base - h,
    side = Math.max(2, int(w * 0.28));
  let [wall, shadow, edge] = pick(
    depth === 0
      ? [
          ["272143", "211e38", "594365"],
          ["2f254b", "272344", "5c4768"],
        ]
      : depth === 1
        ? [
            ["231d42", "151531", "705177"],
            ["2c244f", "1a1838", "5a4674"],
            ["26234a", "141532", "74517c"],
          ]
        : [
            ["14152f", "0e0e27", "543456"],
            ["161632", "0f1129", "383058"],
            ["181631", "0d1028", "473659"],
          ],
  );
  if (w >= 8) {
    block(x + 2, y - 2, w - 4, 3, shadow);
    if (spike) {
      block(x + w / 3, y - 5, w * 0.42, 5, shadow);
      block(x + w * 0.5, y - 13, 1, 9, edge);
      pt(x + w * 0.5, y - 13, "ff766d");
      block(x + 2, y - 3, w - 4, 1, "f4957f");
    }
  }
  block(x, y, w, h, wall);
  block(x + w - side, y, side, h, shadow);
  block(x, y, 1, h, edge);
  block(x, y, w - side, 1, edge);
  const dx = depth < 1 ? 2 : 3,
    dy = depth === 2 ? 4 : 3;
  const ribbons = random() > 0.75;
  const lit = 0.27 + random(0.41);
  for (let j = y + 2; j < base - 1; j += dy) {
    if (ribbons) {
      block(x + 1, j, w - side - 1, 1, edge);
      if (random() > 0.78) block(x + 1, j, w - side - 1, 1, pick(lights));
    } else {
      if (depth === 2) block(x + 1, j + 1, w - side - 1, 1, shadow);
      for (let i = 1; i < w - 1; i += dx)
        if (random() < lit)
          block(
            x + i,
            j,
            dx - 1,
            1,
            depth === 0
              ? pick(["604f74", "493861", "73577d", "8c6078"])
              : pick(lights),
          );
    }
    if (random() > 0.52) pt(x + w - 2, j, pick(lights.slice(3, 7)));
  }
  if (h > 39 && depth === 1) {
    block(x + 1, y + 1, 1, h - 3, edge);
    for (let i = 0; i < h * 0.26; i++)
      pt(x + 1, y + 1 + random(h - 3), pick(lights));
  }
}
function city() {
  for (let x = 10; x < 426;) {
    const w = 4 + int(random(6));
    tower(
      x,
      w,
      int((0.15 + 0.85 * Math.min(1, x / 128)) * (12 + random(19))),
      0,
    );
    x += w - 1;
  }
  for (const [x, w, h] of [
    [43, 7, 14],
    [57, 12, 24],
    [66, 7, 31],
    [85, 10, 27],
    [100, 15, 39],
    [119, 8, 23],
    [139, 15, 35],
    [159, 10, 26],
    [173, 13, 27],
    [184, 14, 43],
    [202, 12, 49],
    [215, 14, 32],
    [232, 22, 39],
    [252, 12, 35],
    [290, 15, 36],
    [303, 17, 46],
    [325, 14, 57],
    [344, 21, 43],
    [371, 17, 61],
    [393, 9, 40],
    [401, 16, 55],
  ])
    tower(x, w, h, 1, [100, 202, 325, 371].includes(x));
  for (let x = 35; x < 427;) {
    let w = 7 + int(random(15));
    tower(x, w, int(6 + random(x < 75 ? 11 : 18)), 2);
    x += w - 1;
  }
  // A pier with illuminated kiosks and a ferry.
  block(0, 122, 420, 4, "17152d");
  for (let x = 54; x < 420; x += 4) {
    block(x, 121, random(4), 1, pick(lights));
    block(x, 123, random(5), 1, "49355c");
  }
}
function wheel(x, y, r) {
  line(x - 13, y + r + 4, x, y, "f8957e");
  line(x + 13, y + r + 4, x, y, "e78d7d");
  for (let i = 0; i < 24; i++) {
    const a = (Math.PI * i) / 12,
      dx = Math.cos(a),
      dy = Math.sin(a);
    line(
      x,
      y,
      x + (r - 1) * dx,
      y + (r - 1) * dy,
      i % 3 === 0 ? "ab6c8c" : "72507c",
    );
  }
  for (let [dist, c] of [
    [r - 4, "9d5a83"],
    [r - 2, "594471"],
    [r, "f19493"],
    [r + 1, "ab5a81"],
  ])
    ring(x, y, dist, c);
  for (let i = 0; i < 24; i++) {
    const a = (Math.PI * i) / 12,
      X = int(x + (r + 1) * Math.cos(a)),
      Y = int(y + (r + 1) * Math.sin(a));
    block(X - 1, Y, 3, 3, "432c56");
    block(X - 1, Y, 3, 2, "ffb27f");
    pt(X, Y, "fffdb2");
  }
  oval(x, y, 4, 4, "ae5976");
  oval(x, y, 2, 2, "ffbb72");
  pt(x, y, "fffbd3");
  for (let s of [-1, 1]) {
    line(x, y, x + s * 11, y + r + 6, "ffcf86");
    line(x + s, y, x + s * 12, y + r + 6, "8c4c72");
  }
  block(x - 19, y + r + 2, 39, 5, "3c2549");
  block(x - 19, y + r + 1, 39, 1, "fda37f");
  for (let i = 0; i < 38; i += 3) block(x - 18 + i, y + r + 3, 2, 1, "ffdb99");
}
function water() {
  block(0, 126, 420, 24, "12122a");
  for (let i = 0; i < 980; i++) {
    const x = int(random(420)),
      y = int(random(22));
    if (random() < 0.57 + y * 0.014)
      block(
        x,
        126 + y,
        random(8),
        1,
        pick(["191736", "272344", "191833", "302147", night]),
      );
  }
  for (let x0 of [
    54, 68, 101, 113, 134, 158, 196, 211, 230, 247, 260, 265, 278, 280, 287,
    311, 328, 336, 370, 382, 408,
  ]) {
    for (let i = 0; i < 26; i++) {
      let y = int(random(1) ** 1.35 * 25),
        x = x0 + random(y * 0.45 + 5) - y * 0.225;
      if (random() > y * 0.028)
        block(
          x,
          125 + y,
          1 + random(5),
          1,
          pick(
            y < 6 ? lights : ["784368", "593959", "d37578", "594061", "2e294a"],
          ),
        );
    }
  }
  block(0, 148, 420, 10, night);
  for (let i = 0; i < 160; i++)
    block(random(420), 145 + random(5), random(13), 2, night);
  for (let x = 4; x < 420; x += 18) {
    block(x, 140, 2, 7, night);
    block(x, 139, 2, 1, "493654");
  }
  block(0, 140, 420, 1, night);
  for (let x = 2; x < 420; x += 2)
    block(
      x,
      141 + Math.floor(2 * Math.sin(((x - 4) * Math.PI) / 18) ** 2),
      2,
      1,
      night,
    );
  // Foreground lamp posts and railing
  for (let [x, h] of [
    [90, 24],
    [183, 19],
    [362, 30],
    [394, 18],
  ]) {
    block(x - 1, 146 - h, 2, h, night);
    block(x - 2, 141, 4, 8, night);
    block(x - 3, 144 - h, 6, 6, night);
    block(x - 2, 145 - h, 4, 4, "fc9663");
    block(x - 1, 145 - h, 2, 3, "fff0b9");
    block(x - 4, 143 - h, 8, 1, night);
    block(x - 2, 142 - h, 4, 1, night);
    pt(x, 141 - h, night);
  }
  for (let x = 0; x < 94; x++) {
    const h = int((94 - x) * 0.42 + Math.cos(x * 0.14) * 3);
    block(x, 151 - h, 1, h, night);
  }
}
sprite(420, 154);
sky();
city();
wheel(271, 87, 30);
water();
await save("pier");

// Workbench. The monitor, hinge lamp, PC, book spines and keys share the same grid.
sprite(268, 92);
const dark = "08091b",
  shade = "13152a",
  alloy = "373853",
  light = "696889";
function panel(x, y, w, h, c) {
  block(x + 1, y, w - 2, h, c);
  block(x, y + 1, w, h - 2, c);
}
function diamond(x, y, r, c) {
  for (let j = -r; j <= r; j++)
    block(x - r + Math.abs(j), y + j, (r - Math.abs(j)) * 2 + 1, 1, c);
}
// Louvered window behind the PC and monitor
block(68, 2, 157, 74, dark);
block(71, 4, 150, 70, "313457");
block(72, 5, 148, 66, "1d2144");
for (let x = 72; x < 213; x += 6) {
  let h = 10 + int(random(30));
  block(x, 71 - h, 7, h, "131736");
  for (let j = 72 - h; j < 70; j += 3)
    if (random() > 0.48)
      block(x + 1, j, 3, 1, pick(["774470", "4e4668", "c28280"]));
}
stars(72, 7, 146, 23, 37);
for (let h = 5; h < 27; h += 5) {
  block(70, h, 153, 2, "13172e");
  block(70, h + 2, 153, 1, "4b4464");
}
for (const x of [81, 147, 212]) block(x, 4, 1, 25, alloy);
for (const x of [74, 146, 217]) block(x, 28, 2, 43, "121430");
block(212, 16, 1, 23, "b98580");
block(211, 37, 3, 4, "b98580");
block(66, 68, 160, 4, dark);
block(65, 68, 161, 1, "646081");
// Desktop and visible front edge
block(5, 77, 258, 7, "693d46");
block(2, 79, 264, 4, "945452");
block(0, 83, 268, 3, "cf7962");
block(0, 86, 268, 3, "482c3b");
block(7, 89, 254, 2, "151526");
for (let i = 0; i < 122; i++)
  block(
    8 + random(242),
    78 + random(6),
    random(9),
    1,
    pick(["713e45", "b46655", "512d3a"]),
  );
block(18, 84, 111, 1, "ffb96e");
function book(x, y, w, h, c, binding) {
  block(x, y, w, h, c);
  block(x + 1, y + 1, w - 1, 1, binding);
  block(x + 2, y + 2, w - 4, h - 3, "d89e75");
  block(x + 4, y + 3, w - 6, h - 4, "f7c88f");
  block(x + 3, y + h - 1, w + 1, 1, dark);
}
book(11, 72, 37, 7, "914456", "ea795b");
book(14, 66, 36, 6, "234958", "72ab92");
book(10, 61, 37, 5, "d1704c", "ffb76b");
// A few clumps of leaves on a clay pot
function plant(x, y, scale) {
  block(x - 6, y - 10, 13, 11, "ae5145");
  block(x - 5, y - 9, 6, 9, "ec8057");
  block(x - 8, y - 12, 17, 4, "7d3842");
  block(x - 8, y - 12, 12, 3, "ff9f65");
  block(x - 8, y - 12, 16, 1, "ffbd77");
  for (let i = 0; i < 31; i++) {
    let a = -0.92 + random(1.84),
      h = (6 + random(14)) * scale,
      X = x + h * Math.sin(a),
      Y = y - 11 - h * Math.cos(a);
    line(x, y - 12, X, Y, "335658");
    const c = pick(["308070", "285056", "417b71", "66a679", "3c7365"]);
    for (let t = 0; t < 4; t++)
      diamond(X - t * Math.sin(a), Y + t * Math.cos(a), t === 2 ? 2 : 1, c);
    line(X, Y, X + Math.cos(a), Y + 1, "94b978");
  }
}
plant(26, 60, 0.8);
// Lamp with jointed arms, curved brass shade and lit underside
oval(64, 78, 13, 2, dark);
oval(63, 77, 11, 2, "8a4546");
block(55, 76, 14, 1, "fdba72");
for (let dx = -2; dx < 3; dx++) {
  const c =
    dx === 2 ? "ffcf7f" : dx === 1 ? "e58252" : dx < 0 ? "502a38" : "ba5744";
  line(62 + dx, 76, 54 + dx, 38, c);
  line(54 + dx, 38, 80 + dx, 12, c);
}
for (let [x, y] of [
  [54, 38],
  [80, 12],
]) {
  oval(x, y, 4, 4, "763944");
  oval(x, y, 3, 3, "da7549");
  pt(x - 1, y - 1, "ffd28a");
  pt(x, y, dark);
}
for (let y = 8; y <= 36; y++) {
  for (let x = 68; x <= 107; x++) {
    const u = x - 86 + (y - 19) * 0.4;
    const j = (y - 19 + (x - 86) * 0.4) / 1.16;
    if (j < -8 || j > 11 || Math.abs(u) > (j < 0 ? 6 : 7 + j * 0.65)) continue;
    pt(
      x,
      y,
      u < -6
        ? "99453b"
        : u < -3
          ? "b45039"
          : j > 8
            ? "f79851"
            : u < 3
              ? "e57b42"
              : "fba855",
    );
  }
}
oval(95, 29, 5, 5, "ffbc5b");
oval(95, 28, 3, 4, "fff7b9");
for (let d = 0; d < 3; d++)
  line(81, 36 - d, 107, 25 - d, d === 0 ? "ffdc80" : "ffa24e");
for (let i = 0; i < 19; i++)
  pt(82 + random(16), 37 + random(20), pick(["9c5c4c", "77505c"]));
// Monitor stand and bezel
oval(145, 78, 29, 2, "51313f");
block(138, 53, 15, 23, alloy);
block(139, 65, 7, 9, "595876");
block(140, 65, 1, 11, "c58270");
block(125, 75, 39, 3, "1c1930");
block(126, 75, 37, 1, light);
panel(102, 21, 87, 46, dark);
panel(103, 21, 84, 44, "3d3954");
panel(104, 22, 83, 42, "171b32");
block(104, 21, 80, 1, "706383");
block(102, 23, 1, 39, "bb725a");
block(107, 25, 77, 36, "10102a");
block(107, 25, 77, 3, "34375b");
for (let i = 0; i < 3; i++)
  pt(109 + i * 2, 26, ["ef6a65", "ffc066", "7dcc8c"][i]);
block(107, 28, 14, 33, "1d1e3d");
block(123, 28, 3, 33, "181933");
for (let i = 0; i < 9; i++) {
  pt(109, 31 + i * 3, "8e7bb3");
  block(111, 31 + i * 3, 2 + random(7), 1, "665889");
  block(124, 31 + i * 3, 1, 1, "474767");
  let x = 129 + Math.min(i, 8 - i) * 3;
  for (let j = 0; j < (i % 4 === 0 ? 2 : 3); j++) {
    const w = 2 + int(random(8));
    block(
      x,
      31 + i * 3,
      w,
      1,
      pick(["fb8a99", "bd96ec", "72d5d3", "88abec", "f9c677", "6bd7a6"]),
    );
    x += w + 2;
  }
}
block(128, 58, 3, 1, "98e8aa");
pt(182, 63, "7fedb3");
// Case with two ring fans, glass and power switch
panel(191, 31, 34, 48, "100e21");
block(193, 31, 31, 1, "77648f");
block(192, 33, 31, 44, "211f3d");
block(204, 33, 18, 43, "0f1021");
for (let x = 194; x < 203; x += 2) block(x, 36, 1, 34, "393253");
for (let y of [44, 64]) {
  for (let [r, c] of [
    [8, "574365"],
    [7, "9675b6"],
    [6, "da8c95"],
    [3, "564570"],
  ])
    ring(212, y, r, c);
  for (let j = 0; j < 6; j++)
    line(
      212,
      y,
      212 + Math.cos(j * 1.047) * 5,
      y + Math.sin(j * 1.047) * 5,
      "3e365c",
    );
  oval(212, y, 2, 2, "1e1c35");
}
block(194, 73, 5, 1, "ffc074");
block(222, 33, 1, 43, "584e69");
plant(240, 78, 0.95);
// Mechanical keyboard, cord and mouse
block(102, 81, 76, 3, dark);
for (let j = 0; j < 3; j++) {
  for (let i = 0; i < 18; i++) {
    block(
      106 - j + i * 4,
      77 + j * 2,
      3,
      1,
      pick(["706181", "514969", "c28589", "92779a"]),
    );
  }
}
block(126, 81, 20, 1, "b48691");
block(104, 81, 4, 1, "ffad67");
line(185, 79, 178, 73, shade);
line(178, 73, 178, 68, shade);
oval(187, 80, 6, 2, dark);
oval(187, 79, 5, 2, "635474");
pt(185, 78, "eba39b");
ring(71, 69, 4, "d37548");
block(73, 63, 13, 14, "f1894e");
block(81, 64, 5, 12, "bf563f");
block(74, 63, 11, 1, "ffd287");
block(74, 64, 2, 10, "ffbe6a");
block(74, 77, 11, 1, "633748");
await save("desk");

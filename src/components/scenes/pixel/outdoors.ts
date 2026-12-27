import {
  type View,
  type Tiles,
  PI,
  TAU,
  box,
  line,
  oval,
  gem,
  tile,
  clamp,
  smooth,
  sin,
  cos,
  round,
  min,
} from "./drawing";
export function hospital(c: View, t: number, tiles: Tiles, margin = 0) {
  // Small flag mounted on the hospital roof.
  for (let j = 0; j < 26; j++) {
    const y = 61 + sin(j * 0.27 - t * 3) * j * 0.11;
    box(c, 232 + j, y, 1, 7, "#276de5");
    box(c, 232 + j, y + 7, 1, 6, "#f5505f");
    if (j < 10) box(c, 232 + j, y + j * 0.65, 1, 13 - j * 1.3, "#fff9d7");
  }
  gem(c, 235, 67, "#ffc64a", 2);
  const s = t % 8.5;
  const left =
    s < 1.9
      ? 146 + (180 + margin) * (s / 1.9) ** 2
      : s < 5.1
        ? -130 - margin + (276 + margin) * (1 - (1 - (s - 1.9) / 3.2) ** 2)
        : 146;
  const x = round(left);
  // The doors part once the jeepney stops.
  const gap = round(9 * min(clamp((s - 5.35) * 2), clamp((7.9 - s) * 2)));
  box(c, 151 - gap, 138, gap * 2 + 2, 23, "#17365a");
  for (const z of [-1, 1]) box(c, 151 + z * gap, 138, 2, 23, "#d8e5dc");
  if (gap > 4) box(c, 153 - gap, 141, gap * 2 - 2, 2, "#e5ba79");
  // Only the road is a viewport. The vehicle disappears behind its edges.
  c.save();
  c.beginPath();
  c.rect(margin ? -margin : 6, 133, margin ? 320 + 2 * margin : 304, 73);
  c.clip();
  c.drawImage(tiles.jeep, x, 145 + Number(s < 4.7 && sin(21 * t) > 0.45));
  for (const cx of [x + 22, x + 91]) {
    for (let i = 0; i < 5; i++) {
      const a = x * 0.11 + (i * TAU) / 5;
      box(c, cx + cos(a) * 4, 185 + sin(a) * 4, 2, 2, "#c8cbd2");
    }
  }
  if (s > 5.1) box(c, x + 3, 171, 3, 4, "#ff6446");
  if (s < 1.9 || s > 5.4) gem(c, x + 118, 174, "#ffe8a3", 3);
  c.restore();
  for (let i = 0; i < 5; i++)
    if (sin(t * 2 + i * 7) > 0.63)
      gem(c, [37, 120, 283, 226, 269][i], [118, 31, 118, 26, 25][i], "#fff8bb");
}

export function street(c: View, t: number, tiles: Tiles, margin = 0) {
  const s = t % 6.5,
    colors = ["#ff6350", "#f8b43e", "#459baa", "#fbde88", "#f9564a"];
  // A swaying string of banderitas, with a different lag for each flag.
  let last = 17;
  for (let j = 0; j < 313; j++) {
    const a = j / 312,
      y = 17 + sin(PI * a) * (28 + 1.8 * sin(t * 2 - a * 6));
    line(c, j + 22, last, j + 23, y, "#421e30");
    last = y;
    if (j % 16 === 2) {
      const drift = 4 * sin(t * 2.5 - j * 0.05) + 2;
      for (let k = 0; k < 14; k++) {
        const wide = 14 - k;
        box(
          c,
          j + 23 + k / 2 + (drift * k) / 14,
          y + 1 + k,
          wide,
          1,
          colors[(j >> 4) % colors.length],
        );
        if (k < 11)
          box(c, j + 23 + k / 2 + (drift * k) / 14, y + 1 + k, 2, 1, "#fff1a6");
      }
    }
  }
  for (let j = 0; j < 6; j++) {
    const x = 14 + ((j * 66 + t * (14 + j)) % 324),
      y = 124 + sin(t * 2 + j) * 5 + j * 8;
    box(c, x, y, 2 + cos(t + j), 1, "#ffcd59");
  }
  // A slipper follows a parabola. On impact the can spins, lands and rebounds.
  const hit = 0.72,
    after = s - hit,
    fall = clamp(after / 0.56),
    roll = clamp((after - 0.56) / 0.36),
    // Toss the can back to the chalk ring, then let it wobble on its rim.
    reset = smooth(clamp((s - 2.8) / 0.72)),
    settle = clamp((s - 3.52) / 0.44);
  const x = 196 + (1 - reset) * (49 * fall + 13 * roll),
    angle =
      fall * PI * 2.5 +
      0.11 * sin(PI * roll) -
      reset * PI * 0.5 +
      0.14 * sin(4 * PI * settle) * (1 - settle);
  const y =
    161 +
    (1 - reset) * (9 * fall - 38 * sin(fall * PI) - 8 * sin(roll * PI)) -
    24 * sin(PI * reset);
  oval(c, x + 4, 187, round(19 - 5 * clamp((159 - y) / 34)), 3, "#a5553e");
  tile(c, tiles.can, x, y, angle);
  if (s < hit) {
    const a = s / hit,
      X = -24 - margin + (185 + margin) * a,
      Y = 171 - 18 * a - 204 * a * (1 - a);
    if (X > 14) oval(c, X, 190, 16, 2, "#a8513f");
    tile(c, tiles.slipper, X, Y, PI * (2 * a + 0.02));
  } else {
    const a = clamp(after / 0.36),
      b = clamp((after - 0.36) / 0.23),
      out = clamp((s - 2.4) / 0.66);
    const X = 165 - 49 * a - 18 * b - (148 + margin) * out * out,
      Y =
        154 + 35 * a - 31 * sin(a * PI) - 8 * sin(b * PI) - 17 * sin(out * PI);
    if (X > -24 - margin) {
      oval(c, X, 196, 21, 3, "#b35f40");
      tile(c, tiles.slipper, X, Y, -PI * a - 0.06 * b - 0.6 * out);
    }
    if (after < 0.29)
      for (let i = 0; i < 8; i++) {
        const r = 15 + after * 141,
          d = (i * PI) / 4;
        line(
          c,
          185 + r * cos(d),
          158 + r * sin(d),
          185 + (r + 6) * cos(d),
          158 + (r + 6) * sin(d),
          "#fff5a1",
          2,
        );
      }
  }
}
export function court(c: View, t: number, tiles: Tiles, margin = 0) {
  const s = t % 5.4;
  // Top of the arc, entry through the hoop and three progressively smaller bounces.
  const entry = 1.02,
    x0 = 56,
    ring = 205,
    rim = 89;
  let x = 0,
    y = 0;
  const flight = (a: number) => 151 - 414 * a + 352 * a * a;
  if (s < entry) {
    const u = s / entry;
    x = x0 + (ring - x0) * u;
    y = flight(u);
    for (let j = 0.025; j < u - 0.1; j += 0.035)
      box(c, x0 + (ring - x0) * j, flight(j), 1, 1, "#e9bc95");
  } else if (s < 1.38) {
    const d = s - entry;
    x = ring + 24 * d;
    y = rim + 137 * d + 270 * d * d;
  } else if (s < 4.1) {
    const d = s - 1.38;
    x = 214 + (47 + margin / 2.72) * d;
    const b =
      d < 0.85
        ? d / 0.85
        : d < 1.48
          ? (d - 0.85) / 0.63
          : d < 1.88
            ? (d - 1.48) / 0.4
            : 1;
    y = 173 - (d < 0.85 ? 49 : d < 1.48 ? 24 : 9) * 4 * b * (1 - b);
  } else {
    const a = clamp((s - 4.1) / 1.3);
    x = -20 - margin + (76 + margin) * (1 - (1 - a) ** 2);
    y = 151 + 22 * (1 - a) - 15 * sin(a * PI * 2);
  }
  const net = clamp((s - entry + 0.03) / 0.54),
    bow = sin(PI * net);
  for (let i = 0; i < 9; i++) {
    const X = ring - 18 + i * 4.5,
      Y = rim + 20 + bow * 7,
      B = ring - 11 + i * 2.75 + bow * 5;
    line(c, X, rim, B, Y, "#c48e87");
    if (i < 8) {
      line(c, X, rim + 2, B + 3, Y, "#fff0d2");
      line(c, X + 4, rim + 2, B, Y, "#e6c8c8");
    }
  }
  if (margin || (x > 1 && x < 327)) {
    oval(c, x, 186, round(6 + clamp(y / 175) * 7), 2, "#23182e");
    tile(
      c,
      tiles.ball,
      x,
      y,
      s * 4 + clamp((s - 4.1) / 1.3) * (TAU * 4 - 5.4 * 4),
    );
  }
  // The front of the rim occludes the ball on the way down.
  line(c, ring - 20, 86, ring + 19, 86, "#6f2836", 4);
  line(c, ring - 20, 86, ring + 20, 86, "#ff7231", 2);
  line(c, ring - 16, 86, ring + 4, 86, "#ffcd72");
  for (let i = 0; i < 8; i++)
    if (sin(t * 1.7 + i * 34) > 0.81)
      gem(c, (i < 4 ? 29 : 272) + (i % 4) * 7, 44, "#fff8d6", 3);
  if (bow > 0.2)
    for (let i = 0; i < 6; i++)
      box(
        c,
        185 + i * 8 + sin(t + i) * 6,
        91 + net * 34,
        1,
        3,
        i % 2 ? "#ffd977" : "#f78471",
      );
}

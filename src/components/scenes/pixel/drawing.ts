export type View = CanvasRenderingContext2D;
export type Tiles = Record<string, HTMLImageElement>;
export const { sin, cos, round, PI, abs, min, max, floor } = Math;
export function box(
  c: View,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  c.fillStyle = color;
  c.fillRect(round(x), round(y), round(w), round(h));
}
export function line(
  c: View,
  x: number,
  y: number,
  u: number,
  v: number,
  color: string,
  size = 1,
) {
  const count = max(1, round(max(abs(u - x), abs(v - y))));
  c.fillStyle = color;
  for (let i = 0; i <= count; i++)
    c.fillRect(
      round(x + ((u - x) * i) / count),
      round(y + ((v - y) * i) / count),
      size,
      size,
    );
}
export function oval(
  c: View,
  x: number,
  y: number,
  w: number,
  h: number,
  color: string,
) {
  c.fillStyle = color;
  for (let j = -h; j <= h; j++) {
    const d = round(w * Math.sqrt(1 - (j / h) ** 2));
    c.fillRect(round(x) - d, round(y) + j, 2 * d + 1, 1);
  }
}
export function tile(
  c: View,
  bitmap: HTMLImageElement,
  x: number,
  y: number,
  angle = 0,
) {
  c.save();
  c.translate(round(x), round(y));
  c.rotate(angle);
  c.drawImage(bitmap, -floor(bitmap.width / 2), -floor(bitmap.height / 2));
  c.restore();
}
export function gem(c: View, x: number, y: number, color: string, n = 2) {
  line(c, x - n + 1, y, x + n - 1, y, color);
  line(c, x, y - n, x, y + n, color);
  box(c, x, y, 1, 1, "#fffad4");
}
export const clamp = (n: number) => max(0, min(1, n));
export const smooth = (n: number) => n * n * (3 - 2 * n);
export const TAU = PI * 2;
// A small display face for the chalkboard and instruments. Each row is a bitmask.
const font: Record<string, number[]> = {
  "0": [14, 17, 17, 17, 17, 17, 14],
  "1": [4, 12, 4, 4, 4, 4, 14],
  "2": [14, 17, 1, 2, 4, 8, 31],
  "3": [30, 1, 1, 14, 1, 1, 30],
  "4": [2, 6, 10, 18, 31, 2, 2],
  "5": [31, 16, 16, 30, 1, 1, 30],
  "6": [6, 8, 16, 30, 17, 17, 14],
  "7": [31, 1, 2, 4, 8, 8, 8],
  "8": [14, 17, 17, 14, 17, 17, 14],
  "9": [14, 17, 17, 15, 1, 2, 12],
  "+": [0, 4, 4, 31, 4, 4, 0],
  "-": [0, 0, 0, 31, 0, 0, 0],
  "=": [0, 0, 31, 0, 31, 0, 0],
  x: [0, 0, 17, 10, 4, 10, 17],
  y: [0, 0, 17, 17, 15, 1, 14],
  B: [30, 17, 17, 30, 17, 17, 30],
  P: [30, 17, 17, 30, 16, 16, 16],
  M: [17, 27, 21, 21, 17, 17, 17],
  C: [14, 17, 16, 16, 16, 17, 14],
  A: [14, 17, 17, 31, 17, 17, 17],
  T: [31, 4, 4, 4, 4, 4, 4],
  H: [17, 17, 17, 31, 17, 17, 17],
  O: [14, 17, 17, 17, 17, 17, 14],
  N: [17, 25, 21, 19, 17, 17, 17],
  G: [14, 17, 16, 23, 17, 17, 15],
};
export function letters(
  c: View,
  x: number,
  y: number,
  word: string,
  color: string,
  scale = 1,
) {
  for (const ch of word) {
    font[ch]?.forEach((row, j) => {
      for (let i = 0; i < 5; i++)
        if (row & (16 >> i))
          box(c, x + i * scale, y + j * scale, scale, scale, color);
    });
    x += scale * 6;
  }
}

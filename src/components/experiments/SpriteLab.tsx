"use client";
import { useState } from "react";

// Same MSB-first byte order, XOR and VF flag as the interpreter's DRW opcode.
// Use a small window on the display so every pixel is visible at phone widths.
const sprite = [0x18, 0x3c, 0x7e, 0xff, 0x3c, 0x66, 0x42];
const columns = 20;
function lit(x: number, y: number, origin: number) {
  const bit = x - origin;
  return bit >= 0 && bit < 8 && !!(sprite[y] & (128 >> bit));
}
export default function SpriteLab() {
  const [offset, move] = useState(5);
  const [draws, setDraws] = useState<1 | 2 | 3>(2);
  const frame = Array.from({ length: sprite.length * columns }, (_, i) => {
    const x = i % columns,
      y = Math.floor(i / columns);
    const a = lit(x, y, 1),
      b = lit(x, y, offset);
    return {
      on: draws === 2 ? a !== b : a,
      erased: draws === 2 ? a && b : draws === 3 ? b && !a : false,
    };
  });
  const cleared = frame.filter((p) => p.erased).length;
  return (
    <section
      className="experiment sprite-lab"
      id="experiment"
      aria-labelledby="sprite-title"
    >
      <div className="sprite-layout">
        <div className="sprite-copy">
          <h2 id="sprite-title">Drawing with XOR</h2>
          <p>
            Each lit pixel in the sprite flips the pixel underneath it. Draw the
            same sprite twice in one spot and the original image returns.
          </p>
          <p>
            My interpreter sets the collision flag, VF, if even one lit pixel
            switches off during a draw.
          </p>
          <a href="/chip8/index.html">Play Brix ↗</a>
        </div>
        <div className="pixel-bench">
          <div className="pixel-top">
            <b>DRW V0, V1, 7</b>
            <span>20 × 7 crop</span>
          </div>
          <div className="pixel-screen" aria-hidden="true">
            {frame.map((pixel, i) => (
              <i key={i} data-lit={pixel.on} data-erased={pixel.erased} />
            ))}
          </div>
          <div className="pixel-legend" role="status">
            <b data-flag={cleared > 0}>VF = {cleared ? 1 : 0}</b>
            <span>
              {cleared
                ? cleared +
                  (cleared === 1
                    ? " pixel switched off"
                    : " pixels switched off")
                : "No pixels switched off"}
            </span>
          </div>
          <label>
            Second sprite <strong>x = {offset}</strong>
            <input
              type="range"
              min={1}
              max={12}
              step={1}
              value={offset}
              onChange={(e) => {
                move(+e.currentTarget.value);
                setDraws(2);
              }}
            />
          </label>
          <div className="pixel-steps" role="group" aria-label="Draw sequence">
            {(["First sprite", "Overlay", "Draw again"] as const).map(
              (s, i) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={i + 1 === draws}
                  onClick={() => setDraws((i + 1) as 1 | 2 | 3)}
                >
                  {s}
                </button>
              ),
            )}
          </div>
          <p>
            {draws === 1
              ? "The first seven bytes draw the sprite. Select Overlay to draw the second copy."
              : draws === 3
                ? cleared
                  ? "The first sprite is back. Crosses mark pixels erased by the last draw."
                  : "The last draw turned every pixel in the first sprite back on."
                : offset === 1
                  ? "Perfect overlap. Every lit pixel turned off. Crosses show where they were."
                  : cleared
                    ? "Crosses mark the pixels that turned off. Move the slider to separate the shapes."
                    : "The shapes don’t overlap. Slide left to make them collide."}
          </p>
        </div>
      </div>
    </section>
  );
}

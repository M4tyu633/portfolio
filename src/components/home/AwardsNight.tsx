"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useMotion } from "../chrome/Motion";
import { ScenePause } from "../scenes/SceneControls";

type Burst = { x: number; y: number; size: number; color: number; age: number };
const shells = [
  ["#ffecbc", "#ffbc68", "#f88950", "#9b4e47"],
  ["#ffe6ed", "#ffaca1", "#f97a91", "#99466b"],
  ["#fff5bc", "#e7cefe", "#a496f5", "#5751a4"],
  ["#e7ffff", "#82e5d7", "#48bcbe", "#356188"],
];
const spots = [
  [180, 39, 34, 0],
  [319, 32, 24, 1],
  [232, 47, 23, 3],
  [123, 52, 26, 2],
  [353, 28, 23, 0],
  [216, 32, 28, 1],
];
const burst = (index: number, age: number) => {
  const [x, y, size, color] = spots[index % spots.length];
  return { x, y, size, color, age };
};
function paint(c: CanvasRenderingContext2D, b: Burst) {
  const { age: t, x, y, size, color } = b;
  const shades = shells[color];
  const dot = (dx: number, dy: number, s: number) => {
    c.fillStyle = shades[s];
    c.fillRect(Math.round(dx), Math.round(dy), 1, 1);
  };
  if (t < 0) {
    const py = y + (-t * 69 + t * t * 52);
    for (let i = 0; i < 6; i++)
      dot(x - 3 * t + i * 0.14, py + i * 1.75, Math.floor(i * 0.66));
    return;
  }
  // Each shell has two rings. Drag slows the sparks as they fall.
  for (let i = 0; i < 46; i++) {
    const inner = i >= 30,
      angle = (inner ? i / 16 : i / 30) * 2 * Math.PI + x;
    const range =
      size * (inner ? 0.54 : 1) * (0.95 + 0.078 * Math.sin(i * 7.3));
    const life = 1.25 + 0.42 * Math.cos(i * 7.9);
    if (t > life) continue;
    for (let n = 0; n < 9; n++) {
      const a = t - n * 0.024;
      if (a < 0) break;
      if (n > 4 && (i + n) % 4 === 1) continue;
      const r = range * (1 - Math.exp(-2.5 * a));
      const f = Math.floor(3 * (t / life) ** 1.7 + n * 0.36);
      if (f > 3) continue;
      dot(
        x + Math.cos(angle) * r,
        y + Math.sin(angle) * r * 0.94 + 11 * a * a,
        f,
      );
    }
  }
  if (t < 0.34)
    for (let i = 0; i < 6; i++)
      dot(x + Math.sin(4 * i) * t * 24, y + Math.cos(4 * i) * t * 24, 0);
}
export default function AwardsNight() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { paused } = useMotion();
  const bursts = useRef([burst(0, 0.6), burst(1, 0.38), burst(2, 0.94)]);
  const index = useRef(3);
  const timer = useRef(0.22);
  const render = () => {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    c.clearRect(0, 0, 420, 154);
    for (const b of bursts.current) paint(c, b);
  };
  useEffect(() => {
    render();
    if (paused || !canvas.current) return;
    let id = 0,
      last = 0;
    const tick = (now: number) => {
      id = requestAnimationFrame(tick);
      if (last && now - last < 32) return;
      const dt = last ? Math.min(0.06, (now - last) * 0.001) : 0;
      last = now;
      timer.current -= dt;
      if (timer.current <= 0) {
        bursts.current.push(burst(index.current++, -0.54));
        timer.current = index.current % 3 === 1 ? 0.62 : 1.32;
      }
      bursts.current = bursts.current.filter((b) => {
        b.age += dt;
        return b.age < 1.7;
      });
      render();
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(id);
      last = 0;
      if (entry.isIntersecting) id = requestAnimationFrame(tick);
    });
    observer.observe(canvas.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, [paused]);
  return (
    <div className="awards-night">
      <button
        type="button"
        aria-label="Launch a firework over the bay"
        title="Launch a firework"
        onClick={(e) => {
          const b = burst(index.current++, paused ? 0.53 : 0);
          if (e.detail > 0) {
            const box = e.currentTarget.getBoundingClientRect();
            b.x = Math.max(
              52,
              Math.min(391, ((e.clientX - box.left) * 420) / box.width),
            );
            b.y = Math.max(
              23,
              Math.min(59, ((e.clientY - box.top) * 154) / box.height),
            );
          }
          bursts.current = bursts.current.slice(paused ? -2 : -5);
          bursts.current.push(b);
          render();
        }}
      >
        <Image
          src="/manila/pier.png"
          width={420}
          height={154}
          unoptimized
          preload
          alt=""
        />
        <canvas ref={canvas} width={420} height={154} aria-hidden="true" />
      </button>
      <ScenePause />
    </div>
  );
}

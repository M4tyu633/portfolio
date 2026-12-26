"use client";
import Image from "next/image";
import { useState } from "react";

type Vector = [number, number, number];
const names = ["Sagittal", "Coronal", "Axial"];
const previews = ["SAG_FLUID_NOFS", "COR_FLUID_FS", "AX_FLUID_FS"];
const axes: Vector[] = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];
const ticks = [-1, -0.5, 0, 0.5, 1];
const plus = (a: Vector, b: Vector, t = 1): Vector => [
  a[0] + b[0] * t,
  a[1] + b[1] * t,
  a[2] + b[2] * t,
];
const point = ([x, y, z]: Vector) => [
  162 + (x - y) * 69,
  148 + (x + y) * 32 - z * 75,
];
function plane(a: Vector, b: Vector) {
  const coords = (s: number, t: number) =>
    point(plus(plus([0, 0, 0], a, s), b, t)).join(",");
  return [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ]
    .map(([s, t]) => coords(s, t))
    .join(" ");
}
const edges = axes
  .flatMap((axis, i) =>
    [-1, 1].flatMap((a) =>
      [-1, 1].map((b) => {
        const center = plus(
          plus([0, 0, 0], axes[(i + 1) % 3], a),
          axes[(i + 2) % 3],
          b,
        );
        return (
          "M" + point(plus(center, axis, -1)) + "L" + point(plus(center, axis))
        );
      }),
    ),
  )
  .join(" ");
function orientation(pair: number, tilt: number) {
  const r = (tilt * Math.PI) / 180;
  const s = Math.sin(r),
    c = Math.cos(r);
  const row = axes[(pair + 2) % 3];
  const column = plus(plus([0, 0, 0], axes[pair], s), axes[(pair + 1) % 3], -c);
  const [a, b, d] = row,
    [u, v, w] = column;
  // Same absolute cross product and first-largest tie rule as the reader.
  const normal: Vector = [b * w - d * v, d * u - a * w, a * v - b * u];
  const magnitudes = normal.map((n) => Math.abs(n));
  const slot = magnitudes.indexOf(Math.max(...magnitudes));
  return { row, column, normal, magnitudes, slot };
}

export default function PlaneFinder() {
  const [pair, choose] = useState(0);
  const [angle, tilt] = useState(18);
  const { row, column, normal, magnitudes, slot } = orientation(pair, angle);
  const arrow = point(plus([0, 0, 0], normal, 1.65));
  return (
    <section
      id="experiment"
      className="experiment plane-finder"
      aria-labelledby="plane-title"
    >
      <div className="orientation-intro">
        <h2 id="plane-title">Which way was the scan taken?</h2>
        <p>
          Hospitals label scans differently. I read two directions from each
          DICOM header, calculate the axis perpendicular to the image and use
          its largest component to identify the plane.
        </p>
      </div>
      <div className="orientation-deck">
        <div className="orientation-view">
          <div
            className="plane-choice"
            role="group"
            aria-label="Starting plane"
          >
            {names.map((name, i) => (
              <button
                key={name}
                aria-pressed={pair === i}
                onClick={() => {
                  choose(i);
                  tilt(0);
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <svg className="volume" viewBox="0 0 324 302" aria-hidden="true">
            <path
              d={edges}
              fill="none"
              stroke="#b4bfd14d"
              strokeWidth="1.2"
              strokeDasharray="3 3"
            />
            <polygon
              points={plane(row, column)}
              fill="#ffb56038"
              stroke="#ffca79"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            {ticks.map((t) => (
              <g key={t} stroke="#ffd39c69">
                <path
                  d={
                    "M" +
                    point(plus(plus([0, 0, 0], row, t), column, -1)) +
                    "L" +
                    point(plus(plus([0, 0, 0], row, t), column, 1))
                  }
                />
                <path
                  d={
                    "M" +
                    point(plus(plus([0, 0, 0], column, t), row, -1)) +
                    "L" +
                    point(plus(plus([0, 0, 0], column, t), row, 1))
                  }
                />
              </g>
            ))}
            <line
              x1="162"
              y1="148"
              x2={arrow[0]}
              y2={arrow[1]}
              stroke="#fff2db"
              strokeWidth="2.5"
            />
            <circle
              cx={arrow[0]}
              cy={arrow[1]}
              r="6"
              fill="#ffe8be"
              stroke="#291606"
              strokeWidth="2"
            />
            <circle cx="162" cy="148" r="3.5" fill="white" />
            <g fill="#d4d6da" fontSize="13">
              <text x="280" y="246">
                X
              </text>
              <text x="37" y="246">
                Y
              </text>
              <text x="177" y="33">
                Z
              </text>
            </g>
          </svg>
          <label>
            Tilt toward {names[(pair + 1) % 3].toLowerCase()} <b>{angle}°</b>
            <input
              type="range"
              min={0}
              max={90}
              value={angle}
              onChange={(e) => tilt(+e.currentTarget.value)}
              aria-valuetext={angle + " degrees, " + names[slot] + " plane"}
            />
          </label>
        </div>
        <div className="orientation-result">
          <div className="orientation-film">
            <Image
              key={slot}
              src={"/work/reader/" + previews[slot] + ".jpg"}
              alt={
                "Example " + names[slot].toLowerCase() + " view from the reader"
              }
              unoptimized
              width={320}
              height={320}
            />
            <span aria-hidden="true">REF</span>
          </div>
          <div className="orientation-details">
            <small>Closest plane</small>
            <strong aria-live="polite">{names[slot]}</strong>
            {magnitudes.map((m, i) => (
              <div className="axis-bar" data-dominant={slot === i} key={i}>
                <span>{"XYZ"[i]}</span>
                <i>
                  <b style={{ width: m * 100 + "%" }} />
                </i>
                <span>{m.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="orientation-note">
        Tilt the sample plane past 45° to change its classification. The preview
        shows a reference scan for each plane. The angles here are simulated.
      </p>
    </section>
  );
}

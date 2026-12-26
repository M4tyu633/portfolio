"use client";
import { useId, useState } from "react";

// Derived from the two complete Cleveland rows used in CardioSense. At a
// fixed value of the other 12 inputs, the saved regression reduces exactly
// to the original row's logit plus the change in its standardized thalch term.
const records = [
  { id: 1, bpm: 150, logit: 0.1498648155039137 },
  { id: 5, bpm: 172, logit: -3.6535089352180434 },
];
const slope = -0.3218 / 25.20527139524876;
const min = 80,
  max = 205;
const x = (bpm: number) => 43 + ((bpm - min) / (max - min)) * 386;
const y = (value: number) => 206 - value * 181;
function score(i: number, bpm: number) {
  const r = records[i];
  return 1 / (1 + Math.exp(-(r.logit + slope * (bpm - r.bpm))));
}
const curves = records.map((_, i) =>
  Array.from(
    { length: max - min + 1 },
    (_, j) =>
      (j ? "L" : "M") +
      x(min + j).toFixed(2) +
      " " +
      y(score(i, min + j)).toFixed(2),
  ).join(" "),
);
// Keep the difference consistent with the two one-decimal readings.
const tenths = (x: number) => Math.round(1000 * x);
const pct = (x: number) => (tenths(x) / 10).toFixed(1) + "%";

export default function ScoreCurve() {
  const [row, setRow] = useState(0);
  const [bpm, change] = useState(records[0].bpm);
  const record = records[row],
    model = score(row, bpm),
    original = score(row, record.bpm);
  const changeInPoints = (tenths(model) - tenths(original)) / 10;
  const uid = useId();
  function scrub(event: React.PointerEvent<SVGSVGElement>) {
    const plot = event.currentTarget;
    const bounds = plot.getBoundingClientRect();
    const location = ((event.clientX - bounds.left) * 474) / bounds.width - 12;
    change(
      Math.min(
        max,
        Math.max(min, Math.round(min + ((location - 43) / 386) * (max - min))),
      ),
    );
  }
  return (
    <section
      className="experiment score-curve"
      id="experiment"
      aria-labelledby="curve-title"
    >
      <div className="score-layout">
        <div className="curve-copy">
          <h2 id="curve-title">Maximum heart rate</h2>
          <p>
            Drag the point or move the slider to change the recorded maximum
            heart rate. The other 12 inputs stay fixed.
          </p>

          <small>
            Both records come from the UCI heart disease dataset. Changes are
            shown in percentage points.
          </small>
        </div>
        <div className="curve-instrument">
          <div
            className="curve-tabs"
            role="group"
            aria-label="Choose a UCI sample"
          >
            {records.map((r, i) => (
              <button
                key={r.id}
                aria-pressed={i === row}
                onClick={() => {
                  setRow(i);
                  change(r.bpm);
                }}
              >
                Record {r.id}
              </button>
            ))}
          </div>
          <div className="curve-readout">
            <div>
              <span>Model prediction</span>
              <strong>{pct(model)}</strong>
            </div>
            <div>
              <span>
                {record.bpm === bpm ? "Original record" : "Change in points"}
              </span>
              <b>
                {record.bpm === bpm
                  ? record.bpm + " bpm"
                  : (changeInPoints > 0 ? "+" : "") + changeInPoints.toFixed(1)}
              </b>
            </div>
          </div>
          <svg
            onPointerDown={(event) => {
              if (event.button !== 0 || !event.isPrimary) return;
              event.currentTarget.setPointerCapture(event.pointerId);
              scrub(event);
            }}
            onPointerMove={(event) => {
              if (event.currentTarget.hasPointerCapture(event.pointerId))
                scrub(event);
            }}
            className="curve-plot"
            viewBox="-12 0 474 244"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={uid} x2="0" y2="1">
                <stop stopColor="currentColor" stopOpacity=".26" />
                <stop offset="1" stopColor="currentColor" stopOpacity=".01" />
              </linearGradient>
            </defs>
            {[0, 0.25, 0.5, 0.75, 1].map((v) => (
              <g key={v}>
                <path d={"M43 " + y(v) + "h386"} stroke="#ffe5ef30" />
                <text x="39" y={y(v) + 5} textAnchor="end">
                  {100 * v}%
                </text>
              </g>
            ))}
            {[80, 110, 140, 170, 200].map((v) => (
              <g key={v}>
                <path d={"M" + x(v) + " 25V206"} stroke="#ffe5ef1c" />
                <text x={x(v)} y="232" textAnchor="middle">
                  {v}
                </text>
              </g>
            ))}
            <path
              d={curves[row] + " L429 206H43Z"}
              fill={"url(#" + uid + ")"}
            />
            <path
              d={curves[1 - row]}
              fill="none"
              stroke="#f3c2bc99"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d={curves[row]}
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              d={"M" + x(bpm) + " 21V206"}
              stroke="#ffebd3"
              strokeDasharray="3 4"
              strokeWidth="2"
            />
            {record.bpm !== bpm && (
              <circle
                cx={x(record.bpm)}
                cy={y(original)}
                r="5"
                fill="#341423"
                stroke="#ffeff2"
                strokeWidth="1.5"
              />
            )}
            <circle
              cx={x(bpm)}
              cy={y(model)}
              r="11"
              fill="currentColor"
              opacity=".22"
            />
            <circle
              cx={x(bpm)}
              cy={y(model)}
              r="6"
              fill="#fff"
              stroke="currentColor"
              strokeWidth="2.5"
            />
          </svg>
          <label>
            Maximum heart rate <b>{bpm} bpm</b>
            <input
              type="range"
              min={min}
              max={max}
              value={bpm}
              onChange={(e) => change(Number(e.currentTarget.value))}
              aria-valuetext={
                bpm +
                " beats per minute, model probability " +
                pct(model) +
                ", change " +
                changeInPoints +
                " percentage points"
              }
            />
          </label>
          <div className="curve-key">
            <span>Dashed line · Record {records[1 - row].id}</span>
            <button
              onClick={() => change(record.bpm)}
              disabled={bpm === record.bpm}
            >
              Restore original
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

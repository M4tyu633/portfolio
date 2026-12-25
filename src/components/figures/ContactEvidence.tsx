"use client";

import { useState } from "react";

const runs = [
  { method: "Overlap callbacks", hits: 20 },
  { method: "Host distance", hits: 36 },
] as const;
const total = 36;

export default function ContactEvidence() {
  const [index, select] = useState(0);
  const { hits } = runs[index];
  return (
    <figure className="hit-board">
      <figcaption>Contacts detected</figcaption>
      <fieldset>
        <legend className="sr-only">Compare collision detection methods</legend>
        {runs.map((run, i) => (
          <label key={run.method}>
            <input
              type="radio"
              name="contact-method"
              checked={index === i}
              onChange={() => select(i)}
            />
            <span>{run.method}</span>
          </label>
        ))}
      </fieldset>
      <div className="hit-count" aria-live="polite" aria-atomic="true">
        <b>
          {hits}
          <small> / {total}</small>
        </b>
        <span>{total - hits} missed</span>
      </div>
      <div className="hit-marks" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <i
            key={i}
            data-hit={i < hits}
            style={{ transitionDelay: Math.max(0, i - 20) * 18 + "ms" }}
          />
        ))}
      </div>
      <p>Each mark represents one staged contact, grouped by result.</p>
    </figure>
  );
}

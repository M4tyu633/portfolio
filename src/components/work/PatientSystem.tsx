"use client";

import Image from "next/image";
import { useState } from "react";
import { patientStages } from "@/content/worlds";

const questions = [
  "What if sign-in credentials are missing?",
  "What if the model misses an emergency?",
  "What if someone reuses a session?",
  "What if the blockchain is offline?",
  "What if the text message fails?",
  "What if someone fakes a payment notice?",
];

const screens = [
  ["screen-home", "Patient home"],
  ["intake", "Symptom entry"],
  ["consent", "Consent to verify identity"],
  ["appointment", "Selecting a time slot"],
  ["confirmation", "Appointment reference"],
  ["payment", "Payment confirmation"],
];

export default function PatientSystem() {
  const [stage, setStage] = useState(0);
  const [pulled, setPulled] = useState(false);
  const active = patientStages[stage];
  const [screen, label] = screens[stage];

  return (
    <section
      className="visit"
      aria-label="Walkthrough of a sample visit"
      id="s01"
    >
      <div className="visit-top">
        <figure className="visit-device">
          <div className={"visit-screen" + (stage ? " original-screen" : "")}>
            <Image
              key={screen}
              src={"/work/egovmed/" + screen + ".webp"}
              alt={"eGovMed · " + label}
              fill
              sizes="(min-width: 768px) 280px, 220px"
              className="object-contain"
              unoptimized
            />
          </div>
          <figcaption className="u-meta" aria-live="polite">
            {label}
          </figcaption>
        </figure>

        <div className="visit-body">
          <p className="u-meta visit-kicker">
            Sample visit · six steps · eight services
          </p>
          <h2>From sign-in to payment</h2>

          {/* The route. Selecting a stop is the primary control; the current
              failure state is drawn on the route rather than described. */}
          <ol
            className="visit-route"
            data-pulled={pulled ? stage : undefined}
            aria-label="Stages of a visit"
          >
            {patientStages.map((s, i) => (
              <li
                key={s.name}
                data-on={i === stage || undefined}
                data-down={pulled && i === stage ? "" : undefined}
              >
                <button
                  type="button"
                  onClick={() => {
                    setStage(i);
                    setPulled(false);
                  }}
                  aria-pressed={i === stage}
                >
                  <span className="visit-node" aria-hidden />
                  <span className="u-meta visit-i">{i + 1}</span>
                  <span className="visit-name">{s.name}</span>
                </button>
              </li>
            ))}
          </ol>

          <div className="visit-detail" key={stage} aria-live="polite">
            <p className="u-meta visit-service">{active.service}</p>
            <p className="visit-sees">{active.sees}</p>

            <div className="visit-decision">
              <span className="u-meta">How it works</span>
              <p>{active.decision}</p>
              <code>{active.path}</code>
            </div>

            <div className="visit-break">
              <button
                type="button"
                className="visit-pull"
                onClick={() => setPulled((v) => !v)}
                aria-expanded={pulled}
              >
                {pulled ? "Return to the normal visit" : questions[stage]}
              </button>

              {pulled ? (
                <p className="visit-outcome" role="status">
                  <span className="u-meta">In this simulation</span>
                  {active.outcome}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

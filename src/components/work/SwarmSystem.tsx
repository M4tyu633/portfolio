"use client";
import { useState } from "react";
import { specialistContracts } from "@/content/worlds";
import { glycoDemo } from "@/content/glycoDemo";

export function BranchLinks({
  onInspect,
}: {
  onInspect?: (index: number) => void;
}) {
  return (
    <nav
      className="trace-links"
      aria-label="Open a specialist in the sample case"
    >
      {specialistContracts.map((agent, index) => (
        <a
          key={agent.id}
          href={glycoDemo + "?specialist=" + agent.id}
          aria-label={"Open " + agent.name + " results in the demo"}
          style={{ "--color": agent.colour } as React.CSSProperties}
          onPointerEnter={() => onInspect?.(index)}
          onPointerLeave={() => onInspect?.(-1)}
          onFocus={() => onInspect?.(index)}
          onBlur={() => onInspect?.(-1)}
        >
          {agent.name}
          <span aria-hidden="true">→</span>
        </a>
      ))}
    </nav>
  );
}

export default function SwarmSystem() {
  const [focus, setFocus] = useState(0);
  // A bit set here represents an unavailable call for this agent only.
  const [faults, setFaults] = useState(() => specialistContracts.map(() => 0));
  const route = (bits: number) =>
    bits & 1 ? (bits & 2 ? "Missing" : "Backup") : "Primary";
  const active = route(faults[focus]);
  const count = faults.filter((x) => route(x) !== "Missing").length;
  const agent = specialistContracts[focus];
  return (
    <section
      className="experiment routing"
      id="s01"
      tabIndex={-1}
      aria-labelledby="routing-title"
    >
      <div className="routing-inner">
        <div className="routing-lead">
          <h2 id="routing-title">When a model goes offline</h2>
          <p>
            Turn off an agent’s primary model to see its backup take over. If
            both go offline, only that agent loses its result.
          </p>
        </div>
        <div className="signal-deck">
          <div
            className="branch-list"
            role="group"
            aria-label="Select a specialist"
          >
            {specialistContracts.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={focus === i}
                onClick={() => setFocus(i)}
                style={{ "--agent": s.colour } as React.CSSProperties}
              >
                <span>{s.name}</span>
                <small>{route(faults[i])}</small>
              </button>
            ))}
          </div>
          <div
            className="signal-route"
            style={{ "--agent": agent.colour } as React.CSSProperties}
          >
            <div className="signal-reading">
              <strong>{agent.name}</strong>
              <span>{agent.inputs.join(" · ")}</span>
            </div>
            <div className="signal-circuit">
              <svg
                aria-hidden="true"
                viewBox="0 0 500 180"
                preserveAspectRatio="none"
              >
                {[
                  "M24 90H56C93 90 78 40 115 40H385C422 40 407 90 444 90H476",
                  "M24 90H56C93 90 78 140 115 140H385C422 140 407 90 444 90H476",
                ].map((d, i) => (
                  <g key={d}>
                    <path d={d} />
                    {active === (i ? "Backup" : "Primary") && (
                      <path className="signal-lit" d={d} />
                    )}
                  </g>
                ))}
                <circle cx={24} cy={90} r={8} fill="var(--agent)" />
                <circle
                  cx={476}
                  cy={90}
                  r={8}
                  fill={active === "Missing" ? "#697581" : "var(--agent)"}
                />
              </svg>
              {["Gemma 4", "GLM 5.2"].map((name, i) => {
                const on = !(faults[focus] & (1 << i));
                return (
                  <button
                    type="button"
                    key={name}
                    role="switch"
                    aria-checked={on}
                    aria-label={name + " available for " + agent.name}
                    onClick={() =>
                      setFaults((old) =>
                        old.map((bits, j) =>
                          focus === j ? bits ^ (1 << i) : bits,
                        ),
                      )
                    }
                    data-routed={active === (i ? "Backup" : "Primary")}
                  >
                    <span>
                      <small>{i ? "Backup" : "Primary"}</small>
                      {name}
                    </span>
                    <span className="switch-state">
                      {on ? "On" : "Off"}
                      <i />
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="signal-response" role="status">
              {active === "Missing"
                ? "No result. Both models are offline."
                : active === "Backup"
                  ? "Gemma didn’t respond. GLM returned the result."
                  : "Gemma returned the result."}
            </div>
          </div>
          <div className="signal-summary">
            <p aria-live="polite">
              {count === 0
                ? "No specialist returned a result."
                : count +
                  " of " +
                  specialistContracts.length +
                  " results available"}
            </p>
            <button
              disabled={faults.every((b) => !b)}
              onClick={() => setFaults(specialistContracts.map(() => 0))}
            >
              Restore all models
            </button>
          </div>
        </div>
        <details className="signal-fields">
          <summary>Inputs for the {agent.name.toLowerCase()} agent</summary>
          <p>{agent.responsibility}</p>
          <dl>
            {agent.inputs.map((input, i) => (
              <div key={input}>
                <dt>{input}</dt>
                <dd>
                  <code>{agent.fields[i]}</code>
                </dd>
              </div>
            ))}
          </dl>
          <p>
            Each result includes the score, flag, explanation and cutoffs. If
            both requests fail, the score and flag stay empty and the
            explanation records why.
          </p>
        </details>
        <p className="routing-caption">
          The switches simulate model outages in your browser.
        </p>
      </div>
    </section>
  );
}

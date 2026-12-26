"use client";
import { createContext, useContext, useState, type ReactNode } from "react";
import { specialistContracts } from "@/content/worlds";
const SelectBranch = createContext<(index: number) => void>(() => {});

export function BranchLinks() {
  const select = useContext(SelectBranch);
  return (
    <nav className="trace-links" aria-label="Trace a specialist’s inputs">
      {specialistContracts.map((agent, index) => (
        <a
          key={agent.id}
          href="#s01"
          style={{ "--color": agent.colour } as React.CSSProperties}
          onClick={() => select(index)}
        >
          {agent.name}
          <span aria-hidden="true">→</span>
        </a>
      ))}
    </nav>
  );
}

export default function SwarmSystem({ children }: { children: ReactNode }) {
  const [focus, setFocus] = useState(0);
  // A bit set here represents an unavailable call for this agent only.
  const [faults, setFaults] = useState(() => specialistContracts.map(() => 0));
  const route = (bits: number) =>
    bits & 1 ? (bits & 2 ? "Missing" : "Backup") : "Primary";
  const active = route(faults[focus]);
  const count = faults.filter((x) => route(x) !== "Missing").length;
  const agent = specialistContracts[focus];
  return (
    <SelectBranch.Provider value={setFocus}>
      {children}
      <section
        className="experiment routing"
        id="s01"
        tabIndex={-1}
        aria-labelledby="routing-title"
      >
        <div className="routing-inner">
          <div className="routing-lead">
            <h2 id="routing-title">What if one model times out?</h2>
            <p>
              I kept the four requests independent. Choose a specialist and turn
              off its primary model. Then take the backup offline too.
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
                  ? "No result. The score stays empty so a failed request can’t look like a zero."
                  : active === "Backup"
                    ? "Gemma didn’t respond. GLM supplies this result."
                    : "Gemma returns the result. The request stops here."}
              </div>
            </div>
            <div className="signal-summary">
              <svg viewBox="0 0 144 144" aria-hidden="true">
                {specialistContracts.map((c, i) => (
                  <circle
                    key={c.id}
                    cx="72"
                    cy="72"
                    r="60"
                    pathLength="100"
                    strokeDasharray="23.6 76.4"
                    strokeWidth="9"
                    fill="none"
                    stroke={
                      route(faults[i]) === "Missing" ? "#344752" : c.colour
                    }
                    transform={"rotate(" + (-87.5 + i * 90) + " 72 72)"}
                  />
                ))}
              </svg>
              <strong>
                {count}
                <span> / 4</span>
              </strong>
              <p>
                {count === 4
                  ? "All results available"
                  : count === 0
                    ? "No results to combine"
                    : count + " of 4 results available"}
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
            <summary>
              What the {agent.name.toLowerCase()} agent receives
            </summary>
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
            This simulation follows the hackathon workflow. No models run here.
          </p>
        </div>
      </section>
    </SelectBranch.Provider>
  );
}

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
  const [offline, setOffline] = useState(false);
  const agent = specialistContracts[focus];
  function choose(index: number) {
    setFocus(index);
    setOffline(false);
  }
  return (
    <SelectBranch.Provider value={choose}>
      {children}
      <section
        tabIndex={-1}
        className="swarm-system"
        id="s01"
        aria-label="GlycoSwarm contract explorer"
      >
        <div className="swarm-input">
          <p className="world-kicker">Specialist inputs</p>
          <h2>{agent.name}</h2>
          <p>Measurements this specialist reads from the NHANES sample.</p>
          <ul>
            {agent.inputs.map((input, i) => (
              <li key={input}>
                <span>{input}</span>
                <code>{agent.fields[i]}</code>
              </li>
            ))}
          </ul>
        </div>
        <div className="swarm-agents" aria-label="Select a specialist">
          {specialistContracts.map((s, i) => (
            <button
              key={s.id}
              onClick={() => choose(i)}
              aria-pressed={focus === i}
              style={{ "--agent-colour": s.colour } as React.CSSProperties}
            >
              <span aria-hidden>0{i + 1}</span>
              <strong>{s.name}</strong>
              <span>{focus === i ? "Selected" : "Show inputs"}</span>
            </button>
          ))}
        </div>
        <div className="swarm-contract" aria-live="polite">
          <p className="world-kicker">{agent.name} → synthesis</p>
          <h3>{offline ? "No result available" : "What the agent returns"}</h3>
          <p>{agent.responsibility}</p>
          <div className="contract-fields">
            {(offline
              ? [
                  "status: unavailable",
                  "No substitute risk score",
                  "Missing evidence stays missing",
                ]
              : [
                  "risk_score · computed float",
                  "flag · derived from score",
                  "reasoning · values and cutoffs",
                  "thresholds_used · explicit dict",
                ]
            ).map((x) => (
              <p key={x}>{x}</p>
            ))}
          </div>
          <button
            className="world-button"
            onClick={() => setOffline(!offline)}
            aria-pressed={offline}
          >
            {offline
              ? "Restore both providers"
              : "What if neither provider responds?"}
          </button>
        </div>
        <div className="swarm-synthesis">
          <span aria-hidden>↓</span>
          <div>
            <h3>Combining the results</h3>
            <p>
              {offline
                ? "The other three specialists still report their results. The missing result stays empty."
                : "Each agent writes a short Python calculation. The final step combines the results and keeps the calculation behind each one."}
            </p>
          </div>
          <strong>
            {offline ? "3 / 4" : "4 / 4"}
            <br /> specialists
          </strong>
        </div>
        <p className="world-note">
          This walkthrough shows the original hackathon workflow. The
          interactive demo uses fixed calculations.
        </p>
      </section>
    </SelectBranch.Provider>
  );
}

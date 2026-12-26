"use client";
import { useState } from "react";

const sample = [true, true, false, true, false, true, true, true, false, true];

export default function ForecastCourt() {
  const [chance, setChance] = useState(70);
  const [games, setGames] = useState(sample);
  const wins = games.filter(Boolean).length;
  const gap = chance - wins * 10;
  // Standard mean squared error for a single probability across ten fictional games.
  const score =
    (wins * (100 - chance) ** 2 + (10 - wins) * chance ** 2) / 100000;
  return (
    <section
      id="experiment"
      className="experiment fc-example"
      aria-labelledby="fc-heading"
    >
      <div className="shell fc-practice">
        <div className="fc-intro">
          <p className="fc-meta">Try it · 10 fictional games</p>
          <h2 id="fc-heading">How good is a 70% call?</h2>
          <p>
            Say you give the home team a 70% chance to win in ten games. You’d
            expect about seven wins. A single loss tells you very little.
          </p>
          <p>
            Set one probability for all ten games. Tap a basketball to change a
            result and see how your score moves.
          </p>
          <details>
            <summary>How the Brier score works</summary>
            <p>
              Count a win as 1 and a loss as 0. For each game, square the
              difference between your probability and the outcome. The average
              is your Brier score. Lower is better.
            </p>
            <p>
              A 70% call scores 0.09 on a win and 0.49 on a loss. This example
              uses fictional results and the standard scoring rule.
            </p>
          </details>
        </div>
        <div className="fc-board">
          <label htmlFor="chance" className="fc-pick">
            Home win probability <b>{chance}%</b>
          </label>
          <input
            type="range"
            id="chance"
            min="0"
            max="100"
            step="1"
            value={chance}
            aria-valuetext={chance + " percent"}
            onChange={(e) => setChance(Number(e.currentTarget.value))}
          />
          <div className="fc-ticks" aria-hidden="true">
            <span>0%</span>
            <span>50%</span>
            <span>100%</span>
          </div>
          <div className="fc-scoreline">
            <span>Game results</span>
            <b>
              {wins} {wins === 1 ? "win" : "wins"} · {10 - wins}{" "}
              {wins === 9 ? "loss" : "losses"}
            </b>
          </div>
          <div
            className="fc-games"
            role="group"
            aria-label="Home wins. Press a game to change the result."
          >
            {games.map((win, i) => (
              <button
                type="button"
                key={i}
                aria-pressed={win}
                aria-label={"Game " + (i + 1) + ", home win"}
                onClick={() =>
                  setGames((previous) =>
                    previous.map((g, j) => (i === j ? !g : g)),
                  )
                }
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="20" cy="20" r="18" />
                  <path
                    d="M2 20H38M20 2V38M8 6Q22 20 8 34M32 6Q18 20 32 34"
                    transform="rotate(-32 20 20)"
                  />
                </svg>
                <span>{win ? "W" : "L"}</span>
              </button>
            ))}
          </div>
          <div className="fc-results" role="status" aria-atomic="true">
            <div>
              <span>Brier score</span>
              <strong>{score.toFixed(4)}</strong>
            </div>
            <p>
              {gap === 0
                ? "Your call matches the win rate in these ten games."
                : "Your call is " +
                  Math.abs(gap) +
                  " percentage point" +
                  (Math.abs(gap) === 1 ? "" : "s") +
                  (gap > 0 ? " above" : " below") +
                  " the " +
                  wins * 10 +
                  "% win rate."}
            </p>
          </div>
          <div className="fc-reset">
            <span>Lower scores are better</span>
            <button
              type="button"
              onClick={() => {
                setChance(70);
                setGames(sample);
              }}
            >
              Restore example
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

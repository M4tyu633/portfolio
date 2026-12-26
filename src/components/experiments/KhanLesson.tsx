"use client";
import { useRef, useState } from "react";

// A short, self-contained illustration of the hint and independent-check rules.
// Generate a fresh pair at each step so a revealed answer cannot count twice.
function exercise(i: number) {
  const a = 2 + ((i * 5 + 1) % 11);
  const b = a + 1 + Math.floor(i / 11);
  return {
    a,
    b,
    flip: i % 3 !== 0,
    subtractA: i % 4 >= 2,
    subtractB: i % 2 === 1,
  };
}

export default function KhanLesson() {
  const heading = useRef<HTMLParagraphElement>(null);
  const [check, setCheck] = useState(false);
  const [step, setStep] = useState(0);
  const [hint, setHint] = useState(false);
  const [answer, setAnswer] = useState<"guided" | "earned" | "miss" | null>(
    null,
  );
  const [earned, setEarned] = useState(0);
  const { a, b, flip, subtractA, subtractB } = exercise(step);
  const done = earned === 2;
  const factorA = "x " + (subtractA ? "− " : "+ ") + a;
  const factorB = "x " + (subtractB ? "− " : "+ ") + b;
  const root = (value: number, positive: boolean) =>
    (positive ? "" : "−") + value;
  const answerPair = (first: boolean, second: boolean) =>
    check ? root(a, first) : root(a, first) + ", " + root(b, second);
  const correct = answerPair(subtractA, subtractB);
  const reversed = answerPair(!subtractA, !subtractB);
  const choices = flip ? [correct, reversed] : [reversed, correct];
  const hintStep = subtractA
    ? "Add " + a + " to both sides"
    : "Subtract " + a + " from both sides";
  function choose(pair: string) {
    if (answer) return;
    if (pair !== correct) {
      setAnswer("miss");
      return;
    }
    if (hint || check) {
      setAnswer("guided");
      return;
    }
    setAnswer("earned");
    setEarned(earned + 1);
  }
  function next() {
    if (done) setEarned(0);
    setHint(false);
    setAnswer(null);
    if (answer === "miss" && !check) setCheck(true);
    else {
      setCheck(false);
      setStep(step + 1);
    }
    requestAnimationFrame(() =>
      heading.current?.focus({ preventScroll: true }),
    );
  }
  return (
    <section
      className="experiment lesson"
      id="experiment"
      aria-labelledby="lesson-title"
    >
      <div className="lesson-layout">
        <div className="lesson-intro">
          <h2 id="lesson-title">Finding the roots</h2>
          <p>
            Find both roots of two equations without hints. If you miss a sign,
            the next step is a single factor.
          </p>
          <p>Use a hint anytime. That question will count as practice.</p>
          <div className="lesson-progress">
            <span>Independent answers</span>
            <strong>{earned} of 2</strong>
            <i data-filled={earned >= 1} />
            <i data-filled={done} />
          </div>
        </div>
        <div className="exercise-book">
          <div className="page-coils" aria-hidden="true">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="exercise-top">
            <span>{check ? "One factor" : "Quadratics"}</span>
            <small>Problem {step + 1}</small>
          </div>
          <div
            className="equation"
            id="current-equation"
            key={step + String(check)}
          >
            {check ? (
              <>{factorA} = 0</>
            ) : (
              <>
                ({factorA})({factorB}) = 0
              </>
            )}
          </div>
          <p
            className="exercise-task"
            aria-describedby="current-equation"
            ref={heading}
            tabIndex={-1}
          >
            {check
              ? "What makes the first factor zero?"
              : "Which two values of x make this true?"}
          </p>
          <div className="exercise-answers">
            {choices.map((pair) => (
              <button
                key={pair}
                aria-disabled={!!answer}
                onClick={() => choose(pair)}
                data-result={
                  answer
                    ? pair === correct
                      ? "right"
                      : answer === "miss"
                        ? "wrong"
                        : undefined
                    : undefined
                }
              >
                {pair}
              </button>
            ))}
          </div>
          <div
            className="exercise-feedback"
            aria-live="polite"
            aria-atomic="true"
          >
            {check ? (
              <p>
                {answer
                  ? answer === "miss"
                    ? hintStep + " to get x = " + correct + "."
                    : "Yes. That value makes the first factor zero."
                  : hint
                    ? hintStep + "."
                    : "Look at just one factor. Which sign gives you zero?"}
              </p>
            ) : answer === "miss" ? (
              <p>Both signs are reversed. Start with the first factor.</p>
            ) : done ? (
              <p>You solved two equations without a hint.</p>
            ) : answer === "guided" ? (
              <p>
                Correct with a hint. Try a new problem without help to earn
                credit.
              </p>
            ) : answer === "earned" ? (
              <p>Correct. Solve one more without a hint.</p>
            ) : hint ? (
              <p>
                Set {factorA} = 0. {hintStep}. Then solve {factorB} = 0.
              </p>
            ) : (
              <p>Choose a pair of roots.</p>
            )}
          </div>
          <div className="exercise-actions">
            <button
              className="hint"
              onClick={() => {
                if (!answer) setHint(true);
              }}
              aria-disabled={!!answer || hint}
            >
              {hint ? "Hint used" : "Show hint"}
            </button>
            <button className="lesson-next" disabled={!answer} onClick={next}>
              {done
                ? "Practice again"
                : answer === "miss" && !check
                  ? "Check the sign"
                  : "Next problem"}{" "}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

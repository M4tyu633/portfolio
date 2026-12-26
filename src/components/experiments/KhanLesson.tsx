"use client";
import { useRef, useState } from "react";

// A short, self-contained illustration of the hint and independent-check rules.
// Generate a fresh pair at each step so a revealed answer cannot count twice.
function exercise(i: number) {
  const a = 2 + ((i * 5 + 1) % 11);
  const b = a + 1 + Math.floor(i / 11);
  return { a, b, flip: i % 3 !== 0 };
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
  const { a, b, flip } = exercise(step);
  const done = earned === 2;
  const negative = check ? "−" + a : "−" + a + ", −" + b;
  const positive = check ? String(a) : a + ", " + b;
  const choices = flip ? [negative, positive] : [positive, negative];
  function choose(pair: string) {
    if (answer) return;
    if (pair !== negative) {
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
          <h2 id="lesson-title">When does a right answer count?</h2>
          <p>
            I keep guided practice separate from independent work. Khanpanion
            asks for two fresh answers without hints before marking a skill as
            learned.
          </p>
          <p>Try a hint on one problem. Then solve the next one on your own.</p>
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
            <span>{check ? "One factor" : "Finding roots"}</span>
            <small>Problem {step + 1}</small>
          </div>
          <div
            className="equation"
            id="current-equation"
            key={step + String(check)}
          >
            {check ? (
              <>x + {a} = 0</>
            ) : (
              <>
                (x + {a})(x + {b}) = 0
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
                    ? pair === negative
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
                    ? "Subtract " +
                      a +
                      " from both sides to get x = −" +
                      a +
                      ". Now try a fresh pair."
                    : "Exactly. Each factor must be zero for one of the roots. Now try a fresh pair."
                  : hint
                    ? "Start by subtracting " + a + " from both sides."
                    : "Look at just one factor. Which sign gives you zero?"}
              </p>
            ) : answer === "miss" ? (
              <p>
                The factors are right, but the signs are reversed. Let’s check
                one factor first.
              </p>
            ) : done ? (
              <p>
                Two independent answers. Khanpanion can now mark this skill as
                learned.
              </p>
            ) : answer === "guided" ? (
              <p>
                Correct with a hint. This stays in practice. Your independent
                count is unchanged.
              </p>
            ) : answer === "earned" ? (
              <p>
                Correct without help. One more fresh problem will confirm it.
              </p>
            ) : hint ? (
              <p>
                Set each factor to zero. Subtract {a} from both sides of x + {a}{" "}
                = 0, then repeat with {b}.
              </p>
            ) : (
              <p className="handwritten">Choose a pair or ask for a hint.</p>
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

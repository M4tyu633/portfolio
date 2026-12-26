"use client";
import { useState } from "react";

export default function BookingDemo() {
  const [offline, setOffline] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  return (
    <section
      className="experiment booking"
      id="experiment"
      aria-labelledby="booking-title"
    >
      <div className="booking-layout">
        <div className="booking-intro">
          <h2 id="booking-title">What if the text never arrives?</h2>
          <p>
            I save the appointment before asking eMessage to send the
            confirmation. If the text fails, the app logs the delivery error and
            keeps the appointment.
          </p>
          <fieldset>
            <legend>Simulate SMS delivery</legend>
            <div className="sms-options">
              {["Working", "Offline"].map((label, i) => (
                <label key={label}>
                  <input
                    name="sms"
                    type="radio"
                    checked={offline === !!i}
                    onChange={() => setOffline(!!i)}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <button
            type="button"
            className="book-action"
            onClick={() => setSubmitted(!submitted)}
          >
            {submitted ? "Start another visit" : "Book a sample visit"}{" "}
            <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="service-desk">
          <div className="paper-ticket" data-booked={submitted}>
            <div className="paper-top">
              <strong>
                eGov<span>Med</span>
              </strong>{" "}
              Sample visit
            </div>
            <div className="booking-punch">
              <svg
                viewBox="0 0 52 52"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <rect x="5" y="9" width="42" height="37" rx="6" />
                <path d="M6 19H46M16 5V13M36 5V13" />
                {submitted ? (
                  <path className="booking-check" d="m17 32 6 6 13-13" />
                ) : (
                  <path d="M19 32H33" />
                )}
              </svg>
              <div>
                <span>Appointment</span>
                <b>{submitted ? "Booked" : "Ready to book"}</b>
              </div>
            </div>
            <div className="perforation" aria-hidden="true" />
            <div
              className="booking-notification"
              key={String(offline) + String(submitted)}
              data-error={submitted && offline}
            >
              <svg
                viewBox="0 0 32 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 5h20a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H13l-7 5v-5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Z" />
                {offline && submitted ? (
                  <path d="m12 10 8 8m0-8-8 8" />
                ) : (
                  <path d="M9 12h14M9 17h9" />
                )}
              </svg>
              <div>
                <span>Confirmation text</span>
                <b>
                  {submitted
                    ? offline
                      ? "Delivery failed"
                      : "Sent"
                    : "Waiting for booking"}
                </b>
              </div>
            </div>
          </div>
          <p className="book-result" role="status">
            {submitted
              ? offline
                ? "The appointment is still booked. The failed text goes into the log."
                : "The text arrived. Switch SMS offline to compare the same booking."
              : offline
                ? "SMS is offline. Try making the booking anyway."
                : "Book a sample visit, then switch off SMS. No text will be sent."}
          </p>
        </div>
      </div>
    </section>
  );
}

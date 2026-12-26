"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/content/site";

export default function CopyEmail() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copy() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus("Copied");
    } catch {
      setStatus("Select the address to copy it.");
    }
    timer.current = setTimeout(() => setStatus(""), 4000);
  }
  return (
    <span className="contact-copy">
      <button type="button" onClick={copy}>
        <svg
          viewBox="0 0 20 20"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="none"
          aria-hidden="true"
        >
          {status === "Copied" ? (
            <path d="m3 10 5 5 9-10" />
          ) : (
            <>
              <rect x="7" y="7" width="10" height="11" rx="2" />
              <path d="M4 14H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v1" />
            </>
          )}
        </svg>
        <span>
          Copy<span className="sr-only"> email address</span>
        </span>
      </button>
      <span role="status" className="contact-copy-status">
        {status}
      </span>
    </span>
  );
}

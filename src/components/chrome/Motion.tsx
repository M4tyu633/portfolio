"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

const context = createContext({ paused: true, toggle: () => {} });

// A visitor's choice follows client navigation. A new OS preference takes precedence.
export function MotionProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(true);
  useEffect(() => {
    const m = matchMedia("(prefers-reduced-motion: reduce)");
    const read = () => setPaused(m.matches);
    read();
    m.addEventListener("change", read);
    return () => m.removeEventListener("change", read);
  }, []);
  const toggle = useCallback(() => setPaused((value) => !value), []);
  const value = useMemo(() => ({ paused, toggle }), [paused, toggle]);
  return <context.Provider value={value}>{children}</context.Provider>;
}

export function useMotion() {
  return useContext(context);
}

export function MotionButton({ className }: { className: string }) {
  const { paused, toggle } = useMotion();
  const label = paused ? "Play animations" : "Pause animations";
  return (
    <button
      className={className}
      type="button"
      data-motion={paused ? "paused" : "playing"}
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 20 20"
        fill="currentColor"
      >
        <path d={paused ? "M5 3l12 7-12 7z" : "M5 4h3v12H5zm7 0h3v12h-3z"} />
      </svg>
    </button>
  );
}

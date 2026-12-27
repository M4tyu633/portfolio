"use client";

import { useSyncExternalStore } from "react";

const change = "portfolio:choice";

function subscribe(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(change, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(change, listener);
  };
}

// Keep each visit independent. Back restores the cards at the saved scroll
// position. A new trip to Work starts with all projects and a clean URL.
export function usePageChoice<T extends string>(
  key: "projectFilter" | "galleryView",
  options: readonly T[],
) {
  const current = useSyncExternalStore(
    subscribe,
    (): T | null => {
      const choice = window.history.state?.[key];
      return options.includes(choice) ? choice : null;
    },
    () => null,
  );
  function select(value: T) {
    window.history.replaceState({ ...window.history.state, [key]: value }, "");
    window.dispatchEvent(new Event(change));
  }
  return [current, select] as const;
}

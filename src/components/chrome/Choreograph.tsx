"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useMotion } from "./Motion";

const reveal =
  "[data-seq],.ml-profile,.career-row,.speaking,.project-line,.tp-world .upm-stage";
const loops = ".cover .art,.scene,.hardware,.desk-art,.ml-cover,.waterfront";

// A single observer per route also suspends looping artwork outside the viewport.
// No content waits for this effect to run.
export default function Choreograph() {
  const pathname = usePathname();
  const { paused } = useMotion();
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (el.matches(loops)) {
            el.classList.toggle("scene-idle", !entry.isIntersecting);
          } else if (entry.isIntersecting) {
            el.dataset.in = "";
            observer.unobserve(el);
          }
        }
      },
      { rootMargin: "0px" },
    );
    document
      .querySelectorAll(reveal + "," + loops)
      .forEach((el) => observer.observe(el));
    const visibility = () =>
      document.body.toggleAttribute("data-asleep", document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      document.body.removeAttribute("data-asleep");
    };
  }, [pathname]);

  // Native history must restore immediately, even when Back and Forward are
  // pressed in quick succession. Only an in-page link opts into smooth motion.
  useEffect(() => {
    if (paused) return;
    const root = document.documentElement;
    let frame = 0;
    function release() {
      delete root.dataset.scrollBehavior;
    }
    function follow(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      if (
        !(event.target instanceof Element) ||
        !event.target.closest('a[href^="#"]')
      )
        return;
      cancelAnimationFrame(frame);
      root.dataset.scrollBehavior = "smooth";
      frame = requestAnimationFrame(release);
    }
    document.addEventListener("click", follow);
    return () => {
      document.removeEventListener("click", follow);
      cancelAnimationFrame(frame);
      release();
    };
  }, [paused]);

  // Only the artwork reacts. Reading, hit regions and page scroll stay still.
  useEffect(() => {
    if (paused || !matchMedia("(hover:hover) and (pointer:fine)").matches)
      return;
    const regions = document.querySelectorAll<HTMLElement>(
      ".ml-cover,.scene .frame,.fc-hero,.hardware",
    );
    let frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = event.currentTarget as HTMLElement;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = box.getBoundingClientRect();
        if (!r.width || !r.height) return;
        box.style.setProperty(
          "--drift-x",
          ((event.clientX - r.left) / r.width - 0.5).toFixed(3),
        );
        box.style.setProperty(
          "--drift-y",
          ((event.clientY - r.top) / r.height - 0.5).toFixed(3),
        );
      });
    };
    const clear = (box: HTMLElement) => {
      cancelAnimationFrame(frame);
      box.style.removeProperty("--drift-x");
      box.style.removeProperty("--drift-y");
    };
    const leave = (e: PointerEvent) => clear(e.currentTarget as HTMLElement);
    for (const r of regions) {
      r.addEventListener("pointermove", move, { passive: true });
      r.addEventListener("pointerleave", leave);
    }
    return () => {
      for (const r of regions) {
        r.removeEventListener("pointermove", move);
        r.removeEventListener("pointerleave", leave);
        clear(r);
      }
    };
  }, [pathname, paused]);
  return null;
}

"use client";

import { useEffect, useRef, useState } from "react";
import { useSound } from "@/lib/sound";
import { ProjectImage } from "@/components/scenes/SceneControls";
import { Arrow } from "@/components/ui/Signal";

export type Photo = { src: string; alt: string; caption: string };

export default function PhotoStrip({
  photos,
  label,
}: {
  photos: Photo[];
  label: string;
}) {
  const rail = useRef<HTMLUListElement>(null);
  const [range, show] = useState([1, 1]);
  const { play } = useSound();
  // Use the visible figures, including after a swipe or orientation change.
  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    let frame = 0;
    const read = () => {
      const box = el.getBoundingClientRect();
      const current = Array.from(el.children, (child, i) => {
        const rect = child.getBoundingClientRect();
        const center = (rect.left + rect.right) / 2;
        return center >= box.left && center <= box.right ? i + 1 : 0;
      }).filter(Boolean);
      if (current.length)
        show((old) =>
          old[0] === current[0] && old[1] === current[current.length - 1]
            ? old
            : [current[0], current[current.length - 1]],
        );
    };
    const measure = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(read);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.addEventListener("scroll", measure, { passive: true });
    return () => {
      observer.disconnect();
      el.removeEventListener("scroll", measure);
      cancelAnimationFrame(frame);
    };
  }, []);
  const move = (direction: number) => {
    const el = rail.current;
    if (!el) return;
    const target = el.children[range[0] - 1 + direction];
    if (!target) return;
    play("click");
    el.scrollBy({
      left:
        target.getBoundingClientRect().left - el.getBoundingClientRect().left,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  return (
    <section aria-label={label} className="photoset exhibit">
      <ul
        ref={rail}
        onKeyDown={(event) => {
          if (
            event.currentTarget.querySelector("dialog[open]") ||
            !["ArrowLeft", "ArrowRight"].includes(event.key)
          )
            return;
          const item = (event.target as HTMLElement).closest("li");
          if (!item) return;
          event.preventDefault();
          const target =
            event.key === "ArrowRight"
              ? item.nextElementSibling
              : item.previousElementSibling;
          const link =
            target?.querySelector<HTMLAnchorElement>(".open-capture");
          if (!link) return;
          play("click");
          link.focus({ preventScroll: true });
          link.scrollIntoView({
            inline: "nearest",
            block: "nearest",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "instant"
              : "smooth",
          });
        }}
        aria-label={label}
        className="photo-rail"
      >
        {photos.map((p) => (
          <li key={p.src}>
            <ProjectImage
              src={p.src}
              alt={p.alt}
              width={900}
              height={675}
              caption={p.caption}
            />
          </li>
        ))}
      </ul>
      <div
        className="strip-actions"
        hidden={range[0] === 1 && range[1] === photos.length}
      >
        <span aria-live="polite" aria-atomic="true">
          {range[0] === range[1] ? range[0] : range.join("–")} of{" "}
          {photos.length}
        </span>
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous photo"
          disabled={range[0] === 1}
        >
          <Arrow icon="right" />
        </button>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next photo"
          disabled={range[1] === photos.length}
        >
          <Arrow icon="right" />
        </button>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { useRef, useState } from "react";

const images = [
  [
    "egovmed/pitch",
    "Presenting eGovMed at the hackathon",
    "Matthew speaking into a microphone on the eGov Hackathon PH stage.",
  ],
  [
    "khanpanion/award-trophy",
    "After the Khan Academy finals",
    "Our group with the Khan Academy Education Impact Challenge trophy.",
  ],
  [
    "tumbang/event-hands",
    "Tumbang Preso at Intel Gamer Days",
    "A visitor at the PC Express booth playing Tumbang Preso.",
  ],
  [
    "egovmed/medals",
    "Our eGov Hackathon medals",
    "The team holds five medals together after the competition.",
  ],
] as const;

export default function StagePhotos() {
  const [index, setIndex] = useState(0);
  const strip = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLDivElement>(null);
  function move(i: number, focus: boolean) {
    const next = (i + images.length) % images.length;
    const el = film.current;
    if (!el) return;
    el.scrollTo({
      left: el.clientWidth * next,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
    if (focus)
      strip.current
        ?.querySelectorAll("button")
        [next]?.focus({ preventScroll: true });
  }
  return (
    <figure className="stage-album" aria-label="Competition photos">
      <div
        className="stage-film"
        tabIndex={0}
        role="group"
        aria-label="Competition photos, use left and right arrows to browse"
        onKeyDown={(e) => {
          if (e.altKey || e.ctrlKey || e.metaKey) return;
          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
            e.preventDefault();
            move(
              e.key === "Home"
                ? 0
                : e.key === "End"
                  ? images.length - 1
                  : index + (e.key === "ArrowRight" ? 1 : -1),
              false,
            );
          }
        }}
        ref={film}
        onScroll={(e) => {
          const el = e.currentTarget;
          if (el.clientWidth > 0)
            setIndex(
              Math.max(
                0,
                Math.min(
                  images.length - 1,
                  Math.round(el.scrollLeft / el.clientWidth),
                ),
              ),
            );
        }}
      >
        {images.map(([file, , alt], i) => (
          <div key={file} aria-hidden={index !== i}>
            <Image
              src={"/work/" + file + ".webp"}
              alt={alt}
              fill
              preload={i === 0}
              sizes="(max-width:740px) 68vw,(max-width:1300px) 33vw,446px"
            />
          </div>
        ))}
      </div>
      <div
        className="stage-strip"
        role="group"
        ref={strip}
        aria-label="Choose a photo"
        onKeyDown={(e) => {
          if (
            ![
              "ArrowDown",
              "ArrowUp",
              "ArrowRight",
              "ArrowLeft",
              "Home",
              "End",
            ].includes(e.key)
          )
            return;
          e.preventDefault();
          const i = Array.from(e.currentTarget.children).indexOf(
            e.target as Element,
          );
          move(
            e.key === "Home"
              ? 0
              : e.key === "End"
                ? images.length - 1
                : i + (e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 1),
            true,
          );
        }}
      >
        {images.map(([file, caption], i) => (
          <button
            type="button"
            key={file}
            onClick={() => move(i, false)}
            aria-pressed={index === i}
            aria-label={caption}
          >
            <Image alt="" src={"/work/" + file + ".webp"} sizes="94px" fill />
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" aria-atomic="true">
        <span>{images[index][1]}</span>
        <span>
          {index + 1} / {images.length}
        </span>
      </figcaption>
    </figure>
  );
}

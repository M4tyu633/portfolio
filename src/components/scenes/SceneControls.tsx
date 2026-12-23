"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const media = "(prefers-reduced-motion: reduce)";
function listen(cb: () => void) {
  const q = matchMedia(media);
  q.addEventListener("change", cb);
  return () => q.removeEventListener("change", cb);
}
export function ScenePause() {
  const reduced = useSyncExternalStore(
    listen,
    () => matchMedia(media).matches,
    () => true,
  );
  const [manual, setManual] = useState<boolean>();
  const paused = manual ?? reduced;
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const container = ref.current?.closest(".exhibit");
    if (!container || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) =>
      entries.forEach((e) =>
        e.target.classList.toggle("scene-idle", !e.isIntersecting),
      ),
    );
    const items = container.querySelectorAll(".cover,.scene,.hardware,.wreath");
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      className="stop"
      data-motion={paused ? "paused" : "playing"}
      onClick={() => setManual(!paused)}
      aria-label={paused ? "Play animation" : "Pause animation"}
      title={paused ? "Play animation" : "Pause animation"}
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

const scans = [
  ["Sagittal", "SAG_FLUID_NOFS"],
  ["Coronal", "COR_FLUID_FS"],
  ["Axial", "AX_FLUID_FS"],
];
export function ScanViewer() {
  const [index, setIndex] = useState(0);
  return (
    <div className="radiograph">
      <div className="films" id="scan-plane">
        {scans.map(([name, code], i) => (
          <Image
            className="mr"
            unoptimized
            key={name}
            src={`/work/reader/${code}.jpg`}
            alt={`${name} view of the sample knee MRI`}
            width={320}
            height={320}
            style={{ opacity: index === i ? 1 : 0 }}
            aria-hidden={index !== i}
            loading="eager"
          />
        ))}
        <div className="beam" />
        <div className="gauge" />
      </div>
      <div className="filmnav" role="group" aria-label="Choose an MRI plane">
        {scans.map(([name], i) => (
          <button
            type="button"
            key={name}
            aria-pressed={index === i}
            aria-controls="scan-plane"
            onClick={() => setIndex(i)}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MatchClip() {
  const box = useRef<HTMLDialogElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  return (
    <>
      <button
        type="button"
        className="launch"
        onClick={() => {
          box.current?.showModal();
          movie.current?.play().catch(() => {});
        }}
      >
        ▶ &nbsp; Watch gameplay
      </button>
      <dialog
        aria-label="Tumbang Preso gameplay"
        ref={box}
        onClose={() => movie.current?.pause()}
      >
        <button type="button" onClick={() => box.current?.close()}>
          Close ×
        </button>
        {failed ? (
          <a href="/work/tumbang/match.mp4">Open gameplay video</a>
        ) : (
          <video
            ref={movie}
            playsInline
            controls
            muted
            preload="none"
            onError={() => setFailed(true)}
            src="/work/tumbang/match.mp4"
            poster="/work/tumbang/match-poster.webp"
          />
        )}
      </dialog>
    </>
  );
}

export function ProjectImage({
  src,
  alt,
  width,
  height,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const [loaded, setLoaded] = useState(false);
  return (
    <figure className="piece">
      <a
        href={src}
        className="open-capture"
        aria-label={"Enlarge image. " + alt}
        onClick={(event) => {
          if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            !dialog.current?.showModal
          )
            return;
          event.preventDefault();
          setLoaded(true);
          dialog.current.showModal();
        }}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="(max-width:740px) 88vw, (min-width:1500px) 706px, 48vw"
        />
        <span aria-hidden="true">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
            fill="none"
          >
            <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
          </svg>
        </span>
      </a>
      <dialog
        className="capture"
        aria-label={alt}
        ref={dialog}
        onClose={() => {
          setZoom(false);
          setLoaded(false);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="capture-tools">
          <button
            type="button"
            aria-pressed={zoom}
            onClick={() => setZoom(!zoom)}
          >
            {zoom ? "Fit image" : "Zoom in"}
          </button>
          <button type="button" onClick={() => dialog.current?.close()}>
            Close ×
          </button>
        </div>
        <div
          className="capture-frame"
          data-zoom={zoom}
          tabIndex={zoom ? 0 : undefined}
          aria-label={zoom ? "Scroll to inspect the image" : undefined}
        >
          {loaded && (
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              unoptimized
              loading="eager"
            />
          )}
        </div>
      </dialog>
    </figure>
  );
}

const steps = [
  "Try the quadratic",
  "Find the missing step",
  "Set each factor to zero",
  "Review the lesson",
  "Try a fresh problem",
];

export function PracticeSteps() {
  const [step, choose] = useState(0);
  const gesture = useRef<[number, number] | null>(null);
  const move = (dir: number) =>
    choose((current) => (current + steps.length + dir) % steps.length);
  return (
    <div
      className="practice"
      role="group"
      aria-label="Khanpanion practice walkthrough"
      onKeyDown={(event) => {
        if (event.currentTarget.querySelector("dialog[open]")) return;
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          move(event.key === "ArrowRight" ? 1 : -1);
        }
      }}
    >
      <div
        onTouchStart={(event) => {
          if (
            !event.currentTarget.querySelector("dialog[open]") &&
            event.touches.length === 1
          )
            gesture.current = [
              event.touches[0].clientX,
              event.touches[0].clientY,
            ];
        }}
        onTouchEnd={(event) => {
          if (!gesture.current) return;
          const [x, y] = gesture.current;
          gesture.current = null;
          const dx = event.changedTouches[0].clientX - x,
            dy = event.changedTouches[0].clientY - y;
          if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.6)
            move(dx < 0 ? 1 : -1);
        }}
        onTouchCancel={() => {
          gesture.current = null;
        }}
      >
        <ProjectImage
          key={step}
          src={"/work/khanpanion/practice-" + (step + 1) + ".webp"}
          alt={"Khanpanion · " + steps[step]}
          width={1850}
          height={1156}
        />
      </div>
      <div className="step-controls">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous practice step"
        >
          ←
        </button>
        <strong aria-live="polite">
          <span>
            {step + 1} / {steps.length}
          </span>
          {steps[step]}
        </strong>
        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next practice step"
        >
          →
        </button>
      </div>
    </div>
  );
}

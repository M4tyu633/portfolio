"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { MotionButton } from "../chrome/Motion";
export function ScenePause() {
  return <MotionButton className="stop" />;
}

const scans = [
  ["Sagittal", "SAG_FLUID_NOFS"],
  ["Coronal", "COR_FLUID_FS"],
  ["Axial", "AX_FLUID_FS"],
];
export function ScanViewer({ children }: { children?: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  const [name, code] = scans[index];
  const choose = (target: string) => (
    <div className="filmnav" role="group" aria-label="Choose an MRI plane">
      {scans.map(([name], i) => (
        <button
          type="button"
          key={name}
          aria-pressed={index === i}
          aria-controls={target}
          onClick={() => setIndex(i)}
        >
          {name}
        </button>
      ))}
    </div>
  );
  return (
    <div className="radiograph">
      <div className="reader-art">
        {children}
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
        </div>
        <button
          className="open-film"
          type="button"
          aria-label={"Enlarge " + name.toLowerCase() + " scan"}
          aria-haspopup="dialog"
          onClick={() => viewer.current?.showModal()}
        >
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6" />
          </svg>
        </button>
      </div>
      {choose("scan-plane")}
      <dialog
        ref={viewer}
        className="sample-film"
        aria-label="Sample knee MRI"
        onClick={(e) => {
          if (e.target === e.currentTarget) viewer.current?.close();
        }}
      >
        <div>
          <div className="sample-heading">
            <span aria-live="polite">{name} view</span>
            <button onClick={() => viewer.current?.close()}>Close</button>
          </div>
          <Image
            id="large-scan"
            unoptimized
            width={320}
            height={320}
            src={"/work/reader/" + code + ".jpg"}
            alt={name + " view of the sample knee"}
          />
          {choose("large-scan")}
        </div>
      </dialog>
    </div>
  );
}
export function MatchClip({ className = "launch" }: { className?: string }) {
  const box = useRef<HTMLDialogElement>(null);
  const movie = useRef<HTMLVideoElement>(null);
  const [failed, setFailed] = useState(false);

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          box.current?.showModal();
          movie.current?.play().catch(() => {});
        }}
      >
        <svg
          viewBox="0 0 14 14"
          width="14"
          height="14"
          aria-hidden="true"
          fill="currentColor"
        >
          <path d="M2 1v12L13 7Z" />
        </svg>{" "}
        Watch gameplay
      </button>
      <dialog
        className="match-clip"
        aria-label="Tumbang Preso gameplay"
        ref={box}
        onClose={() => movie.current?.pause()}
      >
        <button type="button" onClick={() => box.current?.close()}>
          Close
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
  caption,
  preload,
  sizes,
}: {
  preload?: boolean;
  sizes?: string;
  caption?: string;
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
          preload={preload}
          sizes={
            sizes ??
            (caption
              ? "(max-width:640px) 88vw,(max-width:960px) 44vw,30vw"
              : "(max-width:740px) 88vw, (min-width:1500px) 706px, 48vw")
          }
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
      {caption && <figcaption>{caption}</figcaption>}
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
            Close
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

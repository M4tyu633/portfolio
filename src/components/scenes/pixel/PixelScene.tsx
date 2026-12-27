"use client";

import { useRef, useState } from "react";
import { useMotion } from "../../chrome/Motion";
import { BranchLinks } from "../../work/SwarmSystem";
import { ScanViewer } from "../SceneControls";
import { equations, cartridges, tempi } from "./instruments";
import { rooms, type SceneName } from "./rooms";
import { SceneDrawing } from "./SceneDrawing";

export default function PixelScene({ kind }: { kind: SceneName }) {
  const { paused } = useMotion();
  const entry = rooms[kind];
  const timer = useRef({ time: entry.still, elapsed: 0.78 });
  const [selection, setSelection] = useState(0);
  const [agent, setAgent] = useState(-1);
  const mode = selection % entry.choices;
  const isFlight = kind === "court" || kind === "tump" || kind === "gov";
  function activate() {
    if (isFlight)
      timer.current.time = paused
        ? mode === 1
          ? entry.still
          : kind === "court"
            ? 1.05
            : kind === "gov"
              ? 3.01
              : 1.7
        : 0;
    timer.current.elapsed = paused ? 0.78 : 0;
    setSelection((n) => n + 1);
  }
  const art = (
    <SceneDrawing kind={kind} clock={timer} agent={agent} mode={mode} />
  );
  if (kind === "gly")
    return (
      <div className="lab-art">
        {art}
        <BranchLinks onInspect={setAgent} />
      </div>
    );
  if (kind === "mri") return <ScanViewer>{art}</ScanViewer>;
  const caption =
    kind === "chip"
      ? cartridges[mode]
      : kind === "khan"
        ? equations[mode]
        : kind === "cardio"
          ? tempi[mode] + " beats per minute"
          : kind === "gov"
            ? "Jeepney outside the hospital"
            : kind === "tump"
              ? "Tin can on the street"
              : "Basketball on a rooftop court";
  return (
    <button
      type="button"
      className="illustration"
      onClick={activate}
      aria-label={entry.action}
      aria-describedby={"picture-" + kind}
    >
      {art}
      <span className="scene-command">
        <svg
          viewBox="0 0 14 14"
          width="15"
          height="15"
          aria-hidden="true"
          fill="currentColor"
        >
          <path
            d={
              isFlight
                ? "M3 1h2v2h3v2h3v1h2v2h-2v1H8v2H5v2H3z"
                : "M0 4h2V2h2V1h7v2H4v1H2v2H0zM9 0h2v2h2v2h-2v2H9V4h2V2H9zM14 10h-2v2h-2v1H3v-2h7v-1h2V8h2zM5 14H3v-2H1v-2h2V8h2v2H3v2h2z"
            }
          />
        </svg>
        {entry.action}
      </span>
      <span className="sr-only" id={"picture-" + kind} aria-live="polite">
        {caption}
      </span>
    </button>
  );
}

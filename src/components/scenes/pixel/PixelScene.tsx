"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useMotion } from "../../chrome/Motion";
import { BranchLinks } from "../../work/SwarmSystem";
import { ScanViewer } from "../SceneControls";
import { type Tiles } from "./drawing";
import { hospital, street, court } from "./outdoors";
import {
  chalk,
  machine,
  lab,
  scanner,
  pulse,
  equations,
  cartridges,
  tempi,
} from "./instruments";

const rooms = {
  khan: {
    width: 320,
    height: 224,
    still: 1.84,
    tiles: [],
    action: "Change equation",
    choices: 3,
  },
  gov: {
    width: 320,
    height: 224,
    still: 5.94,
    tiles: ["jeep"],
    action: "Drive the jeepney",
    choices: 2,
  },
  tump: {
    width: 360,
    height: 232,
    still: 0.56,
    tiles: ["can", "slipper"],
    action: "Knock over the can",
    choices: 2,
  },
  court: {
    width: 328,
    height: 234,
    still: 0.63,
    tiles: ["ball"],
    action: "Take a shot",
    choices: 2,
  },
  chip: {
    width: 320,
    height: 224,
    still: 0.63,
    tiles: [],
    action: "Switch cartridge",
    choices: 3,
  },
  gly: {
    width: 496,
    height: 158,
    still: 1.46,
    tiles: [],
    action: "",
    choices: 1,
  },
  mri: {
    width: 346,
    height: 219,
    still: 2.42,
    tiles: [],
    action: "",
    choices: 1,
  },
  cardio: {
    width: 320,
    height: 224,
    still: 0.27,
    tiles: ["heart"],
    action: "Change tempo",
    choices: 3,
  },
};
export type SceneName = keyof typeof rooms;

export default function PixelScene({ kind }: { kind: SceneName }) {
  const stage = useRef<HTMLCanvasElement>(null);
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
  useEffect(() => {
    const node = stage.current;
    const ctx = node?.getContext("2d");
    if (!node || !ctx) return;
    const canvas = node,
      c = ctx;
    c.imageSmoothingEnabled = false;
    const tiles: Tiles = {};
    let id = 0,
      last = 0,
      live = true,
      observer: IntersectionObserver | undefined;
    function render() {
      const { time, elapsed } = timer.current;
      c.clearRect(0, 0, entry.width, entry.height);
      switch (kind) {
        case "khan":
          chalk(c, time, mode, elapsed);
          break;
        case "gov":
          hospital(c, time, tiles);
          break;
        case "tump":
          street(c, time, tiles);
          break;
        case "court":
          court(c, time, tiles);
          break;
        case "chip":
          machine(c, time, mode);
          break;
        case "cardio":
          pulse(c, time, tiles, mode);
          break;
        case "mri":
          scanner(c, time);
          break;
        case "gly":
          lab(c, time, agent);
          break;
      }
    }
    function tick(now: number) {
      id = requestAnimationFrame(tick);
      if (now - last < 32) return;
      const dt = last ? Math.min(0.06, (now - last) / 1000) : 0;
      timer.current.time += dt;
      timer.current.elapsed += dt;
      last = now;
      render();
    }
    // Each project loads only its own moving parts. The still illustration
    // also covers slow connections, reduced motion and disabled JavaScript.
    const prepare = async () => {
      await Promise.all(
        entry.tiles.map(async (n) => {
          const image = new window.Image();
          image.src = "/scenes/" + n + ".png";
          await image.decode();
          tiles[n] = image;
        }),
      );
      if (!live) return;
      render();
      canvas.dataset.ready = "";
      if (paused) return;
      observer = new IntersectionObserver(([item]) => {
        last = 0;
        cancelAnimationFrame(id);
        if (item.isIntersecting) id = requestAnimationFrame(tick);
      });
      observer.observe(canvas);
    };
    void prepare().catch(() => {
      if (live) delete canvas.dataset.ready;
    });
    return () => {
      live = false;
      observer?.disconnect();
      cancelAnimationFrame(id);
    };
  }, [kind, entry, agent, paused, mode, selection]);
  const art = (
    <span className="drawing" aria-hidden="true">
      <Image
        alt=""
        width={entry.width}
        height={entry.height}
        src={"/scenes/" + kind + ".png"}
        unoptimized
        preload
      />
      <canvas
        ref={stage}
        width={entry.width}
        height={entry.height}
        style={{ backgroundImage: "url(/scenes/still/" + kind + ".png)" }}
      />
    </span>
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

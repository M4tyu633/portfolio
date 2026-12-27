"use client";
import Image from "next/image";
import { useEffect, useRef, type RefObject } from "react";
import { useMotion } from "../../chrome/Motion";
import { rooms, type SceneName } from "./rooms";
import { playWhenVisible } from "./playback";
import { type Tiles } from "./drawing";
import { hospital, street, court } from "./outdoors";
import {
  chalk,
  machine,
  lab,
  scanner,
  pulse,
  heartBounds,
  lessonDuration,
} from "./instruments";

type Clock = { time: number; elapsed: number };
type ArtworkProps = {
  kind: SceneName;
  clock?: RefObject<Clock>;
  mode?: number;
  agent?: number;
};

// The same pixels are used inside an interactive hero and a decorative link cover.
// Only the hero supplies a clock that controls can rewind.
export function SceneDrawing({
  kind,
  clock,
  mode = 0,
  agent = -1,
}: ArtworkProps) {
  const beat = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLCanvasElement>(null);
  const base = useRef<HTMLImageElement>(null);
  const { paused } = useMotion();
  const entry = rooms[kind];
  const local = useRef({ time: entry.still, elapsed: 0.78 });
  const timer = clock ?? local;
  const preview = !clock;
  // covers.mjs centers the original composition on a wider native pixel grid.
  const width = preview ? (kind === "gly" ? 512 : 416) : entry.width;
  const height = preview ? (width * 9) / 16 : entry.height;
  const left = Math.floor((width - entry.width) / 2),
    top = Math.floor((height - entry.height) / 2);
  // These rectangles bound every frame of the instrument in native pixels.
  // Keep the static scenery out of the browser's per-frame paint region.
  const [x, y, w, h] =
    kind === "chip"
      ? [23, 38, 199, 95]
      : kind === "mri"
        ? [30, 49, 130, 132]
        : kind === "gly"
          ? [36, 27, 425, 128]
          : kind === "cardio"
            ? [-left, 94, width, 53]
            : [-left, -top, width, height];
  const region = (x: number, y: number, w: number, h: number) => ({
    width: w,
    height: h,
    "data-x": x + left,
    "data-y": y + top,
    style: {
      left: (100 * (x + left)) / width + "%",
      top: (100 * (y + top)) / height + "%",
      width: (100 * w) / width + "%",
      height: (100 * h) / height + "%",
    },
  });
  useEffect(() => {
    const canvas = stage.current,
      poster = base.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !poster || (preview && paused)) return;
    ctx.setTransform(1, 0, 0, 1, -x, -y);
    ctx.imageSmoothingEnabled = false;
    const heart = beat.current?.getContext("2d");
    if (kind === "cardio" && !heart) return;
    if (heart) {
      heart.setTransform(1, 0, 0, 1, -heartBounds[0], -heartBounds[1]);
      heart.imageSmoothingEnabled = false;
    }
    const tiles: Tiles = {};
    let previousBeat = -1;
    function render(c: CanvasRenderingContext2D, dt: number) {
      timer.current.time += dt;
      timer.current.elapsed += dt;
      const { time, elapsed } = timer.current;
      c.clearRect(x, y, w, h);
      switch (kind) {
        case "khan": {
          // On the board the old curve wipes away before the next one is drawn.
          // The project page instead keeps the equation the visitor selected.
          const lesson = preview ? Math.floor(elapsed / lessonDuration) : mode;
          const phase = elapsed % lessonDuration;
          chalk(
            c,
            time,
            lesson % entry.choices,
            preview ? Math.min(phase, lessonDuration - phase) : elapsed,
          );
          break;
        }
        case "gov":
          hospital(c, time, tiles, left);
          break;
        case "tump":
          street(c, time, tiles, left);
          break;
        case "court":
          court(c, time, tiles, left);
          break;
        case "chip":
          // A full round of ten bricks lasts 12.5 seconds.
          machine(
            c,
            time,
            preview ? Math.floor(time / 12.5) % entry.choices : mode,
          );
          break;
        case "cardio":
          if (heart)
            previousBeat = pulse(
              c,
              heart,
              time,
              tiles,
              mode,
              left,
              previousBeat,
            );
          break;
        case "mri":
          scanner(c, time);
          break;
        case "gly":
          lab(c, time, agent);
          break;
      }
    }

    const load = async () => {
      await Promise.all([
        poster.decode(),
        ...entry.tiles.map(async (name) => {
          const image = new window.Image();
          image.src = "/scenes/" + name + ".png";
          await image.decode();
          tiles[name] = image;
        }),
      ]);
    };
    return playWhenVisible(canvas, {
      load,
      paint: (dt) => render(ctx, dt),
      fps: paused ? 0 : 60,
      // Keep slivers of adjacent rows on their stills while a full scene is in view.
      threshold: preview ? 0.4 : 0.001,
    });
  }, [kind, agent, entry, mode, paused, timer, preview, x, y, w, h, left]);
  return (
    <span className="drawing" aria-hidden="true">
      <Image
        ref={base}
        alt=""
        width={width}
        height={height}
        src={"/scenes/" + (preview ? "covers/" : "") + kind + ".png"}
        unoptimized
        preload={!preview}
      />
      <canvas ref={stage} {...region(x, y, w, h)} />
      {kind === "cardio" && (
        <canvas ref={beat} className="beat" {...region(...heartBounds)} />
      )}
      <span
        className="instrument-still"
        style={{
          backgroundImage: "url(/scenes/still/" + kind + ".png)",
          backgroundSize: preview
            ? (entry.width / width) * 100 + "% auto"
            : undefined,
        }}
      />
      {preview && kind === "mri" && (
        <Image
          className="preview-scan"
          src="/work/reader/SAG_FLUID_NOFS.jpg"
          width={320}
          height={320}
          unoptimized
          alt=""
        />
      )}
    </span>
  );
}

export function ScenePreview({ kind }: { kind: SceneName }) {
  return (
    <span className="scene-preview" data-scene={kind} aria-hidden="true">
      <SceneDrawing kind={kind} />
    </span>
  );
}

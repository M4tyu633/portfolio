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
  useEffect(() => {
    const canvas = stage.current,
      poster = base.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !poster || (preview && paused)) return;
    ctx.setTransform(1, 0, 0, 1, left, top);
    ctx.imageSmoothingEnabled = false;
    const tiles: Tiles = {};
    function render(c: CanvasRenderingContext2D, dt: number) {
      timer.current.time += dt;
      timer.current.elapsed += dt;
      const { time, elapsed } = timer.current;
      c.clearRect(-left, -top, width, height);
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
          pulse(c, time, tiles, mode, left);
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
      fps: paused ? 0 : preview ? 24 : 30,
      // Keep slivers of adjacent rows on their stills while a full scene is in view.
      threshold: preview ? 0.4 : 0.001,
    });
  }, [
    kind,
    agent,
    entry,
    mode,
    paused,
    timer,
    preview,
    width,
    height,
    left,
    top,
  ]);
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
      <canvas
        ref={stage}
        width={width}
        height={height}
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

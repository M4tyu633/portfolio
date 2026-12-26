"use client";

import Image from "next/image";
import { MotionButton, useMotion } from "../chrome/Motion";

// Coordinates follow the 864 × 440 illustration so the highlights stay on the bay.
const stars = [
  [410, 71],
  [517, 76],
  [664, 88],
  [706, 42],
  [647, 117],
  [320, 83],
  [469, 49],
  [558, 101],
];
const ripples = [
  [-16, 3, 12],
  [7, 5, 8],
  [-5, 8, 16],
  [-11, 12, 6],
  [13, 13, 13],
  [-25, 9, 8],
];
const birds = [
  [0, 14, 1],
  [12, 2, 0.75],
  [19, 19, 0.66],
  [31, 7, 0.9],
  [45, 16, 0.55],
];

export default function ManilaScene() {
  const { paused } = useMotion();
  return (
    <div className="ml-scenery" id="manila" data-paused={paused}>
      <div className="ml-scene" aria-hidden="true">
        <div className="ml-city">
          <Image
            unoptimized
            preload
            src="/manila/dusk.webp"
            width={864}
            height={440}
            alt=""
          />
          <div className="ml-stars">
            <b className="meteor" />
            {stars.map(([x, y], i) => (
              <i
                key={x}
                style={{
                  left: x / 8.64 + "%",
                  top: y / 4.4 + "%",
                  animationDelay: -i * 1.61 + "s",
                }}
              />
            ))}
          </div>
          <Image
            className="ml-clouds"
            unoptimized
            loading="eager"
            src="/manila/clouds.png"
            width={864}
            height={440}
            alt=""
          />
          <div className="ml-flock">
            {birds.map(([x, y, size], i) => (
              <span
                key={x}
                style={{ left: x + "%", top: y + "%", width: size * 7 + "%" }}
              >
                <svg viewBox="0 0 12 7">
                  <path
                    d="M0 1h3v1h2v1h2V2h2V1h3v1H9v1H8v1H7v1H5V4H4V3H3V2H0z"
                    style={{ animationDelay: -i * 0.36 + "s" }}
                  />
                </svg>
              </span>
            ))}
          </div>
          <Image
            unoptimized
            loading="eager"
            src="/manila/bay.png"
            width={864}
            height={440}
            alt=""
          />
          <div className="ml-water">
            <b className="tower-beacon" />
            {ripples.map(([x, y, w], i) => (
              <i
                key={x}
                style={{
                  left: (637 + x) / 8.64 + "%",
                  top: (285 + y) / 4.4 + "%",
                  width: w / 8.64 + "%",
                  animationDelay: -i * 0.77 + "s",
                }}
              />
            ))}
          </div>
          <div className="ml-trains">
            {[0, 1].map((i) => (
              <div className="ml-train" key={i}>
                {" "}
                <Image
                  unoptimized
                  loading="eager"
                  src="/manila/cars.png"
                  width={326}
                  height={40}
                  alt=""
                />
                <i className="train-light" />
              </div>
            ))}
          </div>
          <Image
            unoptimized
            loading="eager"
            src="/manila/street.png"
            width={864}
            height={440}
            alt=""
          />
        </div>
        <div className="ml-mask" />
      </div>
      <MotionButton className="ml-motion" />
    </div>
  );
}

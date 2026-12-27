"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { followTrain } from "./rail";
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
// A separate glide and downstroke cadence for each bird.
const birds = [
  [0, 12, 1, 4.63],
  [10, 1, 0.77, 3.97],
  [21, 18, 0.72, 4.34],
  [33, 7, 0.88, 5.21],
  [47, 15, 0.61, 3.71],
];

export default function ManilaScene() {
  const { paused } = useMotion();
  const city = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (city.current) return followTrain(city.current);
  }, []);
  return (
    <div className="ml-scenery" id="manila" data-paused={paused}>
      <div className="ml-scene" aria-hidden="true">
        <div className="ml-city" ref={city}>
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
                  animationDuration: 5.4 + i * 0.63 + "s",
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
            {birds.map(([x, y, size, period], i) => (
              <span
                key={x}
                style={{
                  left: x + "%",
                  top: y + "%",
                  width: size * 8.4 + "%",
                  animationDuration: period * 1.8 + "s",
                  animationDelay: -i * 1.3 + "s",
                }}
              >
                <svg viewBox="0 0 16 12">
                  <path d="M6 5.6h4l1.6.75L9.5 7H7z" />
                  <g
                    style={{
                      animationDuration: period + "s",
                      animationDelay: -i * 0.69 + "s",
                    }}
                  >
                    <path d="M.2 2.3 Q4.9 1.7 8 5.9 Q12.3 1 15.9 2.9 Q12 2.5 8.1 7 Q4.2 3.1 .2 2.3Z" />
                  </g>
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
                  animationDuration: 2.1 + i * 0.41 + "s",
                }}
              />
            ))}
          </div>
          <div className="ml-trains">
            {[0, 1].map((i) => (
              <div className="ml-train" key={i}>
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
            <canvas width="864" height="40" className="rail-strip" />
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

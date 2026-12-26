import { useId } from "react";
import { BranchLinks } from "@/components/work/SwarmSystem";
import { specialistContracts } from "@/content/worlds";

const positions = [56, 126, 198, 268];
const colors = ["#76f8dc", "#9bc4fb", "#efb071", "#de99ff"];

// Fan each field out from a common sample, then join the four branches again.
const paths = positions.map((y, i) =>
  Array.from({ length: 19 }, (_, j) => {
    const { cos, sin } = Math;
    return [
      "M0",
      165 + cos(1.47 * j) * 54,
      "Q104",
      135 + sin(j * 0.74 + i) * 65,
      171,
      161,
      "C262",
      164 + cos(j) * 32,
      257,
      y + sin(j * 6.45) * 48,
      388,
      y,
      "M731",
      y,
      "C850",
      y + sin(j * 0.23) * 29,
      873,
      168 + sin(j) * 65,
      961,
      160,
      "Q1032",
      118 + cos(j + i) * 75,
      1120,
      150 + cos(j * 0.44) * 38,
    ]
      .map((v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v))
      .join(" ");
  }),
);

export default function Swarm({ cover }: { cover: boolean }) {
  const uid = useId();
  const illustration = (
    <svg
      viewBox="0 0 1120 322"
      aria-hidden="true"
      className="gstream"
      fill="none"
      preserveAspectRatio={cover ? "xMidYMid meet" : "none"}
    >
      <defs>
        <radialGradient id={uid + "-star"}>
          <stop stopColor="#fff" />
          <stop stopColor="#49e7ea" offset=".08" />
          <stop stopColor="#4decec" stopOpacity="0" offset="1" />
        </radialGradient>
      </defs>
      {paths.map((bundle, i) => (
        <g key={i} stroke={colors[i]}>
          {bundle.map((d, j) => (
            <path
              key={j}
              d={d}
              strokeWidth={j === 3 ? 2 : 1}
              opacity={j === 3 ? 0.95 : (0.08 + (0.16 * j) / 19).toFixed(2)}
              className={j === 3 ? "sparkline" : undefined}
              style={j === 3 ? { animationDelay: -i * 0.67 + "s" } : undefined}
            />
          ))}
          {cover && (
            <g
              transform={"translate(388 " + positions[i] + ")"}
              fill={colors[i]}
            >
              <rect
                width="343"
                height="52"
                rx="26"
                y="-26"
                fillOpacity=".075"
                strokeOpacity=".35"
              />
              <circle cx="37" r="6" />
              <text
                x="172"
                y="8"
                textAnchor="middle"
                fontSize="24"
                stroke="none"
              >
                {specialistContracts[i].name}
              </text>
              <path d="M285 0h25m-8 -8 8 8-8 8" fill="none" strokeWidth="1.5" />
            </g>
          )}
        </g>
      ))}
      <circle cx="171" cy="161" r="48" fill={"url(#" + uid + "-star)"} />
      <circle cx="961" cy="160" r="61" fill={"url(#" + uid + "-star)"} />
    </svg>
  );
  if (cover) return illustration;
  return (
    <div className="trace-chart">
      {illustration}
      <BranchLinks />
    </div>
  );
}

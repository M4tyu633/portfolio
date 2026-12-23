import { useId } from "react";
export default function Mainboard() {
  const uid = useId();
  return (
    <svg
      viewBox="0 0 628 400"
      aria-hidden="true"
      className="card-gpu"
      fill="none"
    >
      <defs>
        <linearGradient id={uid + "-steel"} x2=".4" y2="1">
          <stop stopColor="#7085af" />
          <stop offset=".46" stopColor="#333c55" />
          <stop offset="1" stopColor="#171b27" />
        </linearGradient>
        <radialGradient id={uid + "-fan"}>
          <stop stopColor="#444659" />
          <stop offset="1" stopColor="#0d1022" />
        </radialGradient>
      </defs>
      <g transform="rotate(-11 310 200)">
        <path fill="#0c1221" d="M58 117H568V327H58z" />
        <path
          d="M49 93l52 -37h406l63 37v179l-57 33H100l-51-33Z"
          fill={"url(#" + uid + "-steel)"}
          stroke="#798bae"
          strokeWidth="3"
        />
        <path d="M64 85L100 56h408l46 29Z" fill="#91a4c9" />
        <path stroke="#070e28" strokeWidth="8" d="M92 76h421" />
        <path stroke="#80c428" strokeWidth="5" d="M92 76h326" />
        <path d="M54 111h-17V75H9m33 39v179" stroke="#8b94a6" strokeWidth="9" />
        <path d="M116 306v23h140v-23" fill="#dba547" />
        <path d="M122 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M128 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M134 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M140 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M146 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M152 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M158 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M164 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M170 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M176 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M182 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M188 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M194 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M200 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M206 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M212 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M218 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M224 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M230 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M236 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M242 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M248 311v17" stroke="#604224" strokeWidth="2" />
        <path d="M74 107H537L516 267H102Z" fill="#11182b" />
        <g transform="translate(184 187)">
          <circle
            r="108"
            fill={"url(#" + uid + "-fan)"}
            stroke="#838ca0"
            strokeWidth="8"
          />
          <circle r="96" fill="#111522" stroke="#171724" strokeWidth="4" />
          <g className="rotor">
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(0)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(32.72727272727273)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(65.45454545454545)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(98.18181818181819)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(130.9090909090909)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(163.63636363636363)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(196.36363636363637)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(229.0909090909091)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(261.8181818181818)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(294.54545454545456)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(327.27272727272725)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
          </g>
          <circle r="26" fill="#121729" stroke="#7285a9" strokeWidth="4" />
          <path d="M-12 7L0 -8L12 7" stroke="#93de38" strokeWidth="6" />
        </g>
        <g transform="translate(434 187)">
          <circle
            r="108"
            fill={"url(#" + uid + "-fan)"}
            stroke="#838ca0"
            strokeWidth="8"
          />
          <circle r="96" fill="#111522" stroke="#171724" strokeWidth="4" />
          <g className="rotor">
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(0)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(32.72727272727273)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(65.45454545454545)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(98.18181818181819)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(130.9090909090909)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(163.63636363636363)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(196.36363636363637)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(229.0909090909091)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(261.8181818181818)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(294.54545454545456)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
            <path
              d="M-7 7Q-48 -24 -36 -84Q-11 -97 9 -91Q-25 -43 9 -8Z"
              transform="rotate(327.27272727272725)"
              fill={"url(#" + uid + "-steel)"}
              stroke="#627394"
              strokeWidth="1"
            />
          </g>
          <circle r="26" fill="#121729" stroke="#7285a9" strokeWidth="4" />
          <path d="M-12 7L0 -8L12 7" stroke="#93de38" strokeWidth="6" />
        </g>
        <path
          d="M276 104l35 60 35 -60h20l-42 81 45 85h-23l-35-64-35 65h-24l46-85-49-82Z"
          fill="#828db2"
        />
      </g>
    </svg>
  );
}

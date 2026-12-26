// Small enamel illustrations for the three competition pages.
function Mark({ slug }: { slug: string }) {
  if (slug === "khanpanion")
    return (
      <g
        transform="rotate(-9 100 90)"
        stroke="#172f3a"
        strokeWidth="3.5"
        strokeLinejoin="round"
      >
        <path d="M72 56h43l15 13v61l-29-18-29 18z" fill="#48e0ae" />
        <path d="M115 56v15h15" strokeWidth="3" fill="#d4ffb7" />
        <path d="M79 62v51" stroke="#8df5c4" strokeWidth="3" />
        <path d="M91 93q10 17 21 0" fill="none" strokeLinecap="round" />
        <g fill="#172f3a">
          <circle cx="89" cy="83" r="2.5" />
          <circle cx="115" cy="83" r="2.5" />
        </g>
      </g>
    );
  if (slug === "egovmed")
    return (
      <g transform="rotate(8 100 90)">
        <rect
          x="74"
          y="51"
          width="52"
          height="78"
          rx="10"
          fill="#429ef8"
          stroke="#132749"
          strokeWidth="4"
        />
        <rect x="79" y="56" width="42" height="68" rx="6" fill="#e0f6ff" />
        <path
          d="M91 57h18"
          stroke="#112d59"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M94 73h12v11h11v12h-11v11H94V96H83V84h11z" fill="#1366ce" />
        <path
          d="M94 118h12"
          stroke="#132749"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>
    );
  return (
    <g
      transform="rotate(13 100 89)"
      stroke="#441f22"
      strokeWidth="3.5"
      strokeLinejoin="round"
    >
      <path d="M75 62v54c0 12 50 12 50 0V62Z" fill="#ea5037" />
      <path d="M100 67v57q23-2 23-8V64Z" fill="#b93530" stroke="none" />
      <path d="M82 73v41" stroke="#ff9657" />
      <path
        d="M73 76q26 11 54 0M73 104q26 11 54 0"
        stroke="#ffcb6e"
        strokeWidth="5"
      />
      <ellipse cx="100" cy="62" rx="25" ry="8" fill="#ffe2ab" />
      <path d="M87 62h25" strokeLinecap="round" stroke="#a86543" />
    </g>
  );
}

export default function ProjectMedal({ slug }: { slug: string }) {
  const colors =
    slug === "khanpanion"
      ? ["#178674", "#063a39"]
      : slug === "egovmed"
        ? ["#2456c7", "#102d67"]
        : ["#9a4528", "#521f20"];
  return (
    <svg
      className="project-medal"
      viewBox="0 0 200 222"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="edge-gold" x2=".72" y2="1">
          <stop stopColor="#f4aa40" />
          <stop offset=".24" stopColor="#fff1b0" />
          <stop offset=".44" stopColor="#df8235" />
          <stop offset=".75" stopColor="#ffda80" />
          <stop offset="1" stopColor="#9e4824" />
        </linearGradient>
        <radialGradient id="enamel" cy=".28">
          <stop stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </radialGradient>
        <clipPath id="rim">
          <circle cx="100" cy="91" r="78" />
        </clipPath>
      </defs>
      <g stroke="#f5ac50" strokeLinejoin="round" strokeWidth="2">
        <path
          d="M55 126 24 201l31-10 16 23 31-76 32 76 14-24 29 10-29-76"
          fill={colors[0]}
        />
        <path d="m62 134-20 53m98-53 20 53" strokeWidth="5" />
        <path
          d="m51 140 41 21-6 20-42-23zM113 163l38-21 8 16-38 23z"
          fill={colors[1]}
          stroke="none"
        />
      </g>
      <circle cx="100" cy="94" r="80" fill="#914123" />
      <circle
        cx="100"
        cy="90"
        r="79"
        fill="url(#edge-gold)"
        stroke="#ffdf86"
        strokeWidth="2"
      />
      <circle
        cx="100"
        cy="90"
        r="69"
        fill="url(#enamel)"
        stroke="#9a592f"
        strokeWidth="3"
      />
      <circle
        cx="100"
        cy="90"
        r="64"
        stroke="#ffdf8b"
        strokeWidth="1.5"
        strokeDasharray="2 4"
      />
      <g fill="#ffcd79">
        <path d="M100 31l3 6 7 1-5 5 1 6-6-3-6 3 1-6-5-5 7-1z" />
        <path d="M88 144h24l-12 6z" />
      </g>
      <Mark slug={slug} />
      {[false, true].map((flip) => (
        <g
          key={String(flip)}
          transform={flip ? "translate(200 0) scale(-1 1)" : undefined}
          fill="#ffda84"
        >
          <path d="M95 144Q42 133 52 74" stroke="#ffcf77" strokeWidth="2" />
          <path d="M52 79q-6-10 6-22 4 12-6 22m1 15q-11-4-11-16 11 2 11 16m0 0q-1-12 9-17 1 13-9 17m4 14q-12 0-15-12 11 0 15 12m0 0q-5-10 5-16 2 10-5 16m7 14q-12 1-18-9 12-2 18 9m0 0q-5-10 1-18 7 7-1 18m13 12q-12 4-19-4 10-4 19 4m0 0q-10-5-5-16 8 6 5 16" />
        </g>
      ))}
      <g clipPath="url(#rim)">
        <path
          className="polish"
          d="m-130 178 85-176h28l-85 176zm40 0L-5 2H4l-85 176z"
          fill="#fff"
          opacity=".26"
        />
      </g>
      <path
        className="fleck"
        d="M41 14q1 20 19 21-18 1-19 21-2-20-20-21 18-2 20-21zM166 114q0 14 14 15-14 1-14 15-1-14-13-15 12-1 13-15z"
        fill="#fff5d0"
      />
    </svg>
  );
}

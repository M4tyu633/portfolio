const shapes = {
  ne: "M5 19 19 5M6 5h13v13",
  down: "M12 3v17M5 13l7 7 7-7",
  download: "M12 3v12m-6-6 6 6 6-6M4 16v4h16v-4",
  up: "M12 21V4M5 11l7-7 7 7",
  plus: "M4 12h16M12 4v16",
  right: "M4 12h16M13 5l7 7-7 7",
};
export function Arrow({ icon = "ne" }: { icon?: keyof typeof shapes }) {
  return (
    <svg
      aria-hidden="true"
      width="20"
      height="20"
      className="ml-ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={shapes[icon]} />
    </svg>
  );
}
export function Monogram() {
  return (
    <svg viewBox="0 0 46 24" width="61" fill="currentColor" aria-hidden="true">
      <path d="M1 22V2h6v4h3v4h3V6h3V2h6v20h-5V10h-2v5H8v-5H6v12zm24 0V2h5v15h8v5z" />
      <path fill="#ffb563" d="M40 17h5v5h-5z" />
    </svg>
  );
}
export function Flag() {
  return (
    <svg className="ml-flag" viewBox="0 0 24 13" width="25" aria-hidden="true">
      <path d="M0 0h24v7H0z" fill="#396ffe" />
      <path d="M0 7h24v6H0z" fill="#fc455e" />
      <path
        d="M0 0h2v1h2v1h1v1h2v1h1v1h2v1h1v1h-1v1H8v1H7v1H5v1H4v1H2v1H0z"
        fill="#fff"
      />
      <path d="M2 5h3v3H2zM1 1h1v1H1zm0 10h1v1H1zm6-5h1v1H7z" fill="#ffaa33" />
    </svg>
  );
}

export function Cup() {
  return (
    <svg
      aria-hidden="true"
      width="17"
      height="17"
      fill="currentColor"
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
    >
      <path
        fillRule="evenodd"
        d="M4 1h8v1h3v4h-1v1h-1v1h-2v1h-1v1H9v2h2v1h1v2H4v-2h1v-1h2v-2H6V9H5V8H3V7H2V6H1V2h3zm-2 2v3h1v1h2V6H4V3zm10 0v3h-1v1h2V6h1V3z"
      />
      <path d="M5 2h2v4H6V5H5z" fill="#fff5c9" />
    </svg>
  );
}

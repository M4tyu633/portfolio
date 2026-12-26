import { MotionButton } from "./Motion";

function Ferry() {
  return (
    <svg viewBox="0 0 84 26" shapeRendering="crispEdges" aria-hidden="true">
      <path fill="#8da0cf" d="M0 19h33v1H0zM9 21h34v1H9zM24 23h40v1H24z" />
      <path fill="#090b19" d="M21 14h10v-4h19V8h3V3h1v5h5v3h7v2h10l-7 6H25z" />
      <path
        fill="#ffd694"
        d="M33 11h3v2h-3zM38 11h3v2h-3zM43 11h3v2h-3zM48 11h3v2h-3zM53 11h3v2h-3zM58 11h3v2h-3zM25 15h46v1H25zM71 12h3v2h-3z"
      />
      <path fill="#ff6353" d="M53 3h2v2h-2zM24 14h3v2h-3z" />
      <path
        className="wake"
        fill="#f7b77e"
        d="M35 20h18v1H35zM58 21h9v1h-9zM45 22h6v1h-6zM54 24h6v1h-6z"
      />
    </svg>
  );
}
export default function Waterfront() {
  return (
    <div className="waterfront">
      <div className="bay" aria-hidden="true">
        <div className="bay-sky">
          <i className="meteor" />
          {[19, 32, 54, 60, 68, 78, 92].map((x, i) => (
            <i
              className="bay-star"
              key={x}
              style={{
                left: x + "%",
                top: [22, 17, 13, 9, 29, 17, 20][i] + "%",
                animationDelay: -i * 2.21 + "s",
                animationDuration: 4.6 + i * 0.48 + "s",
              }}
            />
          ))}
          {[22, 31, 57, 71, 82].map((x, i) => (
            <i
              className="bay-light"
              key={x}
              style={{
                left: x + "%",
                top: [81, 84, 87, 82, 85][i] + "%",
                animationDelay: -i * 0.59 + "s",
                animationDuration: 2.5 + i * 0.57 + "s",
              }}
            />
          ))}
        </div>
        <div className="bay-ferry">
          <Ferry />
        </div>
      </div>
      <MotionButton className="bay-control" />
    </div>
  );
}

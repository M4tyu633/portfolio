import Image from "next/image";
import { ScenePreview } from "./pixel/SceneDrawing";
import Link from "next/link";
import { Arrow } from "@/components/ui/Signal";
import {
  contest,
  forecastingBot as bot,
} from "@/content/projects/forecasting-bot";

export function CourtArt({ priority = false }: { priority?: boolean }) {
  return (
    <div className="fc-art" aria-hidden="true">
      <svg viewBox="0 0 640 480" fill="none" className="fc-lines">
        <g
          transform="rotate(-24 320 240)"
          stroke="#999de7"
          strokeWidth="2"
          opacity=".47"
        >
          <path d="M58 32H545V442H58ZM58 90H209A159 159 0 0 1 209 408H58M58 175H226V298H58M58 214H109M58 263H109M110 196V277M544 173a64 64 0 0 0 0 128" />
          <circle cx="226" cy="237" r="61" strokeDasharray="6 6" />
          <circle cx="126" cy="237" r="12" />
        </g>
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            className="court-route"
            d="M37 302Q68 79 253 83"
            stroke="#ffce74"
            strokeWidth="3"
            strokeDasharray="10 13"
          />
          <path d="M235 66l23 17-23 15" stroke="#ffce74" strokeWidth="4" />
          <path
            className="fc-chalk"
            d="M80 387Q338 497 565 154m-35 5 39-14-2 43"
            stroke="#ffdea1"
            strokeWidth="3.5"
          />
          <g strokeWidth="5">
            <path
              d="M112 212l25-29m-28-1 30 30M462 390l29 24m-28 1 27-30"
              stroke="#f8af71"
            />
            <circle cx="504" cy="80" r="14" stroke="#e5dfef" />
            <circle cx="121" cy="425" r="13" stroke="#f8f2dd" />
          </g>
        </g>
      </svg>
      <Image
        className="fc-ball"
        src={bot.media.src}
        alt=""
        width={420}
        height={420}
        unoptimized
        loading={priority ? "eager" : "lazy"}
      />
      <svg viewBox="0 0 640 480" fill="none" className="fc-ink">
        <path
          d="M113 369C48 469 415 336 543 208Q630 118 523 149"
          stroke="#fff1ba"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M172 409Q315 388 485 274"
          stroke="#ff9c59"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M493 225l5 15 15 4-15 4-5 15-4-15-16-4 16-4zM172 91l4 12 13 4-13 4-4 13-4-13-13-4 13-4z"
          fill="#fff3c7"
        />
      </svg>
    </div>
  );
}

export function ForecastFeature({ awards = false }: { awards?: boolean }) {
  const Title = awards ? "h2" : "h3";
  const project = "/work/" + bot.slug;
  return (
    <article className="fc-feature">
      <ScenePreview kind="court" />
      <div className={awards ? "fc-info" : "fc-info ml-caption"}>
        <Title>
          <Link href={project} prefetch={false}>
            {bot.title} <Arrow />
          </Link>
        </Title>
        <p>
          {awards ? (
            contest.name
          ) : (
            <>
              My bot made {contest.count} NBA predictions in {contest.name}.
            </>
          )}
        </p>
        <div className={awards ? "fc-result" : "fc-result ml-prize"}>
          <span>
            <strong>{contest.rank}</strong>
            {contest.pool}
            <span className="fc-period">{contest.period}</span>
          </span>
        </div>
        {!awards && (
          <Link
            href={project + "#experiment"}
            className="ml-example fc-try"
            prefetch={false}
          >
            Score a forecast <Arrow icon="right" />
          </Link>
        )}
      </div>
      {awards && (
        <p className="fc-total">
          <strong>{contest.count}</strong> NBA forecasts
        </p>
      )}
    </article>
  );
}

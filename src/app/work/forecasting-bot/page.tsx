import Nav from "@/components/chrome/Nav";
import { pageMetadata } from "@/content/metadata";
import {
  contest,
  forecastingBot as bot,
} from "@/content/projects/forecasting-bot";
import { CourtArt } from "@/components/scenes/ForecastArt";
import { ScenePause } from "@/components/scenes/SceneControls";
import ProjectLine from "@/components/scenes/ProjectLine";
import ForecastCourt from "@/components/experiments/ForecastCourt";
import { Arrow, Cup } from "@/components/ui/Signal";

export const metadata = pageMetadata(
  "/work/" + bot.slug,
  bot.title,
  bot.oneLiner,
);

export default function ForecastPage() {
  return (
    <>
      <Nav />
      <main id="main" className="exhibit fc-page">
        <section className="scene court" aria-labelledby="fc-title">
          <div className="shell fc-hero">
            <div className="fc-head">
              <p className="fc-win">
                <Cup />
                {contest.rank}
              </p>
              <h1 id="fc-title">
                Forecasting <span>Bot</span>
              </h1>
              <p>
                I built software for <strong>{contest.name}</strong>, a
                Philippine competition that asks for the probability of ten
                different outcomes in every NBA game.
              </p>
              <div className="fc-actions">
                <a href="#experiment" className="inside">
                  Try a forecast <Arrow icon="down" />
                </a>
                <a
                  href={contest.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contest site <Arrow />
                </a>
              </div>
            </div>
            <CourtArt priority />
          </div>
          <div className="shell fc-base">
            <div>
              <strong>{contest.count}</strong> forecasts submitted
            </div>
            <div>
              <strong>₱50,000</strong> monthly prize pool
            </div>
            <div className="fc-date">
              As of <time dateTime="2026-12-26">{contest.date}</time>
            </div>
            <ScenePause />
          </div>
        </section>
        <ForecastCourt />
        <section className="shell fc-story" aria-labelledby="fc-work">
          <div>
            <p className="fc-meta">My role · Developer</p>
            <h2 id="fc-work">Ten questions before tipoff.</h2>
            <p>
              Will the home team win? Will anyone score 30 points? Those are two
              of the ten questions I’m scored on for each game.
            </p>
          </div>
          <div>
            <p>
              I built and maintained the forecasting software throughout the
              competition. The work brings together statistics, data analysis
              and software engineering.
            </p>
            <p>
              Two people can pick the same winner and earn very different
              scores. A close call and a near certainty carry different weight.
            </p>
          </div>
        </section>
        <ProjectLine slug={bot.slug} />
      </main>
    </>
  );
}

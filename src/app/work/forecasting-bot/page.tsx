import projectRoles from "@/content/project-roles.json";
import Nav from "@/components/chrome/Nav";
import { pageMetadata } from "@/content/metadata";
import {
  contest,
  forecastingBot as bot,
} from "@/content/projects/forecasting-bot";
import PixelScene from "@/components/scenes/pixel/PixelScene";
import { ScenePause } from "@/components/scenes/SceneControls";
import ProjectLine from "@/components/scenes/ProjectLine";
import ForecastCourt from "@/components/experiments/ForecastCourt";
import { Arrow } from "@/components/ui/Signal";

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
        <section className="scene illustrated court" aria-labelledby="fc-title">
          <div className="shell fc-hero">
            <div className="fc-head">
              <p className="fc-win">{contest.rank}</p>
              <h1 id="fc-title">
                Forecasting <span>Bot</span>
              </h1>
              <p>
                My entry in <strong>{contest.name}</strong> estimates the
                probability of ten outcomes per NBA game.
              </p>
              <div className="fc-actions">
                <a href="#experiment" className="inside">
                  Score a forecast <Arrow icon="down" />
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
            <div className="project-drawing">
              <PixelScene kind="court" />
            </div>
          </div>
          <div className="shell fc-base">
            <span className="project-role">{projectRoles[bot.slug]}</span>
            <div>
              <strong>{contest.count}</strong> forecasts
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
            <h2 id="fc-work">Before tipoff</h2>
            <p>
              The contest asks about the winner and individual performances,
              such as whether a player will score 30 points.
            </p>
          </div>
          <div>
            <p>
              I trained and evaluated the models and ran the bot that submitted
              each set of probabilities before tipoff.
            </p>
            <p>
              Two people can pick the same winner and finish with different
              scores. If the favorite loses, a 90% forecast costs more points
              than a 60% forecast.
            </p>
          </div>
        </section>
        <ProjectLine slug={bot.slug} />
      </main>
    </>
  );
}

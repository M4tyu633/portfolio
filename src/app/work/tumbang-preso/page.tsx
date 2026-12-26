import { pageMetadata } from "@/content/metadata";
import { ProjectExit } from "@/components/scenes/Story";
import ProjectHero from "@/components/work/ProjectHero";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { daruma } from "@/app/fonts";
import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import ThrowFigure from "@/components/figures/ContactEvidence";

import NetworkFigure from "@/components/figures/NetworkFigure";

import GameClip from "@/components/media/GameClip";
import PhotoStrip from "@/components/media/PhotoStrip";
import ThemeTrack from "@/components/media/ThemeTrack";
import { tumbangPreso as p } from "@/content/projects/tumbang-preso";

export const metadata: Metadata = pageMetadata(
  "/work/tumbang-preso",
  "Tumbang Preso",
  p.oneLiner,
);

const M = "/work/tumbang";

const SHOWCASE = [
  {
    src: M + "/gamer-days-match.webp",
    alt: "A visitor plays Tumbang Preso at the PC Express booth with the stage in the background.",
    caption: "A match at the PC Express booth.",
  },
  {
    src: M + "/gamer-days-menu.webp",
    alt: "Tumbang Preso on two PCs beside the Intel Gamer Days tournament sign.",
    caption: "The game on the tournament PCs.",
  },
  {
    src: `${M}/event-playing.webp`,
    alt: "Students playing Tumbang Preso on gaming PCs at a mall booth.",
    caption: "A first look at the controls.",
  },
  {
    src: `${M}/event-wall.webp`,
    alt: "The game running on a large LED wall with a crowd watching.",
    caption: "The game on the LED wall.",
  },
  {
    src: `${M}/event-crowd.webp`,
    alt: "A seated audience watching a presentation about the game.",
    caption: "The audience at Intel Gamer Days.",
  },
  {
    src: `${M}/event-hands.webp`,
    alt: "A player at a laptop with the game on screen.",
    caption: "Somebody’s first round.",
  },
];

export default function TumbangPage() {
  return (
    <div
      data-world="tumbang"
      data-display="daruma"
      className={`${daruma.variable} bg-ground text-ink`}
    >
      <WorldSync world="tumbang" />
      <Nav tick={{ n: p.n, title: p.title }} overlay />

      <main id="main" className="tp-world match-story flex-1">
        <ProjectHero project={p} />

        <div className="game-column">
          <section
            id="m01"
            className="game-pair"
            aria-labelledby="street-rules"
          >
            <div>
              <h2 id="street-rules">One can, four players</h2>
              <p>
                The <em>taya</em> guards a tin can. The other players throw
                slippers to knock it down, then try to get their slippers back
                without getting tagged.
              </p>
              <p>
                I worked on the throwing physics, player controls, bots and
                multiplayer networking for the competition build.
              </p>
            </div>
            <GameClip
              src={M + "/match.mp4"}
              poster={M + "/match-poster.webp"}
              alt="A first-person view of a match, with the can standing in the road."
              ratio="16 / 9"
              className="game-footage"
            />
          </section>

          <section id="s03" className="game-test" aria-labelledby="hits">
            <div>
              <p className="game-label">Interactive example</p>
              <h2 id="hits">Did the slipper hit the can?</h2>
              <p>
                A fast throw can pass through the can’s position between two
                frames. This simplified example compares checking at set
                intervals with checking the whole path.
              </p>
              <p>
                Press Throw at 30 Hz. Switch to 20 Hz and throw again. The
                slipper follows the same path, but the samples land in different
                places.
              </p>
            </div>
            <ThrowFigure />
          </section>

          <section id="s05" className="game-pair" aria-labelledby="lobbies">
            <Image
              src={M + "/knockdown.webp"}
              width={1600}
              height={900}
              sizes="(min-width: 900px) 44vw, 92vw"
              alt="A knocked-down can in the Godot competition build."
            />
            <div>
              <h2 id="lobbies">Joining a match</h2>
              <p>
                On a local network, one player hosts a match and the others
                connect to that computer. A PC with several network adapters can
                have more than one address.
              </p>
              <p>
                Try the example below to see why the address a host picks can
                make a difference.
              </p>
            </div>
          </section>
          <div className="game-notes">
            <details>
              <summary>Explore LAN connections</summary>
              <NetworkFigure />
            </details>
            <details>
              <summary>Characters, maps and sound</summary>
              <p>
                Players choose their character, can and slipper before the
                match. In single-player mode, bots fill the other three spots.
              </p>
              <div className="game-gallery">
                <Plate
                  src={M + "/original/setup-capture.webp"}
                  alt="Character selection and three stats."
                  caption="Character selection and stats."
                />
                <Plate
                  src={M + "/original/defender-start.webp"}
                  alt="The can inside a chalk circle."
                  caption="The guard’s view of the chalk box."
                />
                <GameClip
                  src={M + "/taya.mp4"}
                  poster={M + "/taya-poster.webp"}
                  alt="Guarding the can in Bayan Plaza."
                />
                <GameClip
                  src={M + "/plaza.mp4"}
                  poster={M + "/plaza-poster.webp"}
                  alt="Playing on the Eskinita map."
                />
              </div>
              <p>
                I assembled the levels from my own work and licensed assets.
              </p>
              <ThemeTrack
                src="/sound/tumbang-theme.mp3"
                label="the menu theme"
                note="The menu music from the original Godot version."
              />
            </details>
          </div>
          <section className="game-finale" aria-labelledby="result">
            <div className="game-pair">
              <div>
                <p className="game-label">Gear Up NCR 2026</p>
                <h2 id="result">Grand Champion</h2>
                <p>
                  I presented the game at Gear Up NCR. It was selected to
                  represent the region at the national finals.
                </p>
                <Link href="/achievements/gear-up-ncr" className="game-link">
                  Read the competition story →
                </Link>
              </div>
              <figure>
                <Image
                  src={M + "/upm-match.webp"}
                  width={1800}
                  height={818}
                  sizes="(min-width: 900px) 46vw, 94vw"
                  alt="Two players competing in front of the projected game in the UP Manila auditorium."
                />
                <figcaption>Players at the UP Manila tournament</figcaption>
              </figure>
            </div>
            <p>
              Players also tried the game at PC Express’s Intel Gamer Days
              booth, where matches appeared on the LED wall.
            </p>
            <PhotoStrip
              label="Matches at Intel Gamer Days and UP Manila"
              photos={[
                ...SHOWCASE,
                {
                  src: M + "/upm-players.webp",
                  alt: "The players’ table at UP Manila.",
                  caption: "The view from the front row.",
                },
                {
                  src: M + "/upm-demo.webp",
                  alt: "A monitor at the UP Manila tournament.",
                  caption: "The tournament setup.",
                },
                {
                  src: M + "/upm-crowd.webp",
                  alt: "The UP Manila audience.",
                  caption: "Watching the match.",
                },
              ]}
            />
          </section>
          <section id="links" className="game-links" aria-label="Watch or play">
            <p>
              The clips show the original Godot build. I later worked on a Unity
              version.
            </p>
            <div>
              <Ext href={p.links!.download!}>Download the build</Ext>
              <Ext href={p.links!.trailer!}>Trailer</Ext>
              <Ext href={p.links!.gameplay!}>Full match</Ext>
            </div>
          </section>
        </div>
        <ProjectExit slug={p.slug} />
      </main>
    </div>
  );
}

function Plate({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="m-0">
      <div className="border-rule bg-ground-2 relative aspect-[16/9] border">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 640px) 46vw, 100vw"
          className="object-cover"
        />
      </div>
      <figcaption className="u-meta text-ink-3 mt-3 tracking-[0.04em] normal-case">
        {caption}
      </figcaption>
    </figure>
  );
}

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="tp-chip py-2.5 transition-transform hover:-translate-y-0.5"
    >
      {children} ↗
    </a>
  );
}

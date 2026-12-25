import { pageMetadata } from "@/content/metadata";
import { ProjectExit } from "@/components/scenes/Story";
import ProjectHero from "@/components/work/ProjectHero";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { daruma } from "@/app/fonts";
import Nav from "@/components/chrome/Nav";
import WorldSync from "@/components/chrome/WorldSync";
import ContactEvidence from "@/components/figures/ContactEvidence";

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
    src: `${M}/event-stage.webp`,
    alt: "The BH Studios team on stage with the Tumbang Preso menu behind them.",
    caption: "The menu on the big screen.",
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
                One player, the <em>taya</em>, guards a tin can inside a chalk
                box. The other three throw slippers at the can. If yours lands
                in the box, you have to dodge the guard to get it back.
              </p>
              <p>
                I had five days to build the competition version in Godot. My
                biggest worry was a hit that counted on one player’s screen and
                missed on another’s.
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
              <p className="game-label">Multiplayer collision tests</p>
              <h2 id="hits">Why did 16 hits go missing?</h2>
              <p>
                I staged 36 contacts to check tags, slipper hits and the reset
                ring. Godot’s overlap callbacks missed 16 of them. The misses
                clustered around certain targets, which made the issue look like
                a character balance problem.
              </p>
              <p>
                I switched to measuring distance on the host. All 36 registered,
                and every player got the same call.
              </p>
            </div>
            <ContactEvidence />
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
                My PC offered four different network addresses. Instead of
                guessing which one to broadcast, I sent the port and let each
                player’s game read the sender’s address from the packet.
              </p>
              <p>
                For friends on different networks, I ran dedicated lobbies on a
                Linux server in Singapore. Players joined with a code.
              </p>
            </div>
          </section>
          <div className="game-notes">
            <details>
              <summary>Try the network setup</summary>
              <NetworkFigure />
            </details>
            <details>
              <summary>Game balance, maps and sound</summary>
              <p>
                Each player gets one 90-second round as the guard. Knocking down
                the can earns 100 points. Players choose a character, a can and
                a slipper.
              </p>
              <p>
                The four can models differed in collider radius by 32%. I based
                the scoring window on the visible STANCE stat so a player could
                tell what would affect a hit.
              </p>
              <div className="game-gallery">
                <Plate
                  src={M + "/original/setup-capture.webp"}
                  alt="Character selection and three stats."
                  caption="Each pick changes how you play."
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
                  BH Studios won the regional challenge and was selected to
                  represent NCR at the national finals. I built the game and
                  presented it to the judges. Paul Andrei Recio, Clarence
                  Pagaduan, Harry Gomez and Hans Xavier Lao handled the work
                  outside the code.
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
              PC Express put the game on four computers and an LED wall at Intel
              Gamer Days. I got to watch which controls people could figure out
              in their first round.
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
              These clips show the Godot version that won. I later rewrote the
              game in Unity.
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

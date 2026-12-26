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
    src: `${M}/event-wall.webp`,
    alt: "The game running on a large LED wall with a crowd watching.",
    caption: "The game on the LED wall.",
  },
  {
    src: `${M}/event-crowd.webp`,
    alt: "A seated audience watching a presentation about the game.",
    caption: "The audience at Intel Gamer Days.",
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
              <h2 id="street-rules">The rules of Tumbang Preso</h2>
              <p>
                The <em>taya</em> guards a tin can. The other players throw
                slippers to knock it down, then try to get their slippers back
                without getting tagged.
              </p>
              <p>
                In solo play, bots take the other three spots. Online, four
                people can join the same match.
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
              <h2 id="hits">The hit between frames</h2>
              <p>
                A fast slipper can cross the can between two physics checks. The
                dots mark where the game would check for contact. The line shows
                the whole throw.
              </p>
              <p>
                Throw at 30 Hz, then repeat at 20 Hz without changing your aim.
                The same shot can register a hit at one rate and a miss at the
                other.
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
                One player hosts the match. If the host uses both Wi-Fi and a
                VPN, the same PC can show two different addresses.
              </p>
              <p>
                A friend on the same Wi-Fi needs the local address. The VPN
                address only works for players connected to that VPN.
              </p>
            </div>
          </section>
          <div className="game-notes">
            <details>
              <summary>Compare network addresses</summary>
              <NetworkFigure />
            </details>
            <details>
              <summary>Characters, maps and sound</summary>
              <p>
                Before each match, players pick a character, a can and a
                slipper.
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
                  caption="Guarding the can."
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
                I built the maps with a mix of original and licensed assets.
              </p>
              <ThemeTrack
                src="/sound/tumbang-theme.mp3"
                label="the menu theme"
                note="Original Godot build"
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
                  Gear Up NCR results →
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
              At Intel Gamer Days, visitors played at the PC Express booth while
              the crowd watched on the LED wall.
            </p>
            <PhotoStrip
              label="Matches at Intel Gamer Days and UP Manila"
              photos={[
                ...SHOWCASE,
                {
                  src: M + "/upm-players.webp",
                  alt: "The players’ table at UP Manila.",
                  caption: "The players’ table at UP Manila.",
                },
                {
                  src: M + "/upm-demo.webp",
                  alt: "A monitor at the UP Manila tournament.",
                  caption: "A tournament station at UP Manila.",
                },
                {
                  src: M + "/upm-crowd.webp",
                  alt: "The UP Manila audience.",
                  caption: "The audience at UP Manila.",
                },
              ]}
            />
          </section>
          <section id="links" className="game-links" aria-label="Watch or play">
            <p>
              The footage shows the Godot version. I later worked on a Unity
              build.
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

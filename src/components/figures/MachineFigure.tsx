"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";

/* ===========================================================================
 * THE MACHINE.
 *
 * The one project on this site that can simply be handed over, so the page is
 * built around it rather than around prose about it.
 *
 * It stays an <iframe>. The Emscripten glue expects a global `Module`, grabs
 * the keyboard, and ships its own styles; a separate document keeps all three
 * off the portfolio. Nothing is fetched until somebody
 * asks, which is also why the emulator never starts making noise on its own.
 * ======================================================================== */

export default function MachineFigure() {
  const [started, setStarted] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const launch = useRef<HTMLButtonElement>(null);
  // Match the actual shell as it changes between game, keypad and debugger views.
  useEffect(() => {
    const iframe = frame.current;
    if (!started || !iframe) return;
    let detach: (() => void) | undefined;
    const viewport = iframe.parentElement;
    const listen = () => {
      detach?.();
      const game =
        iframe.contentDocument?.querySelector<HTMLElement>(".arcade-site");
      if (!game) return;
      iframe.focus({ preventScroll: true });
      const fit = () => {
        const height = Math.ceil(game.getBoundingClientRect().height);
        if (height > 0)
          viewport?.style.setProperty("--arcade-height", height + "px");
      };
      const resize = new ResizeObserver(fit);
      resize.observe(game);
      // WebKit can defer resize delivery while the WebGL canvas is drawing.
      // Measure on the same turn as a cartridge, keyboard pad or mode change.
      game.addEventListener("click", fit);
      game.addEventListener("toggle", fit, true);
      detach = () => {
        resize.disconnect();
        game.removeEventListener("click", fit);
        game.removeEventListener("toggle", fit, true);
      };
      fit();
    };
    listen();
    iframe.addEventListener("load", listen);
    return () => {
      iframe.removeEventListener("load", listen);
      detach?.();
      viewport?.style.removeProperty("--arcade-height");
    };
  }, [started]);
  const poster = {
    alt: "",
    sizes: "(max-width: 700px) 100vw, (min-width: 1408px) 1344px, 98vw",
    fill: true,
  } as const;
  const { props: desktop } = getImageProps({
    ...poster,
    src: "/work/chip8/cartridges.webp",
  });
  const { props: handheld } = getImageProps({
    ...poster,
    src: "/work/chip8/handheld.webp",
  });

  return (
    <figure
      className="machine-console border-rule bg-ground-2 my-12 border"
      data-running={started}
    >
      <div className="machine-links border-rule flex items-center justify-between border-b px-4 text-sm">
        <a
          href="/chip8/index.html"
          className="text-accent inline-flex min-h-12 items-center"
        >
          Open the full emulator ↗
        </a>
        {started && (
          <button
            className="text-ink min-h-12 pl-3"
            onClick={() => {
              setStarted(false);
              requestAnimationFrame(() =>
                launch.current?.focus({ preventScroll: true }),
              );
            }}
          >
            Close emulator
          </button>
        )}
      </div>
      <div className="machine-viewport relative overflow-hidden">
        {started ? (
          <iframe
            ref={frame}
            src="/chip8/index.html?embed=1"
            title="CHIP-8 emulator and debugger"
            className="block h-full w-full"
            // Same origin, but it has no reason to navigate, submit anything,
            // or reach for a payment API.
            sandbox="allow-scripts allow-same-origin"
          />
        ) : (
          <button
            type="button"
            ref={launch}
            onClick={() => setStarted(true)}
            className="machine-boot group relative flex h-full w-full flex-col items-center justify-end gap-4"
          >
            <picture>
              <source
                media="(max-width: 700px)"
                srcSet={handheld.srcSet}
                sizes="100vw"
              />
              <img {...desktop} alt="" className="object-cover object-top" />
            </picture>
            <span className="u-meta border-accent text-accent group-hover:bg-accent group-hover:text-accent-ink relative border px-4 py-2 transition-colors">
              Play Brix
            </span>
            <span className="machine-boot-note text-ink relative max-w-sm px-6 text-center text-[0.8125rem] leading-relaxed">
              Hold either side of the screen or use the arrow keys.
            </span>
          </button>
        )}
      </div>

      <figcaption>
        <details className="machine-help">
          <summary>Controls and shortcuts</summary>

          <div className="control-guide">
            <p>
              Tap a cartridge to change programs. On a phone, use the controls
              below the screen or open the 16-key pad.
            </p>
            <dl>
              {[
                ["Brix and Catch", "← / → or A / D"],
                ["Pong, player 1", "1 / Q"],
                ["Pong, player 2", "4 / R"],
                ["Pause or resume", "Space"],
                ["Step one instruction", "N"],
                ["Toggle debugger", "H"],
                ["Restart program", "Backspace"],
                ["Change clock speed", "[ / ]"],
                ["Compatibility switches", "F1 – F5"],
                ["Leave game controls", "Tab"],
              ].map(([action, key]) => (
                <div key={action}>
                  <dt>{action}</dt>
                  <dd>
                    <kbd>{key}</kbd>
                  </dd>
                </div>
              ))}
            </dl>
            <p>
              Click the screen to play with a keyboard. The virtual keypad maps
              to these four rows.
            </p>
            <div className="key-map" aria-label="Keypad mapping">
              {["1234", "QWER", "ASDF", "ZXCV"].map((row) => (
                <span key={row}>
                  {[...row].map((key) => (
                    <kbd key={key}>{key}</kbd>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </details>
      </figcaption>
    </figure>
  );
}

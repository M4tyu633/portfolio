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
              Boot the machine
            </span>
            <span className="machine-boot-note text-ink relative max-w-sm px-6 text-center text-[0.8125rem] leading-relaxed">
              Play Brix or step through the code.
            </span>
          </button>
        )}
      </div>

      <figcaption>
        <details className="machine-help">
          <summary>Controls and shortcuts</summary>
          <div className="border-rule text-ink-3 border-t px-4 py-3 text-[0.8125rem] leading-relaxed [@media(pointer:fine)]:hidden">
            Choose 16-key pad to see every key. Brix and Catch move with{" "}
            <Key>A</Key> and <Key>D</Key>; Pong is <Key>1</Key>/<Key>Q</Key> and{" "}
            <Key>4</Key>/<Key>R</Key>. Choose a cartridge to switch games.{" "}
            <em>Inspect machine</em> opens the live Code and Registers views.
          </div>

          <div className="border-rule text-ink-3 border-t px-4 py-3 text-[0.8125rem] leading-relaxed [@media(pointer:coarse)]:hidden">
            Click the screen to use your keyboard. The 16-key pad maps to{" "}
            <Key>1 2 3 4</Key> <Key>Q W E R</Key> <Key>A S D F</Key>{" "}
            <Key>Z X C V</Key>. Brix and Catch move with <Key>A</Key> and{" "}
            <Key>D</Key>; Pong is <Key>1</Key>/<Key>Q</Key> and <Key>4</Key>/
            <Key>R</Key>. <Key>Space</Key> pauses, <Key>N</Key> steps one
            instruction, <Key>Tab</Key> leaves the game, <Key>Backspace</Key>{" "}
            resets, <Key>[</Key> and <Key>]</Key> change the clock speed and{" "}
            <Key>F1</Key> to <Key>F5</Key> switch the hardware quirks.{" "}
            <Key>H</Key> opens and closes the debugger.
          </div>
        </details>
      </figcaption>
    </figure>
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="border-rule bg-ground text-ink border px-1.5 py-0.5 font-mono text-[0.72rem]">
      {children}
    </kbd>
  );
}

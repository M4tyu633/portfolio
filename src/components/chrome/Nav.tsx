"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import SoundToggle from "./SoundToggle";
import { nav, contact } from "@/content/site";
import { Monogram, Arrow } from "@/components/ui/Signal";

export default function Nav({
  tick,
  overlay,
}: {
  tick?: { n: string; title: string };
  overlay?: boolean;
}) {
  const route = usePathname();
  const pathname = route.startsWith("/achievements")
    ? route.replace("/achievements", "/awards")
    : route;
  const header = useRef<HTMLElement>(null);
  // Keep #top at the start of the document. Only the bar returns on an upward scroll.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const phone = window.matchMedia("(max-width:900px)");
    let last = Math.max(0, window.scrollY),
      travel = 0;
    const follow = () => {
      const y = Math.max(0, window.scrollY);
      const dy = y - last;
      last = y;
      if (!phone.matches || y === 0) {
        delete el.dataset.dock;
        travel = 0;
        return;
      }
      if (!el.dataset.dock && y < 116) return;
      if (!el.dataset.dock) el.dataset.dock = "away";
      travel = dy * travel < 0 ? dy : travel + dy;
      if (travel < -32 && el.dataset.dock !== "back") el.dataset.dock = "back";
      if (
        travel > 20 &&
        el.dataset.dock !== "away" &&
        !el.querySelector(".ml-open")
      )
        el.dataset.dock = "away";
    };
    const bind = () => {
      window.removeEventListener("scroll", follow);
      follow();
      if (phone.matches)
        window.addEventListener("scroll", follow, { passive: true });
    };
    bind();
    phone.addEventListener("change", bind);
    return () => {
      window.removeEventListener("scroll", follow);
      phone.removeEventListener("change", bind);
    };
  }, [route]);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const outside = (event: Event) => {
      if (
        event.target instanceof Node &&
        !panel.current?.contains(event.target) &&
        !button.current?.contains(event.target)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    panel.current?.querySelector("a")?.focus({ preventScroll: true });
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  return (
    <header
      id="top"
      ref={header}
      className={[
        "ml-top",
        pathname === "/" ||
        /^\/(work|experience|about)(\/|$)/.test(pathname) ||
        route === "/awards" ||
        route === "/achievements"
          ? "ml-on-sky"
          : overlay
            ? "ml-overlay"
            : "",
      ].join(" ")}
    >
      <nav className="ml-bar ml-wrap" aria-label="Main">
        <Link
          className="ml-logo"
          href="/"
          aria-label="Matthew Labrador, home"
          onClick={() => setOpen(false)}
        >
          <Monogram />
          {tick && <span className="sr-only">{tick.title}</span>}
        </Link>
        <div
          id="ml-nav"
          ref={panel}
          className={open ? "ml-navlinks ml-open" : "ml-navlinks"}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              prefetch={false}
              href={item.href}
              aria-current={
                pathname === item.href
                  ? "page"
                  : pathname.startsWith(item.href + "/")
                    ? "location"
                    : undefined
              }
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            className="ml-mobile-cv"
            href={contact.resume}
            download
            onClick={() => setOpen(false)}
          >
            Résumé <Arrow icon="download" />
          </a>
        </div>
        <div className="ml-utilities">
          <SoundToggle />
          <a className="ml-get" href="#contact" onClick={() => setOpen(false)}>
            Get in touch <Arrow />
          </a>
          <button
            ref={button}
            className="ml-menu"
            aria-controls="ml-nav"
            aria-expanded={open}
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}

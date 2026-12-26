"use client";

import { useState } from "react";

// Illustrative network addresses for the LAN discovery example.

const INTERFACES = [
  {
    prefix: "192.168.1.x",
    name: "LAN card",
    verdict: "Players on the same local network can connect here.",
    ok: false,
  },
  {
    prefix: "25.x.x.x",
    name: "Hamachi adapter",
    verdict: "Only players on the same Hamachi network can connect here.",
    ok: false,
  },
  {
    prefix: "26.x.x.x",
    name: "Radmin adapter",
    verdict: "In this example, the virtual adapter is inactive.",
    ok: false,
  },
  {
    prefix: "169.254.x.x",
    name: "Link-local",
    verdict: "This address only works on the local link.",
    ok: false,
  },
];

export default function NetworkFigure() {
  const [selected, setSelected] = useState(0);
  const chosen = INTERFACES[selected];

  return (
    <figure className="border-rule bg-ground-2 my-12 border">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        {/* -------- the candidates -------- */}
        <div className="border-rule border-b p-4 sm:p-5 lg:border-r lg:border-b-0">
          <h3 className="u-meta text-ink-3">
            Which address can a player reach?
          </h3>
          <p className="text-ink-3 mt-2 text-[0.8125rem] leading-relaxed">
            Choose an interface on this sample host.
          </p>

          <ul
            className="mt-4 space-y-px"
            role="listbox"
            aria-label="Network addresses on the host"
          >
            {INTERFACES.map((iface, i) => (
              <li key={iface.prefix}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected === i}
                  onClick={() => setSelected(i)}
                  className={`flex w-full items-baseline gap-3 border px-3 py-2.5 text-left transition-colors ${
                    selected === i
                      ? "border-focus bg-ground"
                      : "hover:bg-ground border-transparent"
                  }`}
                >
                  <span
                    aria-hidden
                    className="font-mono text-xs"
                    style={{
                      color:
                        selected === i ? "var(--w-focus)" : "var(--w-ink-3)",
                    }}
                  >
                    {selected === i ? "▸" : "·"}
                  </span>
                  <span className="font-mono text-sm">{iface.prefix}</span>
                  <span className="u-meta text-ink-3 ml-auto tracking-[0.04em] normal-case">
                    {iface.name}
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <p
            aria-live="polite"
            className="border-rule text-ink-2 mt-4 border-t pt-4 text-[0.875rem] leading-relaxed"
          >
            <span className="u-meta text-focus mr-2">Reachability</span>
            {chosen.verdict}
          </p>
        </div>

        {/* -------- what the beacon actually carries -------- */}
        <div className="p-4 sm:p-5">
          <h3 className="u-meta text-ink-3">Finding a game on the LAN</h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="border-accent bg-ground border px-3 py-2.5 font-mono text-sm">
              {"{ port: 8910 }"}
            </div>
            <p className="text-ink-2 text-[0.875rem] leading-relaxed">
              A host can broadcast its game port. The receiving device gets the
              source address from the packet and can use it to join.
            </p>
          </div>

          <hr className="u-rule my-5" />

          <h3 className="u-meta text-ink-3">
            Playing across different networks
          </h3>
          <pre className="text-ink-2 mt-3 overflow-x-auto font-mono text-xs leading-[1.7]">
            {`traceroute
  1   192.168.1.1     the router
  2   100.64.0.1      carrier-grade NAT
  3   ...`}
          </pre>
          <p className="text-ink-2 mt-3 text-[0.875rem] leading-relaxed">
            Here the router sits behind another layer of address translation.
            Forwarding a port on the home router alone won’t make the game
            reachable over the internet.
          </p>

          <div className="border-rule bg-ground mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border px-3 py-2.5">
            <span className="u-meta text-accent">Dedicated server</span>
            <span className="text-ink-2 text-[0.875rem]">
              Players on different networks can connect to a common server with
              a public address.
            </span>
          </div>
        </div>
      </div>

      <figcaption className="border-rule text-ink-3 border-t px-4 py-3 text-[0.8125rem] leading-relaxed">
        Example addresses and route for a multiplayer session.
      </figcaption>
    </figure>
  );
}

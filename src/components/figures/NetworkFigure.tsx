"use client";

import { useState } from "react";

/* ===========================================================================
 * A HOST CANNOT RELIABLY KNOW ITS OWN ADDRESS.
 *
 * Four candidate interfaces, offered in no promised order, and only one of them
 * is the answer. Select one to see what shipping it in the beacon payload would
 * have done.
 *
 * Addresses are written as prefixes rather than as invented full addresses. The
 * prefix is the fact (25.x is Hamachi, 169.254.x is a self-assigned failure);
 * the host part would be made up. `100.64.0.1` is the exception and is written
 * in full because it is the measured second hop on his own connection, and it
 * is the whole reason there is a machine in Singapore.
 * ======================================================================== */

const INTERFACES = [
  {
    prefix: "192.168.1.x",
    name: "LAN card",
    verdict:
      "Works for players on the same network. Anyone else gets an address they can’t reach.",
    ok: false,
  },
  {
    prefix: "25.x.x.x",
    name: "Hamachi adapter",
    verdict:
      "Works for players already on the same Hamachi network, which rules out anyone who just downloaded the game.",
    ok: false,
  },
  {
    prefix: "26.x.x.x",
    name: "Radmin adapter",
    verdict:
      "Installed but inactive. It looks like a working address in the list and leads nowhere.",
    ok: false,
  },
  {
    prefix: "169.254.x.x",
    name: "Link-local",
    verdict:
      "The computer assigned itself this address after failing to get a real one. It still appears in the list beside the ones that work.",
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
          <h3 className="u-meta text-ink-3">Ask the host for its address</h3>
          <p className="text-ink-3 mt-2 text-[0.8125rem] leading-relaxed">
            It offers all four, in no promised order.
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
            <span className="u-meta text-focus mr-2">
              If the host sent this one
            </span>
            {chosen.verdict}
          </p>
        </div>

        {/* -------- what the beacon actually carries -------- */}
        <div className="p-4 sm:p-5">
          <h3 className="u-meta text-ink-3">So the host sends only its port</h3>

          <div className="mt-4 grid gap-3 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="border-accent bg-ground border px-3 py-2.5 font-mono text-sm">
              {"{ port: 8910 }"}
            </div>
            <p className="text-ink-2 text-[0.875rem] leading-relaxed">
              Every packet already includes the address it came from. The other
              player’s game reads the host’s address there, so the host never
              has to choose one.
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
            A second hop in <code className="font-mono">100.64.0.0/10</code>{" "}
            means my internet provider shares one public address among many
            customers. Port forwarding on a home router can’t let players in
            from outside, so I needed a server with its own public address.
          </p>

          <div className="border-rule bg-ground mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1 border px-3 py-2.5">
            <span className="u-meta text-accent">Singapore VPS</span>
            <span className="text-ink-2 text-[0.875rem]">
              Runs the dedicated lobbies. A small UDP service handles join codes
              on a separate port from the matches.
            </span>
          </div>
        </div>
      </div>

      <figcaption className="border-rule text-ink-3 border-t px-4 py-3 text-[0.8125rem] leading-relaxed">
        Addresses are shortened to their network ranges. The second hop is the
        one I measured on my own connection.
      </figcaption>
    </figure>
  );
}

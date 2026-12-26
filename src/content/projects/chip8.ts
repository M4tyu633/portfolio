import type { Project } from "../types";

/* ===========================================================================
 * 04 · CHIP-8
 *
 * The one project on the site that can simply be handed to the visitor. The
 * page is built around the running machine rather than around prose about it,
 * and the WebAssembly is not fetched until someone asks for it.
 * ======================================================================== */

export const chip8: Project = {
  n: "04",
  slug: "chip-8-emulator",
  title: "CHIP-8 Emulator",
  category: "Systems / Emulation",
  year: "2026",
  world: "chip8",
  display: "mono",
  oneLiner:
    "A CHIP-8 interpreter written in C++ with a browser debugger, 106 assertions and six original ROMs. Play a game, then step through it.",
  did: "Core, debugger, web build, six ROMs.",
  outcome: "106 assertions · runs in this browser",
  media: {
    // A capture of the deployed debugger, mid-frame, running Brix.
    src: "/work/chip8/cartridges.webp",
    alt: "The actual redesigned CHIP-8 micro arcade running Brix with the debugger tucked away.",
  },
  built: [
    "C++17",
    "Raylib",
    "CMake",
    "Emscripten",
    "WebAssembly",
    "CHIP-8 assembly",
  ],
  links: {
    demo: "/chip8/index.html",
  },
  facts: [
    { label: "Language", value: "C++17, no dependencies in the core" },
    { label: "Front end", value: "Raylib, doubling as a debugger" },
    { label: "Tests", value: "106 assertions over the core" },
    { label: "Web build", value: "Emscripten to WebAssembly" },
    { label: "ROMs", value: "Six, all written for this project" },
    { label: "Licence", value: "MIT" },
  ],

  home: {
    headline: "I wanted to understand an emulator, so I wrote one.",
    body: "An emulator for a 1970s virtual computer, written from scratch in C++, with a debugger that shows every register and instruction as the program executes. It is running below.",
    coda: "It runs in this browser. Thirty-five instructions, 4 KB of memory, and a 64 by 32 display.",
  },

  lede: "CHIP-8 is a tiny virtual game console from the 1970s. I built it from scratch in C++, wrote six original games for it and compiled it to run in your browser. Play a game, then pause and step through it one instruction at a time to see the machine’s memory and registers change.",

  sections: [
    {
      n: "01",
      heading: "Mapping the 16-key pad",
      blocks: [
        {
          kind: "p",
          text: "The original keypad uses hexadecimal labels. On my keyboard, pressing **A** sends CHIP-8 key **7**. I show both values so you can tell which physical key is down and which value the program received.",
        },
      ],
    },
    {
      n: "02",
      heading: "Testing the CPU without a screen",
      blocks: [
        {
          kind: "p",
          text: "I separated the C++ interpreter from the window and controls. The interface reads the machine state once per frame. The same core runs in automated tests without a GPU or display.",
        },
      ],
    },
    {
      n: "03",
      heading: "Keeping the code in view",
      blocks: [
        {
          kind: "p",
          text: "The debugger used to scroll to the program counter after every frame. At the default speed, 11 instructions can take the program into a subroutine and back in a single frame.",
        },
        {
          kind: "p",
          text: "I track how often each address runs, giving more weight to recent activity. The listing stays near the busiest instructions while the game runs. Pause it and the cursor follows the program counter exactly.",
        },
        {
          kind: "p",
          text: "Registers flash amber on writes. The memory panel shows the eight bytes around **I**, the index register used to locate data such as sprites.",
        },
      ],
    },
    {
      n: "04",
      heading: "Compatibility settings",
      blocks: [
        {
          kind: "p",
          text: "Different CHIP-8 interpreters handled these five instructions differently. I made each behavior switchable. The bundled programs start with the COSMAC VIP settings.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "F1",
              value: "Shift from Vy or shift Vx in place",
            },
            {
              key: "F2",
              value: "Advance I after a load or store",
            },
            {
              key: "F3",
              value: "Clear VF after a bitwise operation",
            },
            {
              key: "F4",
              value: "Wait for the next frame before drawing",
            },
            {
              key: "F5",
              value: "Clip sprites or wrap them at the edge",
            },
          ],
        },
      ],
    },
    {
      n: "05",
      heading: "Cases I tested",
      blocks: [
        {
          kind: "list",
          items: [
            "**Writing to VF.** A register can also hold the carry flag. Writing the flag last keeps the arithmetic result from overwriting it.",
            "**Delayed draws.** If a draw has to wait, the interpreter steps the program counter back so it can retry.",
            "**Held keys.** The wait instruction finishes on release. Holding down one key can’t advance through several prompts.",
            "**Screen edges.** In the default mode the starting position wraps, then pixels beyond the edge are clipped.",
          ],
        },
      ],
    },
    {
      n: "06",
      heading: "The six programs",
      blocks: [
        {
          kind: "p",
          text: "I wrote a small assembler and used it to build all six ROMs. Three are games. The other three let me test one behavior at a time.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "Brix",
              value: "Brick breaker",
            },
            {
              key: "Pong",
              value: "Two-player paddle game",
            },
            {
              key: "Catch",
              value: "Reaction game",
            },
            {
              key: "Bounce",
              value: "Checks motion at the display edges",
            },
            {
              key: "Counter",
              value: "Displays values from 0 to 255 in decimal",
            },
            {
              key: "Keypad",
              value: "Tests how the machine waits for input",
            },
          ],
        },
      ],
    },
  ],
};

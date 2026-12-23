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
    src: "/work/chip8/arcade.webp",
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
      heading: "Playing the games",
      blocks: [
        { kind: "figure", id: "c8-machine" },
        {
          kind: "p",
          text: "The emulator opens on Brix, a brick breaker. **A** and **D** move the paddle and the game library switches ROMs. Pong takes two players, with **1** and **Q** on the left and **4** and **R** on the right. Catch is a reaction game. Bounce, Counter and Keypad are small test programs that exercise specific instructions.",
        },
        {
          kind: "p",
          text: "The debugger stays out of the way until you press **H**, so you can play first and look inside later.",
        },
        {
          kind: "ledger",
          rows: [
            { key: "Space", value: "Pause and resume" },
            { key: "N", value: "Run one instruction while paused" },
            { key: "Backspace", value: "Restart the current ROM" },
            {
              key: "[  ]",
              value: "Change the clock speed, in instructions per frame",
              note: "The default is 11.",
            },
            { key: "F1 – F5", value: "Switch the five hardware quirks" },
          ],
        },
        {
          kind: "aside",
          label: "Why the keypad panel shows two values",
          text: "The original COSMAC VIP had a 16-key pad laid out 1 2 3 C, 4 5 6 D, 7 8 9 E and A 0 B F. I mapped it to the left side of a QWERTY keyboard, so pressing A lights up CHIP-8 key 7. Showing only the CHIP-8 value made it look as if the emulator had read the wrong key. The panel now shows both.",
        },
      ],
    },
    {
      n: "02",
      heading: "Keeping the interpreter separate from the window",
      blocks: [
        {
          kind: "p",
          text: "The interpreter has no platform dependencies and doesn’t know that a window exists. It exposes its state, and the front end reads that state once per frame.",
        },
        {
          kind: "p",
          text: "This lets the tests and a text-only runner build in CI on a machine with no GPU or display libraries.",
        },
      ],
    },
    {
      n: "03",
      heading: "Making the debugger readable",
      blocks: [
        {
          kind: "image",
          src: "/work/chip8/inspection.webp",
          alt: "The emulator in inspection mode, with Brix instructions, registers and memory.",
          caption:
            "Inspect machine opens the running C++ state. Return to game hides it again.",
        },
        {
          kind: "p",
          text: "The panel on the right shows the registers in hex and decimal, and each one flashes amber when it’s written. It also shows the program counter, stack pointer, call stack and both timers. Below them are the eight bytes around **I**, the index register, which usually points to whatever the program needs next, such as a sprite.",
        },
        {
          kind: "p",
          text: "Under the display is a live disassembly. Every CHIP-8 instruction is two bytes long, so the listing can start at any even address without guessing where an instruction begins.",
        },
        {
          kind: "figures",
          caption: "Before and after I changed how the disassembly scrolls.",
          items: [
            {
              value: "110",
              unit: "/139",
              label: "Frames that rewrote all 18 rows in the first version",
              tone: "bad",
            },
            {
              value: "2",
              unit: "/s",
              label: "Maximum moves per second now",
              tone: "good",
            },
            {
              value: "3",
              label: "Moves measured in 15 seconds of play",
              tone: "good",
            },
          ],
        },
        {
          kind: "p",
          text: "My first version followed the program counter. A single frame runs 11 instructions across the main loop, its subroutines and any wait loop, so the listing jumped somewhere new almost every frame and became an unreadable flicker.",
        },
        {
          kind: "p",
          text: "It now settles on the busiest stretch of code, measured with a decaying histogram of executed addresses. Rows that ran recently turn green. When you pause, the listing follows the program counter exactly so you can step with **N**.",
        },
      ],
    },
    {
      n: "04",
      heading: "Supporting five incompatible behaviors",
      blocks: [
        {
          kind: "p",
          text: "Early CHIP-8 programs were written for a particular interpreter, and the popular ones disagreed about details. A ROM that runs perfectly under one set of rules can be unplayable under another. I made the five disputed behaviors switchable with F1 through F5.",
        },
        {
          kind: "ledger",
          rows: [
            {
              key: "F1",
              value: "Shift instructions read Vy or shift Vx in place",
            },
            { key: "F2", value: "Load and store leave I incremented" },
            { key: "F3", value: "Bitwise operations reset VF" },
            { key: "F4", value: "Drawing waits for the next frame" },
            { key: "F5", value: "Sprites clip or wrap at the edge" },
          ],
        },
        {
          kind: "p",
          text: "The defaults match the original COSMAC VIP, which the bundled ROMs expect. Most ROMs written after about 1990 need the first two switched.",
        },
      ],
    },
    {
      n: "05",
      heading: "Four details that are easy to get wrong",
      blocks: [
        {
          kind: "list",
          items: [
            "**VF has to be written last.** VF is a flag and also a regular register. Arithmetic instructions compute the flag, store the result and then write VF. Swapping the last two steps works for 15 of the 16 registers and fails for VF itself.",
            "**A delayed draw has to run again.** By the time a draw is held for the next frame, the program counter has already moved on. The interpreter steps it back so the draw is retried.",
            "**Fx0A finishes when the key is released.** Finishing on the press seems right until someone holds a key down. That one press would satisfy several waits in a row and break any menu that asks for two inputs.",
            "**Sprites wrap at the start and clip at the edge.** The starting position wraps around the screen. A sprite that then runs past the edge is cut off, as it was on the original hardware.",
          ],
        },
        {
          kind: "p",
          text: "Most of the 106 assertions concentrate on these four cases.",
        },
      ],
    },
    {
      n: "06",
      heading: "Writing the six ROMs",
      blocks: [
        {
          kind: "p",
          text: "I wrote every bundled ROM in CHIP-8 assembly, along with a small assembler to build them.",
        },
        {
          kind: "ledger",
          rows: [
            { key: "Brix", value: "Brick breaker" },
            { key: "Pong", value: "Two-player game" },
            { key: "Catch", value: "One-button reaction game" },
            {
              key: "Bounce",
              value: "Moves a ball in time with the display",
              note: "CHIP-8 has no signed comparison, so the ball moves one pixel at a time and checks whether it’s exactly at an edge.",
            },
            {
              key: "Counter",
              value: "Counts from 0 to 255 in decimal",
              note: "The load instruction always starts at V0, so reading the digits back overwrites the counter.",
            },
            {
              key: "Keypad",
              value: "Tests the instruction that waits for a key",
            },
          ],
        },
        {
          kind: "p",
          text: "The web build packs the ROMs into a data file beside the WebAssembly, so the emulator makes no network requests once it has loaded.",
        },
      ],
    },
  ],
};

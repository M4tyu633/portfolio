/* Browser presentation only. All emulator state is read from the C++ bridge. */
const canvas = document.getElementById("canvas");
if (new URLSearchParams(location.search).has("embed"))
  document.body.classList.add("embedded");
const $ = (id) => document.getElementById(id);
const games = [
  {
    name: "Brix",
    hint: "Hold either side of the screen or use <kbd>←</kbd> <kbd>→</kbd> to move.",
    spoken: "Brix. Use left and right arrows or A and D to move the paddle.",
    pad: "move",
  },
  {
    name: "Pong",
    hint: "Player 1: <kbd>1</kbd> <kbd>Q</kbd> &nbsp; Player 2: <kbd>4</kbd> <kbd>R</kbd>",
    spoken: "Pong. Player one uses 1 and Q. Player two uses 4 and R.",
    pad: "pong",
  },
  {
    name: "Catch",
    hint: "Hold either side of the screen or use <kbd>←</kbd> <kbd>→</kbd> to move.",
    spoken: "Catch. Use left and right arrows or A and D to move the bucket.",
    pad: "move",
  },
  {
    name: "Bounce",
    hint: "A bouncing sprite. Sit back, or inspect its instructions.",
    spoken: "Bounce is an automatic animation. No game input is needed.",
    pad: "full",
  },
  {
    name: "Counter",
    hint: "Counting from 0 to 255. Open the debugger to follow along.",
    spoken: "Counter counts automatically from zero to 255.",
    pad: "full",
  },
  {
    name: "Keypad",
    hint: "Press any key on the 16-key pad to display its hex digit.",
    spoken: "Keypad. Use the on-screen sixteen-key pad or the QWERTY keys.",
    pad: "full",
  },
];
let ready = false;
let lastRom = -2;
let lastInspect = false;
let uploaded = null;
let pausedForVisibility = false;
let lastAudioActive = null;
const runnable = [
  ...document.querySelectorAll(
    ".cartridge, .transport-button, .sound-button, .keycap",
  ),
  $("speed-slider"),
  $("rom-input"),
  $("btn-speed-reset"),
];
runnable.forEach((element) => {
  element.disabled = true;
});

function state(field) {
  return ready ? Module._UiState(field) : 0;
}
function command(value, focus = false) {
  if (!ready) return;
  if (value === 0 || value === 3) releaseKeys();
  Module._UiCommand(value);
  update();
  if (focus) canvas.focus({ preventScroll: true });
}
function pad(mode) {
  document
    .querySelectorAll("[data-pad]")
    .forEach((button) =>
      button.setAttribute("aria-pressed", String(button.dataset.pad === mode)),
    );
  document.querySelectorAll(".pad-view").forEach((view) => {
    view.hidden = view.id !== `pad-${mode}`;
  });
}
// Leave the focused button and its text node intact between input events.
function setLabel(id, text) {
  const node = $(id);
  if (node.textContent !== text) node.textContent = text;
}
function update() {
  if (!ready) return;
  const paused = Boolean(state(0));
  const inspect = Boolean(state(1));
  const rom = state(2);
  const speed = state(3);
  const muted = Boolean(state(4));
  const halted = Boolean(state(7));
  const audioActive = !paused && !muted && !halted && !document.hidden;
  if (parent !== window && audioActive !== lastAudioActive) {
    lastAudioActive = audioActive;
    parent.postMessage(
      { type: "portfolio-project-audio", active: audioActive },
      location.origin,
    );
  }
  setLabel("btn-pause", paused ? "▶ Resume" : "Ⅱ Pause");
  $("btn-pause").setAttribute(
    "aria-label",
    paused ? "Resume emulator" : "Pause emulator",
  );
  setLabel("btn-debug", inspect ? "Play view" : "Inspect machine");
  $("btn-debug").setAttribute("aria-pressed", String(inspect));
  if (!inspect && $("frame").dataset.region !== "all") setRegion("all");
  if(inspect && !lastInspect && matchMedia("(max-width: 650px)").matches) setRegion("code");
  $("machine").classList.toggle("inspecting", inspect);
  $("machine").classList.toggle("paused", paused || halted);
  if (inspect) renderReadout();
  $("btn-step").hidden = !inspect;
  setLabel("btn-mute", muted ? "Sound off" : "Sound on");
  $("btn-mute").setAttribute("aria-pressed", String(!muted));
  setLabel("system-status", "SYSTEM READY");
  setLabel(
    "state-indicator",
    halted ? "Halted · restart to recover" : paused ? "Paused" : "Running",
  );
  $("program-counter").textContent =
    `PC ${state(5).toString(16).toUpperCase().padStart(4, "0")}`;
  setLabel("speed-val", `${speed * 60} Hz`);
  if (document.activeElement !== $("speed-slider"))
    $("speed-slider").value = speed;
  document.querySelectorAll("[data-rom]").forEach((button) => {
    const selected = Number(button.dataset.rom) === rom;
    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", String(selected));
  });
  document
    .querySelectorAll(".keycap")
    .forEach((key) =>
      key.classList.toggle(
        "pressed",
        Boolean(state(100 + Number(key.dataset.key))),
      ),
    );
  if (rom !== lastRom || inspect !== lastInspect) {
    const changedGame = rom !== lastRom;
    lastRom = rom;
    lastInspect = inspect;
    const game = games[rom];
    canvas.classList.toggle("steer", !inspect && game?.pad === "move");
    $("game-title").textContent = game
      ? game.name
      : uploaded?.name || "Your ROM";
    $("game-instructions").innerHTML = inspect ? "Pause, then use Step to run one instruction at a time." : game
      ? game.hint
      : "A local ROM. Controls depend on the program; use the 16-key pad.";
    canvas.setAttribute(
      "aria-label",
      `${game ? game.spoken : "Your uploaded CHIP-8 program."} Space pauses. H opens the debugger. Tab leaves the game.`,
    );
    if(changedGame) pad(game?.pad || "full");
  }
}

const hex = (n, digits) => n.toString(16).toUpperCase().padStart(digits, "0");
function renderReadout() {
  const target = $("readout"),
    region = $("frame").dataset.region;
  const disassembly = region === "code";
  target.hidden = !disassembly && region !== "registers";
  if (target.hidden) return;
  const pc = state(5);
  const values = disassembly
    ? Array.from({ length: 9 }, (_, i) => {
        const addr = Math.min(Math.max(0, pc - 4), 4096 - 18) + i * 2;
        return [
          hex(addr, 4),
          Module.UTF8ToString(Module._UiInstruction(addr)),
          addr === pc,
        ];
      })
    : [
        ["PC", hex(pc, 4)],
        ["I", hex(state(6), 4)],
        ["SP", hex(state(8), 2)],
        ["DT", hex(state(9), 2)],
        ["ST", hex(state(10), 2)],
        ...Array.from({ length: 16 }, (_, i) => [
          "V" + hex(i, 1),
          hex(state(200 + i), 2),
        ]),
      ];
  if (target.dataset.view !== region) {
    target.dataset.view = region;
    target.replaceChildren(
      ...values.map(() => {
        const row = document.createElement("div");
        row.append(document.createElement("b"), document.createElement("span"));
        return row;
      }),
    );
  }
  values.forEach(([label, value, active], i) => {
    const row = target.children[i];
    if (row.firstChild.textContent !== label)
      row.firstChild.textContent = label;
    if (row.lastChild.textContent !== value) row.lastChild.textContent = value;
    row.classList.toggle("current", Boolean(active));
  });
}
function setRegion(region) {
  $("frame").dataset.region = region;
  renderReadout();
  document
    .querySelectorAll(".debug-views button")
    .forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.region === region),
      ),
    );
}
document
  .querySelectorAll(".debug-views button")
  .forEach((button) =>
    button.addEventListener("click", () => setRegion(button.dataset.region)),
  );
var Module = {
  canvas,
  preRun: [],
  postRun: [
    function () {
      ready = true;
      document.title = "CHIP-8 · The Micro Arcade — Matthew Labrador";
      $("loading").classList.add("done");
      runnable.forEach((element) => {
        element.disabled = false;
      });
      document.querySelectorAll(".keycap").forEach((element) => {
        element.disabled = false;
      });
      update();
    },
  ],
  print: (text) => console.log(text),
  printErr: (text) => console.error(text),
  onAbort: () => {
    ready = false;
    $("loading").classList.remove("done");
    $("loading").querySelector("strong").textContent =
      "The machine couldn’t start.";
    $("loading").querySelector("span:last-child").textContent =
      "Reload the page to try again. Your browser needs WebAssembly and WebGL.";
    setLabel("system-status", "STARTUP FAILED");
  },
};

document.querySelectorAll("[data-rom]").forEach((button) =>
  button.addEventListener("click", () => {
    releaseKeys();
    command(100 + Number(button.dataset.rom));
    $("file-status").textContent = "";
  }),
);
$("btn-pause").addEventListener("click", () => command(0));
$("btn-debug").addEventListener("click", () => command(3));
$("btn-step").addEventListener("click", () => command(5));
$("btn-mute").addEventListener("click", () => command(4));
$("btn-reset").addEventListener("click", restart);
$("speed-slider").addEventListener("input", (event) =>
  command(1000 + Number(event.target.value)),
);
$("btn-speed-reset").addEventListener("click", () => {
  command(1011);
  $("speed-slider").value = 11;
});
$("btn-crt").addEventListener("click", () => {
  const enabled = $("frame").classList.toggle("scanlines");
  $("btn-crt").setAttribute("aria-pressed", String(enabled));
  $("btn-crt").textContent = enabled ? "Scanlines on" : "Scanlines off";
});

function loadBytes(bytes, name) {
  const nameBytes = new TextEncoder().encode(name);
  const dataPointer = Module._malloc(bytes.length);
  const namePointer = Module._malloc(nameBytes.length + 1);
  try {
    Module.HEAPU8.set(bytes, dataPointer);
    Module.HEAPU8.set(nameBytes, namePointer);
    Module.HEAPU8[namePointer + nameBytes.length] = 0;
    Module._LoadRomFromMemory(dataPointer, bytes.length, namePointer);
  } finally {
    Module._free(dataPointer);
    Module._free(namePointer);
  }
  lastRom = -2;
  update();
}
function restart() {
  if (!ready) return;
  releaseKeys();
  if (state(2) === -1 && uploaded) loadBytes(uploaded.bytes, uploaded.name);
  else command(2);
}
$("rom-input").addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file || !ready) return;
  if (file.size < 1 || file.size > 3584) {
    $("file-status").textContent =
      "Choose a classic CHIP-8 ROM between 1 and 3,584 bytes.";
    event.target.value = "";
    return;
  }
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    uploaded = { bytes, name: file.name };
    loadBytes(bytes, file.name);
    $("file-status").textContent =
      `${file.name} loaded locally. Nothing was uploaded.`;
  } catch {
    $("file-status").textContent =
      "That file could not be opened. Try another CHIP-8 ROM.";
  }
  event.target.value = "";
});

const hexKeys = [1, 2, 3, 12, 4, 5, 6, 13, 7, 8, 9, 14, 10, 0, 11, 15];
const physicalKeys = [
  "1",
  "2",
  "3",
  "4",
  "Q",
  "W",
  "E",
  "R",
  "A",
  "S",
  "D",
  "F",
  "Z",
  "X",
  "C",
  "V",
];
hexKeys.forEach((value, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "keycap";
  button.dataset.key = value;
  button.setAttribute(
    "aria-label",
    `CHIP-8 key ${value.toString(16).toUpperCase()}, keyboard ${physicalKeys[index]}`,
  );
  button.innerHTML = `${value.toString(16).toUpperCase()}<small>${physicalKeys[index]}</small>`;
  button.disabled = !ready;
  $("pad-full").append(button);
});
// Send left and right to the same two CHIP-8 keys as the physical pad.
const directions = { ArrowLeft: 7, ArrowRight: 9, KeyA: 7, KeyD: 9 };
const holds = new Map();
function steer(source, key) {
  const previous = holds.get(source);
  if (previous === key || !ready) return;
  if (key == null) holds.delete(source);
  else holds.set(source, key);
  for (const value of [7, 9]) {
    const down = Array.from(holds.values()).includes(value);
    if (value === previous || value === key) Module._UiKey(value, Number(down));
  }
}
function inPlay() {
  return ready && games[state(2)]?.pad === "move" && !state(1) && !state(0) && !state(7);
}
function steerFromScreen(event) {
  const rect = canvas.getBoundingClientRect();
  steer(event.pointerId, event.clientX < rect.left + rect.width / 2 ? 7 : 9);
}
canvas.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || !inPlay()) return;
  canvas.focus({ preventScroll: true });
  canvas.setPointerCapture(event.pointerId);
  steerFromScreen(event);
});
canvas.addEventListener("pointermove", (event) => {
  if (holds.has(event.pointerId)) steerFromScreen(event);
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"])
  canvas.addEventListener(type, (event) => steer(event.pointerId, undefined));

function releaseKeys() {
  holds.clear();
  if (!ready) return;
  for (let value = 0; value < 16; value++) Module._UiKey(value, 0);
  document
    .querySelectorAll(".keycap")
    .forEach((button) => button.classList.remove("pressed"));
}
document.querySelectorAll(".keycap").forEach((button) => {
  const key = Number(button.dataset.key);
  const release = () => {
    if (ready) Module._UiKey(key, 0);
    button.classList.remove("pressed");
  };
  button.addEventListener("pointerdown", (event) => {
    if (!ready) return;
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    Module._UiKey(key, 1);
    button.classList.add("pressed");
  });
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("lostpointercapture", release);
  button.addEventListener("keydown", (event) => {
    if (!ready || ![" ", "Enter"].includes(event.key)) return;
    event.preventDefault();
    Module._UiKey(key, 1);
    button.classList.add("pressed");
  });
  button.addEventListener("keyup", (event) => {
    if ([" ", "Enter"].includes(event.key)) {
      event.preventDefault();
      release();
    }
  });
  button.addEventListener("blur", release);
});
document.querySelectorAll("[data-pad]").forEach((button) =>
  button.addEventListener("click", () => {
    releaseKeys();
    pad(button.dataset.pad);
  }),
);

// Raylib listens on window. UI keyboard events must not also drive the game.
for (const eventName of ["keydown", "keyup"]) {
  document.addEventListener(eventName, (event) => {
    const direction = directions[event.code];
    if (eventName === "keyup" && holds.has(event.code)) {
      event.stopPropagation();
      steer(event.code, undefined);
      return;
    }
    if (direction && eventName === "keydown" && !event.altKey && !event.ctrlKey &&
        !event.metaKey && !event.target.closest("input, select, textarea, [contenteditable]") && inPlay()) {
      event.stopPropagation();
      event.preventDefault();
      if (!event.repeat) steer(event.code, direction);
      return;
    }
    if (event.target !== canvas) {
      event.stopPropagation();
      return;
    }
    if (event.key === "Tab" || event.key === "Escape") {
      event.stopPropagation();
      if (eventName === "keydown") {
        event.preventDefault();
        const prev =
          document.querySelector(
            ".inspecting .debug-views button:last-child",
          ) || $("rom-input");
        const target =
          event.key === "Tab" && event.shiftKey ? prev : $("btn-pause");
        target.focus();
      }
      releaseKeys();
      return;
    }
    if ([" ", "Backspace", "F1", "F2", "F3", "F4", "F5"].includes(event.key))
      event.preventDefault();
    if (event.key === "Backspace") {
      event.stopPropagation();
      if (eventName === "keydown" && !event.repeat) restart();
    }
  });
}
canvas.addEventListener("click", () => canvas.focus({ preventScroll: true }));
canvas.addEventListener("blur", releaseKeys);
window.addEventListener("blur", releaseKeys);
document.addEventListener("visibilitychange", () => {
  releaseKeys();
  if (!ready) return;
  if (document.hidden) {
    pausedForVisibility = !state(0);
    if (pausedForVisibility) command(0);
  } else if (pausedForVisibility) {
    pausedForVisibility = false;
    if (state(0)) command(0);
  }
});
setInterval(() => {
  if (!document.hidden) update();
}, 120);

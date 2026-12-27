// A few software compositors repaint the entire skyline for every drifting
// cloud. Give those displays a small animated strip above the original bridge.
export function followTrain(city: HTMLElement) {
  const controlsRoot = city.closest<HTMLElement>("#manila");
  const canvas = city.querySelector("canvas");
  const car = city.querySelector<HTMLImageElement>(".ml-train img");
  const trains = city.querySelectorAll<HTMLElement>(".ml-train");
  if (
    !controlsRoot ||
    !canvas ||
    !car ||
    !trains.length ||
    !("IntersectionObserver" in window)
  )
    return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const { width, height } = canvas;
  const gap = (width * 0.37731 * 3.7) / 2;
  const speed = gap / 12500;
  let frame = 0,
    last = 0,
    start = 0,
    samples = 0,
    slow = 0,
    visible = false;
  let position: number | undefined;
  let stopSampling = false;
  const isPaused = () => controlsRoot.dataset.paused === "true";

  const paint = (x: number) => {
    // Only one train and the leading edge of its neighbor can cross at once.
    // Preserve the crop, headlight, direction and cadence of the CSS trains.
    ctx.clearRect(0, 0, width, height);
    for (const front of [x, x + gap]) {
      if (front >= width + 48 || front < -326) continue;
      const at = Math.round(front);
      const light = ctx.createRadialGradient(at + 8, 23, 1, at + 8, 23, 19);
      light.addColorStop(0, "#fff0b0cd");
      light.addColorStop(1, "#ffa84400");
      ctx.fillStyle = light;
      ctx.fillRect(at - 11, 4, 38, 37);
      ctx.drawImage(car, at, 0, 326, 40);
      ctx.fillStyle = "#fff6c6";
      ctx.fillRect(at + 6, 22, 3, 3);
    }
  };

  const next = (now: number) => {
    frame = 0;
    if (!last) start = now;
    const dt = last ? now - last : 0;
    last = now;
    if (position === undefined) {
      // Ignore startup and isolated stalls. End the probe on fast displays.
      if (now - start > 550 && dt > 0) {
        samples++;
        if (dt > 49) slow++;
        if (samples >= 9 && slow >= 8 && car.naturalWidth) {
          const rect = city.getBoundingClientRect();
          const x =
            ((trains[0].getBoundingClientRect().left - rect.left) * width) /
            rect.width;
          position = ((((x + 326) % gap) + gap) % gap) - 326;
          paint(position);
          city.dataset.rail = "";
        } else if (samples >= 22) {
          stopSampling = true;
          return;
        }
      }
    } else {
      position -= Math.min(dt, 80) * speed;
      if (position < -326) position += gap;
      paint(position);
    }
    frame = requestAnimationFrame(next);
  };
  function sync() {
    cancelAnimationFrame(frame);
    last = start = samples = slow = 0;
    if (visible && !document.hidden && !isPaused() && !stopSampling)
      frame = requestAnimationFrame(next);
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(city);
  const controls = new MutationObserver(sync);
  controls.observe(controlsRoot, {
    attributes: true,
    attributeFilter: ["data-paused"],
  });
  document.addEventListener("visibilitychange", sync);
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    controls.disconnect();
    document.removeEventListener("visibilitychange", sync);
    delete city.dataset.rail;
  };
}

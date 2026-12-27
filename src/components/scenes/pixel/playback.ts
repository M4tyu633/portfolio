// One browser frame request serves every visible illustration on the page.
type Tick = (now: number) => void;
const listeners = new Set<Tick>();
let frame: number | undefined;

function tick(now: number) {
  listeners.forEach((paint) => paint(now));
  frame = listeners.size ? requestAnimationFrame(tick) : undefined;
}

function stop(paint: Tick) {
  listeners.delete(paint);
  if (!listeners.size && frame !== undefined) {
    cancelAnimationFrame(frame);
    frame = undefined;
  }
}

type Player = {
  load: () => Promise<void>;
  paint: (seconds: number) => void;
  fps: number;
  threshold: number;
};

export function playWhenVisible(
  canvas: HTMLCanvasElement,
  { load, paint, fps, threshold }: Player,
) {
  let ready = false,
    loading = false,
    mounted = true,
    visible = false;
  let last = 0,
    next = 0;
  const update = (now: number) => {
    if (now + 1 < next) return;
    paint(Math.min(0.1, (now - last) / 1000));
    last = now;
    // Keep the average rate on 60, 90 and 120 Hz displays. Never replay a backlog.
    const interval = 1000 / fps;
    next = Math.max(next + interval, now + interval / 2);
  };

  function sync() {
    if (!mounted || document.hidden || !visible) {
      stop(update);
      return;
    }
    if (!ready) {
      if (!loading) {
        loading = true;
        void load()
          .then(() => {
            ready = true;
            sync();
          })
          .catch(() => {
            // The transparent poster remains in place on a slow or failed sprite load.
            if (mounted) delete canvas.dataset.ready;
          });
      }
      return;
    }
    paint(0);
    canvas.dataset.ready = "";
    if (!fps) return;
    last = performance.now();
    next = last + 1000 / fps;
    listeners.add(update);
    frame ??= requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[entries.length - 1];
      visible = entry.isIntersecting && entry.intersectionRatio >= threshold;
      sync();
    },
    { threshold },
  );
  // Observe the whole picture, even when its animated strip is tiny.
  observer.observe(canvas.parentElement ?? canvas);
  document.addEventListener("visibilitychange", sync);
  return () => {
    mounted = false;
    observer.disconnect();
    document.removeEventListener("visibilitychange", sync);
    stop(update);
  };
}

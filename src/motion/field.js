import { prefersReduced } from "../util.js";

export function mountField(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  const reduce = prefersReduced();
  let frame = 0;
  let alive = true;
  const pointer = { x: 0.72, y: 0.36 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(now) {
    if (!alive) return;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    const t = reduce ? 0 : now / 1000;
    ctx.clearRect(0, 0, w, h);
    const spots = [
      {
        x: pointer.x + Math.sin(t * 0.35) * 0.02,
        y: pointer.y + Math.cos(t * 0.28) * 0.02,
        r: Math.max(w, h) * 0.46,
        color: "rgba(124, 84, 255, 0.62)",
      },
      { x: 0.12, y: 0.82, r: Math.max(w, h) * 0.34, color: "rgba(54, 24, 130, 0.85)" },
      {
        x: 0.86,
        y: 0.7,
        r: Math.max(w, h) * 0.26,
        color: "rgba(206, 188, 255, 0.28)",
      },
    ];
    for (const spot of spots) {
      const gradient = ctx.createRadialGradient(spot.x * w, spot.y * h, 0, spot.x * w, spot.y * h, spot.r);
      gradient.addColorStop(0, spot.color);
      gradient.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    }
    if (!reduce) frame = requestAnimationFrame(draw);
  }

  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width;
    pointer.y = (event.clientY - rect.top) / rect.height;
  }

  resize();
  draw(0);
  window.addEventListener("resize", resize);
  const shell = canvas.parentElement;
  if (!reduce) shell?.addEventListener("pointermove", onPointer);
  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    shell?.removeEventListener("pointermove", onPointer);
  };
}

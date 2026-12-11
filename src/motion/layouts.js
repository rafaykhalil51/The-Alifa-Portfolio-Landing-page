/*
  Adapted from Codrops demos under the MIT License.
  Copyright (c) 2009 - 2026 Codrops, https://codrops.com

  Scroll-based layout Flip: https://github.com/codrops/ScrollBasedLayoutAnimations
  Staggered 3D grid: https://github.com/codrops/Staggered3DGridAnimations
  Scroll text motion: https://github.com/codrops/ScrollTextMotion
  Elastic column lag: https://github.com/codrops/ElasticGridScroll
  Typing code field: https://github.com/codrops/AnimatedCodeBackground

  Recolored and rewritten for The Alifa. Lenis stays the only smooth scroller,
  so the elastic columns use ScrollTrigger instead of a second smoother.
*/

import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import ScrambleTextPlugin from "gsap/ScrambleTextPlugin";
import { prefersReduced } from "../util.js";

gsap.registerPlugin(Flip, ScrollTrigger, SplitText, ScrambleTextPlugin);

const SOURCE = "click() connect() convert() const growth = attention; the alifa ";

export function mountCodeField(canvas) {
  if (!canvas) return () => {};
  const ctx = canvas.getContext("2d");
  const reduce = prefersReduced();
  let cols = 0;
  let rows = 0;
  let cell = 18;
  let cells = [];
  let phrase = 0;
  let bank = 0;
  let last = 0;
  let frame = 0;
  let alive = true;
  let visible = true;
  const trail = [];
  const pointer = { x: 0.58, y: 0.38 };

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = canvas.clientWidth || 1;
    const height = canvas.clientHeight || 1;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = width < 720 ? 13 : 18;
    cols = Math.max(1, Math.ceil(width / cell));
    rows = Math.max(1, Math.ceil(height / cell));
    cells = new Array(cols * rows).fill(null);
    trail.length = 0;
    if (reduce) {
      const now = performance.now();
      seed(now);
      paint(now);
    }
  }

  function seed(now) {
    const line = "click connect convert";
    const row = Math.floor(rows * 0.45);
    for (let index = 0; index < line.length && index < cols; index += 1) {
      cells[row * cols + index + 2] = { ch: line[index], born: now };
    }
  }

  function paint(now) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.font = `${cell - 3}px ui-monospace, Consolas, monospace`;
    ctx.textBaseline = "alphabetic";
    for (let index = 0; index < cells.length; index += 1) {
      const item = cells[index];
      if (!item) continue;
      const age = (now - item.born) / 1000;
      if (!reduce && age > 2.8) {
        cells[index] = null;
        continue;
      }
      const fade = reduce ? 0.55 : Math.max(0, age < 0.08 ? age / 0.08 : 1 - Math.max(0, age - 1.3) / 1.4);
      const cool = reduce ? 0.45 : Math.min(1, age / 1.5);
      const red = Math.round(246 - cool * 120);
      const green = Math.round(240 - cool * 150);
      ctx.fillStyle = `rgba(${red},${green},255,${fade})`;
      ctx.fillText(item.ch, (index % cols) * cell, Math.floor(index / cols) * cell + cell - 4);
    }
  }

  function paintTrail(now) {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    ctx.clearRect(0, 0, width, height);
    ctx.font = `${cell - 3}px ui-monospace, Consolas, monospace`;
    ctx.textBaseline = "alphabetic";
    const column = Math.min(cols - 1, Math.max(0, Math.floor(pointer.x * cols)));
    const row = Math.min(rows - 1, Math.max(2, Math.floor(pointer.y * rows)));
    const start = Math.max(1, Math.min(column, cols - trail.length - 1));
    trail.forEach((item, index) => {
      const age = (now - item.born) / 1000;
      const fade = Math.max(0.15, 1 - age / 3.2);
      const cool = Math.min(1, age / 1.6);
      ctx.fillStyle = `rgba(${Math.round(246 - cool * 120)},${Math.round(240 - cool * 150)},255,${fade})`;
      ctx.fillText(item.ch, (start + index) * cell, row * cell);
    });
    const caretX = (start + trail.length) * cell;
    ctx.fillStyle = "rgba(196,178,255,0.95)";
    ctx.fillRect(caretX, row * cell - cell + 6, 2, cell - 4);
  }

  function draw(now) {
    if (!alive) return;
    const delta = Math.min(0.05, (now - last) / 1000 || 0);
    last = now;
    if (!reduce) {
      bank += delta;
      while (bank > 0.055) {
        bank -= 0.055;
        trail.push({ ch: SOURCE[phrase % SOURCE.length], born: now });
        phrase += 1;
        if (trail.length > 42) trail.shift();
      }
      paintTrail(now);
    } else {
      if (!cells.some(Boolean)) seed(now);
      paint(now);
    }
    if (!reduce && visible) frame = requestAnimationFrame(draw);
    else frame = 0;
  }

  function onPointer(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width;
    pointer.y = (event.clientY - rect.top) / rect.height;
  }

  resize();
  draw(performance.now());
  window.addEventListener("resize", resize);
  const shell = canvas.parentElement;
  if (!reduce) shell?.addEventListener("pointermove", onPointer);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && alive && !reduce && !frame) frame = requestAnimationFrame(draw);
  });
  observer.observe(canvas);
  return () => {
    alive = false;
    cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("resize", resize);
    shell?.removeEventListener("pointermove", onPointer);
  };
}

export function mountScrollWords(line) {
  if (!line || prefersReduced()) return () => {};
  const split = SplitText.create(line, { type: "chars", aria: "auto" });
  gsap.fromTo(
    split.chars,
    { x: (index) => (index - split.chars.length / 2) * 18 },
    {
      x: 0,
      ease: "none",
      scrollTrigger: {
        trigger: line,
        start: "top bottom",
        end: "center center",
        scrub: true,
      },
    },
  );
  return () => split.revert();
}

export function mountScramble(element, delay = 0) {
  if (!element || prefersReduced()) return () => {};
  const text = element.textContent;
  const tween = gsap.to(element, {
    delay,
    duration: 1.1,
    scrambleText: { text, chars: "upperAndLowerCase", revealDelay: 0.25 },
  });
  return () => tween.kill();
}

export function mountFlipGallery(gallery) {
  if (!gallery) return () => {};
  if (prefersReduced()) {
    gallery.classList.add("layout--switch");
    return () => gallery.classList.remove("layout--switch");
  }
  let media = null;
  let dead = false;
  const start = () => {
    if (dead) return;
    media = gsap.matchMedia();
    media.add("(max-width: 899px)", () => {
      gallery.classList.add("layout--switch");
      return () => gallery.classList.remove("layout--switch");
    });
    media.add("(min-width: 900px)", () => {
      const items = gallery.querySelectorAll(".layout-item");
      const caption = gallery.querySelector(".layout-caption");
      gallery.classList.add("layout--switch");
      const state = Flip.getState([items, caption], { props: "opacity" });
      gallery.classList.remove("layout--switch");
      Flip.to(state, {
        ease: "none",
        simple: true,
        scale: true,
        stagger: 0.05,
        scrollTrigger: {
          trigger: gallery,
          start: "center center",
          end: "+=140%",
          pin: true,
          scrub: true,
        },
      });
    });
  };
  const images = [...gallery.querySelectorAll("img")];
  if (images.every((img) => img.complete)) start();
  else {
    Promise.all(
      images.map(
        (img) =>
          new Promise((resolve) => {
            img.addEventListener("load", resolve, { once: true });
            img.addEventListener("error", resolve, { once: true });
          }),
      ),
    ).then(start);
  }
  return () => {
    dead = true;
    media?.revert();
    gallery.classList.remove("layout--switch");
  };
}

export function mountStaggeredGrid(items) {
  if (!items.length || prefersReduced()) return;
  const compact = window.matchMedia("(max-width: 719px)").matches;
  items.forEach((item) => {
    const left = item.getBoundingClientRect().left + item.offsetWidth / 2 < window.innerWidth / 2;
    gsap
      .timeline({
        scrollTrigger: {
          trigger: item,
          start: "top bottom+=8%",
          end: "center center",
          scrub: true,
        },
      })
      .from(
        item,
        compact
          ? { yPercent: 16, autoAlpha: 0.4, ease: "none" }
          : {
              z: 140,
              rotateX: 42,
              rotateZ: left ? 3 : -3,
              xPercent: left ? -8 : 8,
              yPercent: 18,
              autoAlpha: 0.35,
              ease: "sine.out",
            },
      );
  });
}

export function mountElasticColumns(grid) {
  if (!grid || prefersReduced()) return () => {};
  const media = gsap.matchMedia();
  media.add("(min-width: 720px)", () => {
    const styles = getComputedStyle(grid);
    const count = styles.getPropertyValue("grid-template-columns").split(" ").filter(Boolean).length;
    if (count < 2) return;
    const columns = Array.from({ length: count }, () => []);
    [...grid.children].forEach((child, index) => columns[index % count].push(child));
    const mid = (count - 1) / 2;
    columns.forEach((column, index) => {
      const lag = 18 + Math.abs(index - mid) * 26;
      gsap.fromTo(
        column,
        { y: lag },
        {
          y: -lag,
          ease: "none",
          scrollTrigger: {
            trigger: grid,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });
  });
  return () => media.revert();
}

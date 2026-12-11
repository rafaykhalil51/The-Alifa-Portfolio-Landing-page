import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { prefersReduced } from "../util.js";

let lenis = null;

export function initScroll() {
  if (prefersReduced()) return;
  lenis = new Lenis({
    autoRaf: false,
    lerp: 0.09,
    allowNestedScroll: true,
  });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}

export function scrollToEl(el) {
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -84 });
  else el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" });
}

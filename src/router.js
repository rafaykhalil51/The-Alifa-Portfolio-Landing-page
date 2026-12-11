import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { renderHome } from "./pages/home.js";
import { renderWork } from "./pages/work.js";
import { renderStudy } from "./pages/study.js";
import { renderService } from "./pages/service.js";
import { renderShowreel } from "./pages/showreel.js";
import { renderAbout } from "./pages/about.js";
import { renderContact } from "./pages/contact.js";
import { closeMenu, setActive } from "./ui/chrome.js";
import { scrollToEl, scrollToTop } from "./motion/scroll.js";
import { prefersReduced } from "./util.js";

gsap.registerPlugin(Flip, ScrollTrigger);

let cleanup = () => {};
let busy = false;

function normalize(pathname) {
  if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
  return pathname;
}

function missing() {
  return {
    title: "Not found — The Alifa",
    html: `<section class="page-hero plain"><p class="eyebrow">404</p><h1>That page is not on this site.</h1><p><a class="btn" href="/">Back home</a></p></section>`,
    mount() {
      return () => {};
    },
  };
}

function resolve(pathname) {
  const path = normalize(pathname);
  if (path === "/") return renderHome();
  if (path === "/work") return renderWork();
  if (path === "/showreel") return renderShowreel();
  if (path === "/about") return renderAbout();
  if (path === "/contact") return renderContact();
  const study = path.match(/^\/work\/([^/]+)$/);
  if (study) return renderStudy(decodeURIComponent(study[1]));
  const service = path.match(/^\/services\/([^/]+)$/);
  if (service) return renderService(decodeURIComponent(service[1]));
  return missing();
}

async function paint(page, flip, navigated) {
  cleanup();
  cleanup = () => {};
  const main = document.querySelector("#main");
  main.innerHTML = page.html;
  document.title = page.title;
  scrollToTop();
  setActive(normalize(location.pathname));
  cleanup = page.mount(main) || (() => {});
  const heading = main.querySelector("h1");
  if (heading && navigated) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
  if (flip?.state) {
    const target = main.querySelector(`[data-flip-id="${CSS.escape(flip.id)}"]`);
    if (target) {
      Flip.from(flip.state, {
        targets: target,
        duration: 0.9,
        ease: "power4.inOut",
        absolute: true,
        scale: true,
        nested: true,
        prune: true,
      });
    }
  }
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

function curtain() {
  return document.querySelector(".curtain");
}

export async function go(href, { flip = null, replace = false, popped = false } = {}) {
  const url = new URL(href, location.origin);
  const next = `${normalize(url.pathname)}${url.search}`;
  const current = `${normalize(location.pathname)}${location.search}`;
  if (next === current) {
    if (url.hash) scrollToEl(document.querySelector(url.hash));
    closeMenu();
    return;
  }
  if (busy) return;
  busy = true;
  closeMenu();
  const reduce = prefersReduced();
  try {
    if (!reduce && !flip) {
      gsap.killTweensOf(curtain());
      await gsap.to(curtain(), { scaleY: 1, transformOrigin: "top center", duration: 0.42, ease: "power3.in" });
    }
    if (!popped) history[replace ? "replaceState" : "pushState"]({}, "", next);
    await paint(resolve(url.pathname), reduce ? null : flip, true);
    if (url.hash) scrollToEl(document.querySelector(url.hash));
    if (!reduce && !flip) {
      await gsap.to(curtain(), { scaleY: 0, transformOrigin: "bottom center", duration: 0.48, ease: "power3.out" });
    }
  } finally {
    busy = false;
  }
}

export function startRouter() {
  paint(resolve(location.pathname), null, false);
  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;
    const url = new URL(link.href, location.origin);
    if (url.origin !== location.origin) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    const carrier = link.matches("[data-flip-id]") ? link : link.querySelector("[data-flip-id]");
    const flip =
      carrier && !prefersReduced()
        ? { id: carrier.dataset.flipId, state: Flip.getState(carrier) }
        : null;
    go(`${url.pathname}${url.search}${url.hash}`, { flip });
  });
  window.addEventListener("popstate", () => {
    closeMenu();
    paint(resolve(location.pathname), null, true);
  });
}

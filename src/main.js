import "lenis/dist/lenis.css";
import "./styles/base.css";
import "./styles/site.css";
import "./styles/home.css";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initScroll } from "./motion/scroll.js";
import { mountChrome } from "./ui/chrome.js";
import { startRouter } from "./router.js";

/*
  Third parties, checked before use:
  - GSAP, ScrollTrigger, and Flip: GreenSock standard no-charge license. Commercial use is allowed.
    This site does not expose a visual animation builder.
  - Lenis: MIT, darkroom.engineering.
  - Three.js: MIT, mrdoob. The hero uses procedural geometry only. No external models or textures.
  - Vite: MIT.
  - Syne and Outfit: SIL Open Font License, served by Google Fonts.
  Codrops demos are MIT (Copyright 2009-2026 Codrops). Adapted portions live in src/motion/layouts.js.
    Their stock photos and bundled libraries were not copied.
  Photographs, films, names, and figures come from this repository's company-profile presentation
  or from pages The Alifa publishes.
*/

gsap.registerPlugin(Flip, ScrollTrigger);
history.scrollRestoration = "manual";

mountChrome();
initScroll();
startRouter();

document.fonts?.ready.then(() => ScrollTrigger.refresh());

import gsap from "gsap";
import { studies, notes } from "../data/content.js";
import { esc, prefersReduced } from "../util.js";
import { mountElasticColumns, mountStaggeredGrid } from "../motion/layouts.js";

const stills = [
  ["/media/stills/seo-nora.jpg", "Nora EV search panel from the company profile"],
  ["/media/stills/seo-bars.jpg", "Reported lead figures across eight names"],
  ["/media/stills/gbp.jpg", "Google Business Profile interactions for four brands"],
  ["/media/stills/meta.jpg", "Meta Ads Manager screenshots from the company profile"],
  ["/media/stills/google.jpg", "Google Ads overviews from the company profile"],
  ["/media/stills/clients.jpg", "Client marks reproduced from the company profile"],
];

export function renderWork() {
  return {
    title: "Work — The Alifa",
    html: `
      <header class="page-hero plain">
        <p class="eyebrow">Client record</p>
        <h1>Work named in the company profile.</h1>
        <p class="lede">Thirteen engagements have a name on the film. Pages below repeat only the figures and screenshots that were printed.</p>
      </header>
      <div class="stack">
        <div class="grid3d">
          ${studies
            .map(
              (study) => `
                <a class="tile" href="/work/${esc(study.slug)}" data-flip-id="study-${esc(study.slug)}">
                  <p class="eyebrow">${esc(study.services.join(" · "))}</p>
                  <h3>${esc(study.name)}</h3>
                  <p>${study.results[0] ? esc(study.results[0].display) : "Screenshot reproduced"}</p>
                </a>`,
            )
            .join("")}
        </div>
        <div class="elastic-grid">
          ${stills
            .map(
              ([src, alt]) => `
                <figure><img src="${src}" alt="${esc(alt)}" width="1280" height="720" loading="lazy" decoding="async"></figure>`,
            )
            .join("")}
        </div>
        <p class="note">${esc(notes.clients)}</p>
      </div>
    `,
    mount(root) {
      if (prefersReduced()) return () => {};
      let releaseElastic = () => {};
      const ctx = gsap.context(() => {
        mountStaggeredGrid(gsap.utils.toArray(".tile"));
        releaseElastic = mountElasticColumns(root.querySelector(".elastic-grid")) || (() => {});
      }, root);
      return () => {
        releaseElastic();
        ctx.revert();
      };
    },
  };
}

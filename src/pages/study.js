import gsap from "gsap";
import { getStudy } from "../data/content.js";
import { esc, prefersReduced, sourceList } from "../util.js";

export function renderStudy(slug) {
  const study = getStudy(slug);
  if (!study) {
    return {
      title: "Case not found — The Alifa",
      html: `<section class="page-hero plain"><h1>That case is not in the profile.</h1><p><a class="btn" href="/work">All work</a></p></section>`,
      mount() {
        return () => {};
      },
    };
  }
  return {
    title: `${study.name} — The Alifa`,
    html: `
      <header class="page-hero" data-flip-id="study-${esc(study.slug)}">
        <p class="eyebrow">${esc(study.services.join(" · "))}</p>
        <h1>${esc(study.name)}</h1>
      </header>
      <div class="stack">
        <div class="split">
          <article>
            <p class="eyebrow">Objective</p>
            <p>${esc(study.objective)}</p>
            <p class="eyebrow">Execution</p>
            ${study.execution.map((line) => `<p>${esc(line)}</p>`).join("")}
          </article>
          <article>
            <p class="eyebrow">Services named</p>
            <div class="chips">${study.services.map((item) => `<span>${esc(item)}</span>`).join("")}</div>
          </article>
        </div>
        <section>
          <p class="eyebrow">Verified results</p>
          ${
            study.results.length
              ? `<div class="result-grid">${study.results
                  .map(
                    (item) => `
                      <article class="result-card">
                        <span>${esc(item.label)}</span>
                        <b>${esc(item.display)}</b>
                      </article>`,
                  )
                  .join("")}</div>`
              : `<p>The profile reproduces a dashboard screenshot and does not print a total for this name.</p>`
          }
        </section>
        ${study.stills
          .map(
            (still) => `
              <figure class="still">
                <img src="${esc(still.src)}" alt="${esc(still.alt)}" width="1280" height="720">
              </figure>`,
          )
          .join("")}
        ${sourceList(study.sources)}
        <p><a class="btn btn-ghost" href="/work">All named work</a></p>
      </div>
    `,
    mount(root) {
      if (prefersReduced()) return () => {};
      const ctx = gsap.context(() => {
        gsap.from(".result-card, .still", {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          stagger: 0.06,
          delay: 0.1,
        });
      }, root);
      return () => ctx.revert();
    },
  };
}

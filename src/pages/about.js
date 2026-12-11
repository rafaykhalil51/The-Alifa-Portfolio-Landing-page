import { agency, leadership, team, notes, alsoPublished, pillars } from "../data/content.js";
import { esc } from "../util.js";

export function renderAbout() {
  return {
    title: "Studio — The Alifa",
    html: `
      <header class="page-hero plain">
        <p class="eyebrow">${esc(agency.registered)}</p>
        <h1>The people behind the strategy.</h1>
        <p class="lede">${esc(agency.positioning)} Names and titles are printed on the company profile.</p>
      </header>
      <div class="stack">
        <div class="people">
          ${leadership
            .map(
              (person) => `
                <article>
                  <h3>${esc(person.name)}</h3>
                  <p>${esc(person.role)}</p>
                </article>`,
            )
            .join("")}
        </div>
        <figure class="still">
          <img src="/media/stills/leadership.jpg" alt="Leadership portraits: Shiekh Fasih, Chief Executive Officer; Alina Wakeel, Chief Operating Officer; Rafay Khalil, Chief Marketing Officer." width="1280" height="720">
          <figcaption>${esc(notes.leadership)}</figcaption>
        </figure>
        <ul class="roster">
          ${team
            .map(
              (person) => `
                <li>
                  <strong>${esc(person.name)}</strong>
                  <span>${esc(person.role)}</span>
                </li>`,
            )
            .join("")}
        </ul>
        <figure class="still">
          <img src="/media/stills/team.jpg" alt="Team portraits for Iqra M. Illyas, Wasay Khalil, Shahrukh, Alina Afzal, Hanan, Moh. Moiz, and Tayyaba Tahir." width="1280" height="720">
          <figcaption>${esc(notes.team)}</figcaption>
        </figure>
        <section>
          <p class="eyebrow">How the profile describes the work</p>
          <div class="pillars">
            ${pillars
              .map(
                (item) => `
                  <article class="pillar">
                    <span>${esc(item.n)}</span>
                    <h3>${esc(item.title)}</h3>
                    <p>${esc(item.text)}</p>
                  </article>`,
              )
              .join("")}
          </div>
        </section>
        <section>
          <p class="eyebrow">Also published on thealifa.com</p>
          <div class="link-row">
            ${alsoPublished.map((item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`).join("")}
          </div>
          <p class="note">No performance figures from those pages are repeated here, because the company profile did not include them.</p>
        </section>
      </div>
    `,
    mount() {
      return () => {};
    },
  };
}

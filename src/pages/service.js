import gsap from "gsap";
import { getService, studies, notes, noraSearch, googleCampaigns, metaClients, slides, alsoPublished } from "../data/content.js";
import { esc, prefersReduced, sourceList } from "../util.js";
import { editorHtml, mountEditor } from "../demos/editor.js";
import { mountPhones, phoneGallery } from "../demos/media.js";
import { mountCodeField, mountElasticColumns, mountScramble, mountScrollWords } from "../motion/layouts.js";

function related(slug) {
  if (slug === "seo") {
    return studies.filter((item) => item.services.some((name) => name === "SEO" || name === "Google Business Profile"));
  }
  if (slug === "meta-ads") return studies.filter((item) => item.services.includes("Meta Ads"));
  if (slug === "google-ads") return studies.filter((item) => item.services.includes("Google Ads"));
  return [];
}

function links(items) {
  if (!items.length) return `<p class="note">No client case in the company profile is tied to this page.</p>`;
  return `<div class="link-row">${items
    .map((item) => `<a href="/work/${esc(item.slug)}">${esc(item.name)}</a>`)
    .join("")}</div>`;
}

function stage(service) {
  const stills = {
    web: ["/media/stills/experiences.jpg", "Digital experiences slide from the company profile."],
    meta: ["/media/stills/meta.jpg", "Meta Ads Manager screenshots for Blazeo, Petal Frost, Padel Park, and CVCHE."],
    google: ["/media/stills/google.jpg", "Google Ads overviews for Wash Maxx, Legacy Villas, Padel Park, and Property Work."],
    seo: ["/media/stills/seo-nora.jpg", "Nora EV organic search panel from the company profile."],
    brand: ["/media/stills/clients.jpg", "Client logos reproduced from the company profile."],
  };
  const films = {
    social: ["/media/slides/slide-03.mp4", "Agency film. The company profile does not include client social posts."],
    video: ["/media/slides/slide-01.mp4", "The company profile film."],
  };
  if (stills[service.kind]) {
    const [src, alt] = stills[service.kind];
    return `
      <figure class="portfolio-stage">
        <div class="device-browser">
          <div class="device-chrome">
            <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="url">${esc(service.title)}</span>
          </div>
          <div class="device-screen">
            <img src="${src}" alt="${esc(alt)}" width="1280" height="720">
          </div>
        </div>
      </figure>`;
  }
  if (films[service.kind]) {
    const [src, alt] = films[service.kind];
    return `
      <figure class="portfolio-stage">
        <div class="device-browser">
          <div class="device-chrome">
            <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
            <span class="url">${esc(service.title)}</span>
          </div>
          <div class="device-screen">
            <video data-stage-video muted playsinline loop preload="none" poster="/media/stills/experiences.jpg" data-src="${src}" aria-label="${esc(alt)}"></video>
          </div>
        </div>
      </figure>`;
  }
  return `
    <p class="folio-steps">
      <span class="is-on">Brief</span><span>Draft</span><span>Review</span><span>Publish</span>
    </p>`;
}

function body(service) {
  if (service.kind === "web") {
    return `
      ${editorHtml()}
      <div class="split" style="margin-top:28px">
        <div>
          <h2>What the profile actually says.</h2>
          <ul>${service.points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
          <p>Shahrukh is listed as Senior Web Developer.</p>
        </div>
        <div>
          <p class="eyebrow">Also published on thealifa.com</p>
          <div class="link-row">
            ${alsoPublished
              .slice(0, 3)
              .map((item) => `<a href="${esc(item.href)}">${esc(item.label)}</a>`)
              .join("")}
          </div>
          <p class="note">Those pages live on the company site. This portfolio does not invent screenshots for them.</p>
        </div>
      </div>
    `;
  }
  if (service.kind === "meta") {
    return `
      <p class="service-line">Blazeo · Petal Frost · Padel Park · CVCHE</p>
      <p class="note">${esc(notes.meta)}</p>
      <div class="link-row" style="margin-top:16px">${metaClients.map((name) => `<span class="metric">${esc(name)}</span>`).join("")}</div>
      <h2>Named in the profile</h2>
      ${links(related(service.slug))}
    `;
  }
  if (service.kind === "google") {
    return `
      <div class="result-grid">
        ${googleCampaigns
          .map(
            (campaign) => `
              <article class="result-card">
                <h3>${esc(campaign.name)}</h3>
                ${campaign.metrics.map((metric) => `<p class="metric">${esc(metric.label)} <strong>${esc(metric.display)}</strong></p>`).join("")}
                <a href="/work/${esc(campaign.slug)}">Open the case</a>
              </article>`,
          )
          .join("")}
      </div>
      <p class="note">${esc(notes.google)} Wash Maxx also has a campaign overview on the same slide. Its small totals are left in the image rather than retyped.</p>
    `;
  }
  if (service.kind === "seo") {
    return `
      <div class="stat-grid">
        ${noraSearch
          .map(
            (item) => `
              <article class="stat">
                <b>${esc(item.display)}</b>
                <span>${esc(item.label)} · Nora EV</span>
              </article>`,
          )
          .join("")}
      </div>
      <div class="elastic-grid">
        <figure><img src="/media/stills/seo-bars.jpg" alt="Bar chart of reported lead figures from Nora EV at +92% through Garden Montessori at +64%." width="1280" height="720" loading="lazy" decoding="async"></figure>
        <figure><img src="/media/stills/gbp.jpg" alt="Google Business Profile interactions: Nora EV 6303, Hotel Comfort Inn 4989, Padel Park 4244, Black Stone Business of Law 2217." width="1280" height="720" loading="lazy" decoding="async"></figure>
      </div>
      ${sourceList([notes.leads, notes.nora, notes.gbp])}
      <h2>Cases</h2>
      ${links(related(service.slug))}
      <p class="note">SEO executives listed on the team slide: Iqra M. Illyas and Alina Afzal.</p>
    `;
  }
  if (service.kind === "social") {
    return `
      ${phoneGallery([slides[0], slides[2], slides[7]])}
      <p>${esc(service.points[2])}</p>
      <p class="note">thealifa.com also lists social media post design. Individual post creatives were not in the company profile.</p>
    `;
  }
  if (service.kind === "brand") {
    return `
      <p class="note">${esc(notes.clients)}</p>
      <p>Tayyaba Tahir is listed as Graphic Designer. The public site also publishes UI/UX, print, and social post design. No separate brand-metric table was included in the profile.</p>
      <div class="link-row">
        <a href="https://thealifa.com/graphic-designing/">Graphic designing</a>
        <a href="https://thealifa.com/ui-ux-design/">UI/UX design</a>
        <a href="https://thealifa.com/print-media-design/">Print</a>
      </div>
    `;
  }
  if (service.kind === "video") {
    return `
      <p>Moh. Moiz is listed as Senior Video Editor. The film in this portfolio is the company’s own profile, preserved slide for slide.</p>
      <div class="film-clip"><div class="chapters filmstrip">
        ${slides
          .map(
            (slide, index) =>
              `<a class="btn btn-ghost" href="/showreel?slide=${index + 1}">${String(index + 1).padStart(2, "0")} ${esc(slide.chapter)}</a>`,
          )
          .join("")}
      </div></div>
    `;
  }
  const steps = [
    ["Brief", "A person states the business goal. The published line is human expertise, not an unattended system."],
    ["Draft", "AI-enhanced workflows can prepare a first pass. The profile names no tools and claims no time saved."],
    ["Review", "Hanan is listed as Meta AI Expert. The diagram keeps a person in the review step."],
    ["Publish", "Nothing here is a client result. The company profile includes no automation metrics."],
  ];
  return `
    <p>${esc(notes.ai)}</p>
    <div class="ai-flow" data-ai>
      ${steps
        .map(
          ([title, text], index) =>
            `<button type="button" data-step="${index}" aria-pressed="${index === 0 ? "true" : "false"}"><strong>${esc(title)}</strong></button>`,
        )
        .join("")}
    </div>
    <p id="ai-readout">${esc(steps[0][1])}</p>
    <p class="note">Process illustration of the published workflow sentence. Not a client engagement.</p>
  `;
}

export function renderService(slug) {
  const service = getService(slug);
  if (!service) {
    return {
      title: "Service not found — The Alifa",
      html: `<section class="page-hero plain"><h1>That service is not listed.</h1><p><a class="btn" href="/#services">All services</a></p></section>`,
      mount() {
        return () => {};
      },
    };
  }
  return {
    title: `${service.title} — The Alifa`,
    html: `
      <header class="page-hero tone-${esc(service.kind)}" data-flip-id="svc-${esc(service.slug)}">
        ${service.kind === "web" ? `<canvas class="code-field" aria-hidden="true"></canvas>` : ""}
        <p class="eyebrow">${esc(service.index)} / ${esc(service.kicker)}</p>
        <h1>${esc(service.title)}</h1>
        <p class="lede">${esc(service.deck)}</p>
        ${stage(service)}
      </header>
      <div class="stack">
        ${body(service)}
      </div>
    `,
    mount(root) {
      const stops = [mountScramble(root.querySelector(".page-hero .eyebrow"), 0.45)];
      const stageVideo = root.querySelector("[data-stage-video]");
      if (stageVideo && !prefersReduced()) {
        const watch = new IntersectionObserver(([entry]) => {
          if (!entry.isIntersecting || stageVideo.getAttribute("src")) return;
          stageVideo.src = stageVideo.dataset.src;
          stageVideo.play().catch(() => {});
        });
        watch.observe(stageVideo);
        stops.push(() => {
          watch.disconnect();
          stageVideo.pause();
        });
      }
      if (service.kind === "web") {
        stops.push(mountEditor(root));
        stops.push(mountCodeField(root.querySelector(".code-field")));
      }
      if (service.kind === "social") stops.push(mountPhones(root));
      if (service.kind === "ai") {
        const steps = [
          "A person states the business goal. The published line is human expertise, not an unattended system.",
          "AI-enhanced workflows can prepare a first pass. The profile names no tools and claims no time saved.",
          "Hanan is listed as Meta AI Expert. The diagram keeps a person in the review step.",
          "Nothing here is a client result. The company profile includes no automation metrics.",
        ];
        const buttons = [...root.querySelectorAll("[data-step]")];
        const readout = root.querySelector("#ai-readout");
        buttons.forEach((button) => {
          button.addEventListener("click", () => {
            buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
            readout.textContent = steps[Number(button.dataset.step)];
          });
        });
      }
      if (!prefersReduced()) {
        let releaseElastic = () => {};
        const ctx = gsap.context(() => {
          gsap.from(".page-hero .lede, .stack > *:not(.elastic-grid):not(.film-clip):not(.service-line)", {
            y: 18,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.05,
            delay: 0.15,
          });
          if (service.kind === "meta") stops.push(mountScrollWords(root.querySelector(".service-line")));
          if (service.kind === "google") releaseElastic = mountElasticColumns(root.querySelector(".result-grid")) || (() => {});
          if (service.kind === "seo") releaseElastic = mountElasticColumns(root.querySelector(".elastic-grid")) || (() => {});
          const strip = root.querySelector(".filmstrip");
          if (strip) {
            gsap.fromTo(
              strip,
              { x: 40 },
              {
                x: () => Math.min(0, root.clientWidth - strip.scrollWidth - 48),
                ease: "none",
                scrollTrigger: { trigger: ".film-clip", start: "top 75%", end: "bottom top", scrub: true },
              },
            );
          }
        }, root);
        stops.push(releaseElastic, () => ctx.revert());
      }
      return () => stops.forEach((fn) => fn());
    },
  };
}

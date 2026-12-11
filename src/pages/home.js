import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  agency,
  pillars,
  services,
  googleCampaigns,
  noraSearch,
  gbpFigures,
  leadFigures,
  notes,
} from "../data/content.js";
import { esc, prefersReduced } from "../util.js";

gsap.registerPlugin(ScrollTrigger);

const logos = Array.from({ length: 20 }, (_, index) => `/media/brand/clients/logo-${String(index + 1).padStart(2, "0")}.png`);

const heroCode = `<section>
  <h1>${agency.line}</h1>
  <p>${agency.tagline}</p>
</section>`;

function logoMarkup(hidden) {
  return logos
    .map(
      (src) => `
        <span class="logo-tile"${hidden ? ' aria-hidden="true"' : ""}>
          <img src="${src}" alt="" width="216" height="77" draggable="false">
        </span>`,
    )
    .join("");
}

function browser(src, alt, label) {
  return `
    <div class="device-browser">
      <div class="device-chrome">
        <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="url">${esc(label)}</span>
      </div>
      <div class="device-screen">
        <img src="${src}" alt="${esc(alt)}" width="1280" height="720">
      </div>
    </div>`;
}

function serviceMedia(item) {
  if (item.kind === "web") {
    return browser(
      "/media/stills/experiences.jpg",
      "Digital experiences slide from the company profile.",
      "Digital experiences",
    );
  }
  if (item.kind === "meta") {
    return `<img class="shot" src="/media/stills/meta.jpg" alt="Meta Ads Manager screenshots for Blazeo, Petal Frost, Padel Park, and CVCHE." width="1280" height="720">`;
  }
  if (item.kind === "google") {
    return `<img class="shot" src="/media/stills/google.jpg" alt="Google Ads overviews for Wash Maxx, Legacy Villas, Padel Park, and Property Work." width="1280" height="720">`;
  }
  if (item.kind === "seo") {
    return `<img class="shot" src="/media/stills/seo-bars.jpg" alt="Reported lead figures from the company profile, Nora EV through Garden Montessori." width="1280" height="720">`;
  }
  if (item.kind === "social") {
    return `
      <div class="device-browser">
        <div class="device-chrome">
          <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="url">Agency film</span>
        </div>
        <div class="device-screen">
          <video data-reel muted playsinline loop preload="none" poster="/media/stills/experiences.jpg" data-src="/media/slides/slide-03.mp4"></video>
        </div>
      </div>`;
  }
  if (item.kind === "brand") {
    return `<div class="logo-cloud">${logos
      .slice(0, 8)
      .map((src) => `<img src="${src}" alt="" width="216" height="77">`)
      .join("")}</div>`;
  }
  if (item.kind === "video") {
    return `
      <div class="device-browser">
        <div class="device-chrome">
          <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
          <span class="url">Company profile</span>
        </div>
        <div class="device-screen">
          <video data-reel muted playsinline loop preload="none" poster="/media/stills/experiences.jpg" data-src="/media/slides/slide-01.mp4"></video>
        </div>
      </div>`;
  }
  return `
    <p class="folio-steps" aria-hidden="true">
      <span>Brief</span><span>Draft</span><span>Review</span><span>Publish</span>
    </p>`;
}

function serviceCard(item) {
  const wide = item.kind === "google" || item.kind === "seo" || item.kind === "video" || item.kind === "ai";
  const reverse = item.kind === "seo";
  return `
    <a class="folio-card folio-${esc(item.kind)}${wide ? " folio-wide" : ""}${reverse ? " is-reverse" : ""}" href="/services/${esc(item.slug)}" data-flip-id="svc-${esc(item.slug)}">
      <div class="folio-media reveal">${serviceMedia(item)}</div>
      <div class="folio-copy">
        <p class="kicker">${esc(item.index)} / ${esc(item.kicker)}</p>
        <h3>${esc(item.title)}</h3>
        <p>${esc(item.summary)}</p>
      </div>
    </a>`;
}

export function renderHome() {
  const noraProfile = gbpFigures.find((item) => item.slug === "nora-ev");
  const hotel = gbpFigures.find((item) => item.slug === "hotel-comfort-inn");
  const padelLead = leadFigures.find((item) => item.slug === "padel-park");
  const padelAds = googleCampaigns.find((item) => item.slug === "padel-park");
  const legacy = googleCampaigns.find((item) => item.slug === "legacy-villas");
  const projects = [
    {
      href: "/work/nora-ev",
      kicker: "SEO · Google Business Profile",
      name: "Nora EV",
      figure: `+${leadFigures.find((item) => item.slug === "nora-ev").value}%`,
      line: "Reported lead figure",
      detail: `${noraSearch.map((item) => `${item.display} ${item.label}`).join(" · ")} · ${noraProfile.value.toLocaleString("en-US")} profile interactions`,
      src: "/media/stills/seo-nora.jpg",
      alt: "Nora EV search panel from the company profile.",
    },
    {
      href: "/work/padel-park",
      kicker: "SEO · Meta · Google Ads",
      name: "Padel Park",
      figure: `+${padelLead.value}%`,
      line: "Reported lead figure",
      detail: `${padelAds.metrics[0].display} Google Ads clicks · ${padelAds.metrics[2].display} average CPC`,
      src: "/media/stills/meta.jpg",
      alt: "Meta Ads Manager screenshots, including Padel Park.",
    },
    {
      href: "/work/legacy-villas",
      kicker: "Google Ads",
      name: "Legacy Villas",
      figure: legacy.metrics[0].display,
      line: "Clicks",
      detail: `${legacy.metrics[2].display} average CPC · ${legacy.metrics[1].display} impressions`,
      src: "/media/stills/google.jpg",
      alt: "Google Ads overviews, including Legacy Villas.",
    },
    {
      href: "/work/hotel-comfort-inn",
      kicker: "Google Business Profile",
      name: "Hotel Comfort Inn",
      figure: hotel.value.toLocaleString("en-US"),
      line: "Profile interactions",
      detail: "Profile interactions, not confirmed sales.",
      src: "/media/stills/gbp.jpg",
      alt: "Google Business Profile interactions, including Hotel Comfort Inn.",
    },
  ];

  return {
    title: "The Alifa — Digital Growth Agency",
    html: `
      <div class="home">
        <section class="band band-navy home-hero">
          <div class="shell hero-grid">
            <div class="hero-copy">
              <p class="kicker">The Alifa Digital Marketing Agency</p>
              <h1>Our Portfolio.</h1>
              <h2 class="hero-sub">We turn attention into growth.</h2>
              <p class="hero-lead">Explore our creativity, technology and measurable digital impact.</p>
              <div class="hero-actions">
                <a class="btn" href="/work">Explore Our Work</a>
                <a class="btn btn-ghost" href="/contact">Start a Project</a>
              </div>
              <p class="hero-tagline" data-hero-phase>
                <span data-phase="Click" class="is-on">Click</span>.
                <span data-phase="Connect">Connect</span>.
                <span data-phase="Convert">Convert</span>.
              </p>
              <p class="hero-caption">Illustrative 3D preview. Nora EV figures are reported from the company profile.</p>
            </div>
            <div class="hero-stage" data-stage>
              <canvas class="hero-gl" data-hero-gl aria-hidden="true"></canvas>
              <div class="hero-fallback" data-hero-fallback>
              <div class="hero-ad" data-hero-ad>
                <p>Illustration</p>
                <p>Sponsored</p>
                <strong>${esc(padelAds.name)}</strong>
                <span>${esc(padelAds.metrics[0].display)} clicks</span>
                <span>${esc(padelAds.metrics[2].display)} avg. CPC</span>
              </div>
              <div class="hero-phone" data-hero-phone>
                <span class="hp-island" aria-hidden="true"></span>
                <div class="hp-screen">
                  <small>Illustration</small>
                  <strong>${esc(agency.line)}</strong>
                  <span class="hp-pills"><i>Click</i><i>Connect</i><i>Convert</i></span>
                </div>
              </div>
              <div class="hero-browser">
                <div class="hb-chrome">
                  <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
                  <span class="url">Illustration</span>
                </div>
                <div class="hb-screen">
                  <pre data-hero-code data-line="${esc(heroCode)}"></pre>
                  <div class="hb-site" data-hero-site>
                    <div class="hb-nav" data-part><b>the alifa</b><span>Work</span><span>Services</span></div>
                    <p class="hb-title" data-part>${esc(agency.line)}</p>
                    <p data-part>${esc(agency.promise)}</p>
                    <div class="hb-row">
                      <i data-part>Click</i>
                      <i data-part>Connect</i>
                      <i data-part>Convert</i>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </div>
          </div>
        </section>

        <section class="band band-lilac" aria-label="Client logos reproduced from the company profile">
          <div class="shell block-head">
            <p class="kicker">Clients</p>
            <h2>Trusted by Brands</h2>
          </div>
          <div class="marquee">
            <div class="marquee-track" data-marquee>
              ${logoMarkup(false)}
              ${logoMarkup(true)}
            </div>
          </div>
        </section>

        <section class="band band-white" id="services">
          <div class="shell">
            <div class="block-head">
              <p class="kicker">Services</p>
              <h2>Explore Our Expertise</h2>
            </div>
            <div class="folio">
              ${services.map(serviceCard).join("")}
            </div>
          </div>
        </section>

        <section class="band band-navy" id="selected-work">
          <div class="shell">
            <div class="block-head">
              <p class="kicker">Work</p>
              <h2>Selected Work</h2>
            </div>
            <div class="projects">
              ${projects
                .map(
                  (item) => `
                    <article class="project">
                      <a href="${item.href}">
                        <figure class="frame reveal">
                          <img src="${item.src}" alt="${esc(item.alt)}" width="1280" height="720">
                        </figure>
                        <div>
                          <p class="kicker">${esc(item.kicker)}</p>
                          <h3>${esc(item.name)}</h3>
                          <p class="project-figure">${esc(item.figure)}</p>
                          <p>${esc(item.line)}</p>
                          <p class="quiet">${esc(item.detail)}</p>
                        </div>
                      </a>
                    </article>`,
                )
                .join("")}
            </div>
            <p class="fine">${esc(notes.leads)}</p>
          </div>
        </section>

        <section class="band band-lilac">
          <div class="shell">
            <div class="block-head">
              <p class="kicker">Positioning</p>
              <h2>A partner for measurable growth</h2>
            </div>
            <div class="pillar-row">
              ${pillars
                .map(
                  (item) => `
                    <article>
                      <p class="kicker">${esc(item.n)}</p>
                      <h3>${esc(item.title)}</h3>
                      <p>${esc(item.text)}</p>
                    </article>`,
                )
                .join("")}
            </div>
          </div>
        </section>

        <section class="band band-navy">
          <div class="shell contact-panel">
            <div>
              <p class="kicker">Contact</p>
              <h2>Let’s build your next growth chapter.</h2>
              <p class="quiet">${esc(agency.tagline)}</p>
            </div>
            <div class="contact-list">
              <a href="mailto:${esc(agency.email)}">${esc(agency.email)}</a>
              <a href="${esc(agency.phoneHref)}">${esc(agency.phone)}</a>
              <p>${esc(agency.calgary)}</p>
              <p>${esc(agency.karachi)}</p>
              <a class="btn" href="/contact">Write to the studio</a>
            </div>
          </div>
        </section>
      </div>
    `,
    mount(root) {
      document.body.classList.add("is-home");
      const reduce = prefersReduced();
      const timers = [];
      const ctx = gsap.context(() => {
        const stage = root.querySelector("[data-stage]");
        const code = stage?.querySelector("[data-hero-code]");
        const site = stage?.querySelector("[data-hero-site]");
        const parts = [...(stage?.querySelectorAll("[data-part]") || [])];
        const phone = stage?.querySelector("[data-hero-phone]");
        const ad = stage?.querySelector("[data-hero-ad]");

        const playReel = (video) => {
          if (reduce || video.getAttribute("src")) return;
          const watch = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting || video.getAttribute("src")) return;
            video.src = video.dataset.src;
            video.play().catch(() => {});
          });
          watch.observe(video);
          timers.push(() => {
            watch.disconnect();
            video.pause();
          });
        };
        root.querySelectorAll("[data-reel]").forEach(playReel);

        const phase = root.querySelector("[data-hero-phase]");
        const canvas = stage?.querySelector("[data-hero-gl]");
        let releaseGL = () => {};
        let cancelGL = false;
        if (canvas) {
          import("../hero/webgl.js")
            .then(({ mountHeroScene }) => {
              if (cancelGL || !canvas.isConnected) return null;
              return mountHeroScene(canvas, {
                reduce,
                onPhase: (name) => {
                  phase?.querySelectorAll("[data-phase]").forEach((word) => {
                    word.classList.toggle("is-on", word.dataset.phase === name);
                  });
                },
              });
            })
            .then((release) => {
              if (cancelGL) {
                release?.();
                return;
              }
              if (release) {
                stage.classList.add("is-gl");
                releaseGL = release;
              } else if (!cancelGL) showFlat();
            })
            .catch(() => {
              if (!cancelGL) showFlat();
            });
        } else showFlat();
        timers.push(() => {
          cancelGL = true;
          releaseGL();
        });

        if (!reduce) {
          gsap.from(".hero-copy > *", { y: 14, autoAlpha: 0, duration: 0.55, stagger: 0.05 });
        }

        const showFlat = () => {
          stage?.classList.add("is-flat");
          if (!code || !site) return;
          const line = code.dataset.line || "";
          if (reduce) {
            code.hidden = true;
            gsap.set(site, { autoAlpha: 1 });
            gsap.set(parts, { autoAlpha: 1, y: 0 });
          } else {
            gsap.set(site, { autoAlpha: 0 });
            gsap.set(parts, { autoAlpha: 0, y: 10 });
            const proxy = { n: 0 };
            const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
            tl.from(".hero-browser", { y: 20, autoAlpha: 0, duration: 0.6 }, 0.05);
            tl.to(
              proxy,
              {
                n: line.length,
                duration: 1.35,
                ease: "none",
                onUpdate: () => {
                  code.textContent = line.slice(0, Math.round(proxy.n));
                },
              },
              0.4,
            );
            tl.to(code, { autoAlpha: 0, duration: 0.25 }, "+=0.15");
            tl.to(site, { autoAlpha: 1, duration: 0.25 });
            tl.to(parts, { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.07, ease: "power2.out" });
            tl.from(phone, { y: 32, autoAlpha: 0, duration: 0.55 }, "-=0.3");
            tl.from(ad, { y: -16, autoAlpha: 0, duration: 0.5 }, "-=0.25");
            tl.add(() => {
              gsap.to(phone, { y: -8, duration: 3.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
              gsap.to(ad, { y: 6, duration: 3.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
            });

            const onPointer = (event) => {
              const rect = stage.getBoundingClientRect();
              const dx = (event.clientX - rect.left) / rect.width - 0.5;
              const dy = (event.clientY - rect.top) / rect.height - 0.5;
              gsap.to(".hero-browser", { x: dx * -12, y: dy * -6, duration: 0.7, overwrite: "auto" });
              gsap.to(phone, { x: dx * 14, duration: 0.7, overwrite: "auto" });
              gsap.to(ad, { x: dx * 10, duration: 0.7, overwrite: "auto" });
            };
            stage.addEventListener("pointermove", onPointer);
            timers.push(() => stage.removeEventListener("pointermove", onPointer));
          }
        }

        const track = root.querySelector("[data-marquee]");
        if (track && !reduce) {
          const tween = gsap.to(track, { xPercent: -50, duration: 42, ease: "none", repeat: -1 });
          const band = track.parentElement;
          const pause = () => tween.pause();
          const play = () => tween.play();
          band.addEventListener("pointerenter", pause);
          band.addEventListener("pointerleave", play);
          timers.push(() => {
            band.removeEventListener("pointerenter", pause);
            band.removeEventListener("pointerleave", play);
          });
        }

        if (!reduce) {
          gsap.utils.toArray(root.querySelectorAll(".reveal")).forEach((el) => {
            if (el.closest(".home-hero")) return;
            gsap.from(el, {
              clipPath: "inset(10% 8% 10% 8% round 18px)",
              duration: 1.05,
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 88%" },
            });
          });
          gsap.from(".folio-card", {
            y: 24,
            autoAlpha: 0,
            duration: 0.7,
            stagger: 0.06,
            ease: "power3.out",
            scrollTrigger: { trigger: ".folio", start: "top 82%" },
          });
          gsap.from(".project", {
            y: 32,
            autoAlpha: 0,
            duration: 0.75,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: ".projects", start: "top 84%" },
          });
          const steps = [...root.querySelectorAll(".folio-steps span")];
          let step = 0;
          const mark = () => {
            steps.forEach((item, index) => item.classList.toggle("is-on", index === step));
            step = (step + 1) % steps.length;
          };
          if (steps.length) {
            mark();
            timers.push(setInterval(mark, 1400));
          }
        }
      }, root);

      return () => {
        timers.forEach((id) => (typeof id === "function" ? id() : clearInterval(id)));
        ctx.revert();
        document.body.classList.remove("is-home");
      };
    },
  };
}

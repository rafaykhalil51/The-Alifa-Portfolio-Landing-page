import { slides } from "../data/content.js";
import { esc } from "../util.js";

export function renderShowreel() {
  return {
    title: "Showreel — The Alifa",
    html: `
      <header class="page-hero plain">
        <p class="eyebrow">Original motion presentation</p>
        <h1>The company profile, intact.</h1>
        <p class="lede">These are the fourteen films from the existing portfolio. Nothing in the picture has been re-edited.</p>
      </header>
      <div class="stack">
        <div class="player">
          <div class="player-stage">
            <video playsinline preload="none" aria-label="Company profile motion slide"></video>
          </div>
          <div class="player-controls">
            <button type="button" data-dir="-1">Previous</button>
            <button type="button" data-play>Pause</button>
            <button type="button" data-replay>Replay</button>
            <button type="button" data-dir="1">Next</button>
            <button type="button" data-full>Full screen</button>
            <span data-count aria-live="polite"></span>
          </div>
          <div class="chapters" role="list">
            ${slides
              .map(
                (slide, index) => `
                  <button type="button" data-jump="${index}" role="listitem">${String(index + 1).padStart(2, "0")} ${esc(slide.chapter)}</button>`,
              )
              .join("")}
          </div>
          <p class="note" data-caption></p>
        </div>
      </div>
    `,
    mount(root) {
      const video = root.querySelector("video");
      const count = root.querySelector("[data-count]");
      const caption = root.querySelector("[data-caption]");
      const buttons = [...root.querySelectorAll("[data-jump]")];
      const playButton = root.querySelector("[data-play]");
      const params = new URLSearchParams(location.search);
      let index = Math.min(slides.length, Math.max(1, Number(params.get("slide")) || 1)) - 1;

      function load(next, autoplay) {
        index = (next + slides.length) % slides.length;
        const slide = slides[index];
        video.pause();
        video.src = slide.src;
        video.load();
        count.textContent = `Slide ${String(index + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
        caption.textContent = `${slide.chapter}. ${slide.title}`;
        buttons.forEach((button, buttonIndex) => {
          button.setAttribute("aria-pressed", String(buttonIndex === index));
        });
        if (autoplay) video.play().catch(() => {});
      }

      function onClick(event) {
        const button = event.target.closest("button");
        if (!button || !root.contains(button)) return;
        if (button.dataset.dir) load(index + Number(button.dataset.dir), true);
        if (button.hasAttribute("data-replay")) {
          video.currentTime = 0;
          video.play().catch(() => {});
        }
        if (button.hasAttribute("data-play")) {
          if (video.paused) video.play().catch(() => {});
          else video.pause();
        }
        if (button.dataset.jump) load(Number(button.dataset.jump), true);
        if (button.hasAttribute("data-full")) {
          const stage = root.querySelector(".player-stage");
          if (document.fullscreenElement) document.exitFullscreen();
          else stage.requestFullscreen?.();
        }
      }

      function onKey(event) {
        if (event.target.matches("input, textarea, select")) return;
        if (!document.body.contains(root)) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          load(index + 1, true);
        }
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          load(index - 1, true);
        }
        if (event.key.toLowerCase() === "r") {
          video.currentTime = 0;
          video.play().catch(() => {});
        }
        if (event.key.toLowerCase() === "f") root.querySelector("[data-full]")?.click();
      }

      function syncPlay() {
        playButton.textContent = video.paused ? "Play" : "Pause";
      }
      video.addEventListener("play", syncPlay);
      video.addEventListener("pause", syncPlay);
      root.addEventListener("click", onClick);
      document.addEventListener("keydown", onKey);
      video.addEventListener("ended", () => load(index + 1, true));
      load(index, true);

      return () => {
        root.removeEventListener("click", onClick);
        document.removeEventListener("keydown", onKey);
        video.pause();
        video.removeAttribute("src");
        video.load();
      };
    },
  };
}

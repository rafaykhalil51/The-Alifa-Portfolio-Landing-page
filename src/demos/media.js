export function mountPhones(root) {
  const videos = [...root.querySelectorAll("video[data-src]")];
  if (!videos.length) return () => {};
  const watcher = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) {
            video.src = video.dataset.src;
            video.load();
          }
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: "180px" },
  );
  videos.forEach((video) => watcher.observe(video));
  return () => {
    watcher.disconnect();
    videos.forEach((video) => {
      video.pause();
      video.removeAttribute("src");
      video.load();
    });
  };
}

export function phoneGallery(slides) {
  return `
    <div class="phones">
      ${slides
        .map(
          (slide, index) => `
            <figure class="phone">
              <div class="phone-shell">
                <video muted loop playsinline preload="none" data-src="${slide.src}" aria-label="${slide.chapter}: ${slide.title}"></video>
              </div>
              <figcaption>Agency film ${String(index + 1).padStart(2, "0")} — ${slide.chapter}. Not a client social post.</figcaption>
            </figure>
          `,
        )
        .join("")}
    </div>
  `;
}

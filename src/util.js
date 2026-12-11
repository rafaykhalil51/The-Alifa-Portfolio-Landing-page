export function prefersReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
  });
}

export function sourceList(items) {
  const unique = [...new Set(items)];
  return `<div class="sources">${unique.map((item) => `<p>${esc(item)}</p>`).join("")}</div>`;
}

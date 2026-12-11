import { agency } from "../data/content.js";
import { esc } from "../util.js";

export function mountChrome() {
  const foot = document.querySelector(".site-foot");
  foot.innerHTML = `
    <div class="foot-grid">
      <div>
        <img class="brand-logo" src="/media/brand/logo.png" alt="the alifa" width="132" height="40">
        <p>${esc(agency.descriptor)}. ${esc(agency.registered)}.</p>
      </div>
      <div>
        <a href="/work">Work</a>
        <a href="/showreel">Showreel</a>
        <a href="/about">Studio</a>
        <a href="/contact">Contact</a>
      </div>
      <div>
        <a href="mailto:${esc(agency.email)}">${esc(agency.email)}</a>
        <a href="${esc(agency.phoneHref)}">${esc(agency.phone)}</a>
        <a href="${esc(agency.site)}">thealifa.com</a>
      </div>
    </div>
    <p class="foot-note">Figures on this site are reproduced from The Alifa company profile film. They are reported figures, not independently audited results. The original motion presentation is the showreel.</p>
  `;

  const toggle = document.querySelector(".nav-toggle");
  toggle?.addEventListener("click", () => {
    const open = document.body.classList.toggle("nav-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

export function closeMenu() {
  document.body.classList.remove("nav-open");
  document.querySelector(".nav-toggle")?.setAttribute("aria-expanded", "false");
}

export function setActive(pathname) {
  document.querySelectorAll("#site-menu a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    const path = href.split("#")[0] || "/";
    const current = path !== "/#" && path !== "" && path === pathname;
    const service = pathname.startsWith("/services/") && href === pathname;
    if (current || service) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
}

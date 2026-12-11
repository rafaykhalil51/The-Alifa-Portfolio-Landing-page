import { agency, notes } from "../data/content.js";
import { esc } from "../util.js";

export function renderContact() {
  return {
    title: "Contact — The Alifa",
    html: `
      <header class="page-hero">
        <p class="eyebrow">Let’s connect</p>
        <h1>Let’s build your next growth chapter.</h1>
        <p class="lede">${esc(agency.tagline)}</p>
      </header>
      <div class="stack split">
        <form class="form" id="contact-form">
          <label>Name <input name="name" autocomplete="name" required></label>
          <label>Email <input name="email" type="email" autocomplete="email" required></label>
          <label>What should we look at? <textarea name="message" rows="6" required></textarea></label>
          <button class="btn" type="submit">Write the email</button>
          <p class="note">This opens your email app addressed to ${esc(agency.email)}. The site does not store the message.</p>
        </form>
        <div>
          <p><a href="mailto:${esc(agency.email)}">${esc(agency.email)}</a></p>
          <p><a href="${esc(agency.phoneHref)}">${esc(agency.phone)}</a></p>
          <p><a href="${esc(agency.site)}">${esc(agency.site.replace("https://", ""))}</a></p>
          <p>${esc(agency.calgary)}</p>
          <p>${esc(agency.karachi)}</p>
          <p class="note">${esc(notes.publicContact)}</p>
        </div>
      </div>
    `,
    mount(root) {
      const form = root.querySelector("#contact-form");
      function onSubmit(event) {
        event.preventDefault();
        const data = new FormData(form);
        const name = String(data.get("name") || "");
        const email = String(data.get("email") || "");
        const message = String(data.get("message") || "");
        const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
        const href = `mailto:${agency.email}?subject=${encodeURIComponent("Project enquiry for The Alifa")}&body=${encodeURIComponent(body)}`;
        window.location.href = href;
      }
      form?.addEventListener("submit", onSubmit);
      return () => form?.removeEventListener("submit", onSubmit);
    },
  };
}

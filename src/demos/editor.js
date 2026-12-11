import gsap from "gsap";
import { prefersReduced } from "../util.js";

const FINAL_TITLE = "We turn attention into growth.";

function documentFor(title, accent) {
  const safeTitle = title.replace(/[&<>]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[char]));
  return `<!doctype html>
<html>
<head>
<style>
  html, body { height: auto; }
  body { margin:0; background:#100b22; color:#f6f3ff; font-family: Georgia, serif; }
  main { padding: 28px; }
  small { letter-spacing:.18em; text-transform:uppercase; color:${accent}; }
  h1 { font-size: 40px; line-height:.95; margin:10px 0; }
  p { color:#c9c2e2; font-family: "Segoe UI", sans-serif; }
</style>
</head>
<body>
<main>
  <small>the alifa</small>
  <h1>${safeTitle || "…"}</h1>
  <p>Strategy. Creative. Technology. Performance.</p>
</main>
</body>
</html>`;
}

export function editorHtml() {
  return `
    <div class="editor" data-editor>
      <div class="editor-code">
        <div class="editor-bar"><i class="dot"></i><i class="dot"></i><i class="dot"></i> studio / index.html</div>
        <label class="sr" for="demo-title">Headline in the demonstration</label>
        <textarea id="demo-title" spellcheck="false" aria-describedby="demo-note"><h1></h1></textarea>
        <div class="accent-row">
          <label for="demo-accent">Accent</label>
          <input id="demo-accent" type="color" value="#8d6bff" />
        </div>
      </div>
      <div class="device-shell">
        <div class="device-bar"><span data-render-state>Waiting to render</span></div>
        <div class="device-tools">
          <button type="button" data-device="100%" aria-pressed="true">Desktop</button>
          <button type="button" data-device="74%" aria-pressed="false">Tablet</button>
          <button type="button" data-device="42%" aria-pressed="false">Phone</button>
        </div>
        <div class="device-frame">
          <iframe title="Simulated live render of The Alifa studio demonstration"></iframe>
        </div>
      </div>
    </div>
    <p id="demo-note" class="note">Studio demonstration. The preview renders this page’s own line. It is not a client website.</p>
  `;
}

export function mountEditor(root) {
  const editor = root.querySelector("[data-editor]");
  if (!editor) return () => {};
  const area = editor.querySelector("#demo-title");
  const color = editor.querySelector("#demo-accent");
  const frame = editor.querySelector("iframe");
  const state = editor.querySelector("[data-render-state]");
  const buttons = [...editor.querySelectorAll("[data-device]")];

  function paint() {
    const match = area.value.match(/<h1>([\s\S]*?)<\/h1>/i);
    const title = match ? match[1] : area.value;
    frame.srcdoc = documentFor(title, color.value);
    state.textContent = "Rendered just now";
  }

  function onInput() {
    paint();
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      editor.querySelector(".device-frame").style.setProperty("--device", button.dataset.device);
    });
  });
  area.addEventListener("input", onInput);
  color.addEventListener("input", onInput);

  const open = "<h1>";
  const close = "</h1>";
  area.value = `${open}</h1>`;
  paint();

  let tween = null;
  if (!prefersReduced()) {
    const proxy = { n: 0 };
    tween = gsap.to(proxy, {
      n: FINAL_TITLE.length,
      duration: 1.6,
      ease: "none",
      onUpdate: () => {
        const count = Math.round(proxy.n);
        area.value = `${open}${FINAL_TITLE.slice(0, count)}${close}`;
        paint();
      },
    });
  } else {
    area.value = `${open}${FINAL_TITLE}${close}`;
    paint();
  }

  return () => tween?.kill();
}

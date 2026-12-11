import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { agency, googleCampaigns, leadFigures, metaClients, noraSearch } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

const LOOP = 18;

function canvasTexture(width, height, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d", { alpha: false });
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  const redraw = () => {
    paint(context, width, height);
    texture.needsUpdate = true;
  };
  redraw();
  return { texture, redraw, context, width, height };
}

function wrapText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let cursor = y;
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (context.measureText(next).width > maxWidth && line) {
      context.fillText(line, x, cursor);
      line = word;
      cursor += lineHeight;
    } else {
      line = next;
    }
  });
  if (line) context.fillText(line, x, cursor);
  return cursor;
}

const EDITOR_LINES = [
  { kind: "html", text: "<section class=\"hero\">" },
  { kind: "html", text: "  <h1>We turn attention into growth.</h1>" },
  { kind: "html", text: "  <p>Click. Connect. Convert.</p>" },
  { kind: "html", text: "</section>" },
  { kind: "css", text: ".hero { color: #14182c; }" },
  { kind: "css", text: ".hero h1 { letter-spacing: -0.04em; }" },
  { kind: "js", text: "const hero = document.querySelector('.hero');" },
  { kind: "js", text: "hero.classList.add('is-live');" },
];

function tokenColor(kind) {
  if (kind === "html") return "#d7d2f6";
  if (kind === "css") return "#b7b2e8";
  return "#918cde";
}

function paintEditor(context, width, height, progress) {
  context.fillStyle = "#14182c";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#1b1d32";
  context.fillRect(0, 0, width, 78);
  ["HTML", "CSS", "JS"].forEach((label, index) => {
    const active = (progress < 0.45 && index === 0) || (progress >= 0.45 && progress < 0.72 && index === 1) || (progress >= 0.72 && index === 2);
    context.fillStyle = active ? "#918cde" : "#3d445c";
    context.font = "700 26px Manrope, Segoe UI, sans-serif";
    context.fillText(label, 48 + index * 140, 50);
  });
  const total = EDITOR_LINES.reduce((sum, line) => sum + line.text.length, 0);
  let remaining = Math.round(total * progress);
  context.font = "500 34px Consolas, monospace";
  EDITOR_LINES.forEach((line, index) => {
    if (remaining <= 0) return;
    const shown = line.text.slice(0, remaining);
    remaining -= line.text.length;
    context.fillStyle = tokenColor(line.kind);
    context.fillText(shown, 48, 150 + index * 72);
  });
}

function paintPreview(context, width, height, assemble, fade) {
  const ink = (amount) => {
    context.globalAlpha = fade * amount;
  };
  ink(1);
  context.fillStyle = "#f4f6fb";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#918cde";
  context.fillRect(0, 0, width, 16);
  ink(Math.min(1, assemble * 2));
  context.fillStyle = "#514d96";
  context.font = "700 24px Manrope, Segoe UI, sans-serif";
  context.fillText("ILLUSTRATION", width - 280, 72);
  context.fillStyle = "#14182c";
  context.font = "700 36px Manrope, Segoe UI, sans-serif";
  context.fillText("the alifa", 56, 78);
  ink(Math.min(1, Math.max(0, assemble * 1.4)));
  context.font = "700 68px Manrope, Segoe UI, sans-serif";
  wrapText(context, agency.line, 56, 190, width - 120, 78);
  ink(Math.min(1, Math.max(0, (assemble - 0.35) * 2)));
  context.fillStyle = "#3d445c";
  context.font = "400 30px Inter, Segoe UI, sans-serif";
  context.fillText(agency.promise, 56, 390);
  ["Click", "Connect", "Convert"].forEach((label, index) => {
    ink(Math.min(1, Math.max(0, (assemble - 0.5 - index * 0.12) * 3)));
    const x = 56 + index * 300;
    context.fillStyle = "#ffffff";
    context.strokeStyle = "#e1e4ef";
    context.lineWidth = 2;
    context.beginPath();
    context.roundRect(x, height - 160, 260, 88, 18);
    context.fill();
    context.stroke();
    context.fillStyle = "#14182c";
    context.font = "700 30px Manrope, Segoe UI, sans-serif";
    context.fillText(label, x + 32, height - 106);
  });
  context.globalAlpha = 1;
}

function paintLaptop(context, width, height, time) {
  const loop = 16.5;
  const t = time % loop;
  const typeEnd = 7.2;
  const fadeInEnd = 8.5;
  const holdEnd = 13.4;
  let typeProgress = t < typeEnd ? t / typeEnd : 1;
  let previewAlpha = 0;
  let assemble = 0;
  if (t >= typeEnd && t < fadeInEnd) {
    previewAlpha = (t - typeEnd) / (fadeInEnd - typeEnd);
    assemble = previewAlpha;
  } else if (t >= fadeInEnd && t < holdEnd) {
    previewAlpha = 1;
    assemble = Math.min(1, (t - fadeInEnd) / 3.1);
  } else if (t >= holdEnd) {
    const fade = (t - holdEnd) / (loop - holdEnd);
    previewAlpha = 1 - fade;
    assemble = 1;
    typeProgress = 1 - fade;
  }
  paintEditor(context, width, height, typeProgress);
  if (previewAlpha > 0.01) paintPreview(context, width, height, assemble, previewAlpha);
}

function paintMonitor(context, width, height, time) {
  const nora = leadFigures.find((item) => item.slug === "nora-ev");
  const clicks = noraSearch.find((item) => item.label === "Clicks");
  const impressions = noraSearch.find((item) => item.label === "Impressions");
  const ctr = noraSearch.find((item) => item.label === "Average CTR");
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#f7f6fb";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#918cde";
  context.fillRect(0, 0, width, 14);
  context.fillStyle = "#514d96";
  context.font = "700 24px Manrope, Segoe UI, sans-serif";
  context.fillText("REPORTED  ·  DIGITAL MARKETING", 48, 64);
  context.fillStyle = "#14182c";
  context.font = "700 64px Manrope, Segoe UI, sans-serif";
  context.fillText(`Nora EV  +${nora.value}%`, 48, 148);
  context.fillStyle = "#5c647c";
  context.font = "500 24px Inter, Segoe UI, sans-serif";
  context.fillText("Reported lead figure", 48, 188);
  const stats = [
    [clicks.display, "Clicks"],
    [impressions.display, "Impressions"],
    [ctr.display, "Average CTR"],
  ];
  stats.forEach(([value, label], index) => {
    const x = 48 + index * 250;
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.roundRect(x, 214, 230, 92, 16);
    context.fill();
    context.fillStyle = "#14182c";
    context.font = "700 34px Manrope, Segoe UI, sans-serif";
    context.fillText(value, x + 20, 258);
    context.fillStyle = "#5c647c";
    context.font = "500 20px Inter, Segoe UI, sans-serif";
    context.fillText(label, x + 20, 288);
  });

  context.fillStyle = "#514d96";
  context.font = "700 20px Manrope, Segoe UI, sans-serif";
  context.fillText("ILLUSTRATIVE TREND", 48, 360);
  context.save();
  context.beginPath();
  context.rect(48, 378, 760, 220);
  context.clip();
  context.fillStyle = "#ffffff";
  context.fillRect(48, 378, 760, 220);
  context.beginPath();
  context.moveTo(48, 598);
  for (let x = 0; x <= 760; x += 8) {
    const u = x / 760;
    const wave = Math.sin(u * Math.PI * 4 + time * 0.9) * 36 + Math.sin(u * Math.PI * 2 + time * 0.45) * 22;
    context.lineTo(48 + x, 500 - wave);
  }
  context.lineTo(808, 598);
  context.closePath();
  context.fillStyle = "rgba(145, 140, 222, 0.28)";
  context.fill();
  context.beginPath();
  for (let x = 0; x <= 760; x += 8) {
    const u = x / 760;
    const wave = Math.sin(u * Math.PI * 4 + time * 0.9) * 36 + Math.sin(u * Math.PI * 2 + time * 0.45) * 22;
    const y = 500 - wave;
    if (x === 0) context.moveTo(48 + x, y);
    else context.lineTo(48 + x, y);
  }
  context.strokeStyle = "#514d96";
  context.lineWidth = 4;
  context.stroke();
  context.restore();

  const reported = ["nora-ev", "splendid-furnishings", "wash-maxx", "padel-park"].map((slug) => (
    leadFigures.find((item) => item.slug === slug)
  ));
  reported.forEach((item, index) => {
    const y = 630 + index * 58;
    const breathe = 0.94 + Math.sin(time * 1.1 + index) * 0.06;
    context.fillStyle = "#14182c";
    context.font = "600 22px Inter, Segoe UI, sans-serif";
    context.fillText(item.name, 48, y);
    context.fillStyle = "#ece7f8";
    context.beginPath();
    context.roundRect(430, y - 22, 280, 28, 8);
    context.fill();
    context.fillStyle = "#918cde";
    context.beginPath();
    context.roundRect(430, y - 22, 280 * (item.value / 100) * breathe, 28, 8);
    context.fill();
    context.fillStyle = "#14182c";
    context.font = "700 22px Manrope, Segoe UI, sans-serif";
    context.fillText(`+${item.value}%`, 724, y);
  });
  context.fillStyle = "#5c647c";
  context.font = "500 18px Inter, Segoe UI, sans-serif";
  context.fillText("Reported lead figures", 48, 868);

  const slot = (time / 6.5) % googleCampaigns.length;
  const index = Math.floor(slot);
  const mix = slot - index;
  const current = googleCampaigns[index];
  const next = googleCampaigns[(index + 1) % googleCampaigns.length];
  const drawCampaign = (campaign, alpha) => {
    context.save();
    context.globalAlpha = alpha;
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.roundRect(860, 214, 520, 360, 20);
    context.fill();
    context.fillStyle = "#514d96";
    context.font = "700 20px Manrope, Segoe UI, sans-serif";
    context.fillText("REPORTED  ·  GOOGLE ADS", 888, 262);
    context.fillStyle = "#14182c";
    context.font = "700 36px Manrope, Segoe UI, sans-serif";
    context.fillText(campaign.name, 888, 318);
    campaign.metrics.forEach((metric, metricIndex) => {
      const y = 370 + metricIndex * 46;
      context.fillStyle = "#5c647c";
      context.font = "500 20px Inter, Segoe UI, sans-serif";
      context.fillText(metric.label, 888, y);
      context.fillStyle = "#14182c";
      context.font = "700 22px Manrope, Segoe UI, sans-serif";
      context.fillText(metric.display, 1160, y);
    });
    context.restore();
  };
  drawCampaign(current, 1 - mix);
  drawCampaign(next, mix);

  context.fillStyle = "#514d96";
  context.font = "700 20px Manrope, Segoe UI, sans-serif";
  context.fillText("ILLUSTRATIVE PATH", 860, 620);
  ["Click", "Connect", "Convert"].forEach((label, step) => {
    const y = 650 + step * 70;
    const widthScale = [1, 0.74, 0.5][step];
    const pulse = 0.5 + 0.5 * Math.sin(time * 1.4 - step * 0.9);
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.roundRect(860, y, 520 * widthScale, 52, 26);
    context.fill();
    context.fillStyle = `rgba(145, 140, 222, ${0.35 + pulse * 0.55})`;
    context.beginPath();
    context.roundRect(860, y, 520 * widthScale, 52, 26);
    context.fill();
    context.fillStyle = "#14182c";
    context.font = "700 24px Manrope, Segoe UI, sans-serif";
    context.fillText(label, 888, y + 34);
  });
}

let socialReelCanvas = null;

function socialReel() {
  if (socialReelCanvas) return socialReelCanvas;
  const cardH = 460;
  const width = 720;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = metaClients.length * cardH;
  const context = canvas.getContext("2d", { alpha: false });
  context.fillStyle = "#f7f6fb";
  context.fillRect(0, 0, width, canvas.height);
  metaClients.forEach((name, index) => {
    const y = index * cardH;
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.roundRect(28, y + 12, width - 56, 420, 28);
    context.fill();
    context.fillStyle = "#918cde";
    context.beginPath();
    context.arc(78, y + 70, 24, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#14182c";
    context.font = "700 32px Manrope, Segoe UI, sans-serif";
    context.fillText(name, 118, y + 80);
    context.fillStyle = "#5c647c";
    context.font = "500 20px Inter, Segoe UI, sans-serif";
    context.fillText(index % 2 ? "Sponsored creative" : "Campaign preview", 118, y + 112);
    context.fillStyle = ["#918cde", "#6f6ab8", "#3c3480", "#c4b5ff"][index % 4];
    context.beginPath();
    context.roundRect(48, y + 142, width - 96, 200, 18);
    context.fill();
    context.fillStyle = "#f4f6fb";
    context.font = "700 36px Manrope, Segoe UI, sans-serif";
    context.fillText(agency.tagline, 72, y + 250);
    context.fillStyle = "#514d96";
    context.font = "700 20px Manrope, Segoe UI, sans-serif";
    context.fillText("ILLUSTRATION  ·  NOT A CLIENT POST", 48, y + 392);
  });
  socialReelCanvas = canvas;
  return canvas;
}

function paintPhone(context, width, height, time) {
  const cardH = 460;
  const total = metaClients.length * cardH;
  const scroll = (time * 78) % total;
  context.fillStyle = "#f7f6fb";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#918cde";
  context.fillRect(0, 0, width, 18);
  context.fillStyle = "#14182c";
  context.font = "700 40px Manrope, Segoe UI, sans-serif";
  context.fillText("Social", 36, 84);
  context.fillStyle = "#514d96";
  context.font = "700 22px Manrope, Segoe UI, sans-serif";
  context.fillText("ILLUSTRATION", width - 230, 80);
  metaClients.forEach((name, index) => {
    const x = 70 + index * 165;
    context.fillStyle = index === Math.floor(time) % metaClients.length ? "#918cde" : "#e7e4f8";
    context.beginPath();
    context.arc(x, 168, 36, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "#14182c";
    context.font = "600 20px Inter, Segoe UI, sans-serif";
    context.textAlign = "center";
    context.fillText(name.split(" ")[0], x, 230);
    context.textAlign = "left";
  });
  context.save();
  context.beginPath();
  context.rect(0, 260, width, height - 260);
  context.clip();
  const reel = socialReel();
  context.drawImage(reel, 0, 270 - scroll);
  context.drawImage(reel, 0, 270 - scroll + total);
  context.restore();
}

function metal(color, roughness = 0.22) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness: 0.86,
    roughness,
    envMapIntensity: 1.15,
  });
}

function makeDevice(kind, map) {
  const group = new THREE.Group();
  const inner = new THREE.Group();
  group.add(inner);
  if (kind === "browser") {
    const shell = new THREE.Mesh(new RoundedBoxGeometry(1.92, 1.28, 0.08, 3, 0.05), metal(0xe6eaf3, 0.32));
    shell.castShadow = true;
    shell.receiveShadow = true;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.64, 1.02),
      new THREE.MeshBasicMaterial({ map, toneMapped: false, transparent: true }),
    );
    screen.position.z = 0.045;
    [[-0.78, 0.5], [-0.66, 0.5], [-0.54, 0.5]].forEach(([x, y], index) => {
      const dot = new THREE.Mesh(
        new THREE.SphereGeometry(0.028, 12, 12),
        new THREE.MeshStandardMaterial({ color: [0xff5f57, 0xfebc2e, 0x28c840][index], metalness: 0.2, roughness: 0.4 }),
      );
      dot.position.set(x, y, 0.05);
      inner.add(dot);
    });
    inner.add(shell, screen);
    group.userData.screen = screen;
  }
  if (kind === "phone") {
    const body = new THREE.Mesh(new RoundedBoxGeometry(0.52, 1.02, 0.08, 4, 0.08), metal(0x1b1e2a, 0.28));
    body.castShadow = true;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.84),
      new THREE.MeshBasicMaterial({ map, toneMapped: false }),
    );
    screen.position.z = 0.045;
    inner.add(body, screen);
  }
  if (kind === "laptop") {
    const base = new THREE.Mesh(new RoundedBoxGeometry(1.62, 0.07, 1.08, 2, 0.03), metal(0xd5dae6, 0.3));
    base.castShadow = true;
    base.receiveShadow = true;
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.035, -0.5);
    lidPivot.rotation.x = -0.42;
    const lid = new THREE.Mesh(new RoundedBoxGeometry(1.58, 1.02, 0.06, 2, 0.02), metal(0xb7becc, 0.34));
    lid.castShadow = true;
    lid.position.y = 0.51;
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 0.84),
      new THREE.MeshBasicMaterial({ map, toneMapped: false }),
    );
    screen.position.set(0, 0.51, 0.034);
    lidPivot.add(lid, screen);
    inner.add(base, lidPivot);
  }
  return group;
}

function pose(group, value, at, timeline) {
  timeline.to(group.position, { x: value.x, y: value.y, z: value.z, duration: 1.7, ease: "power2.inOut" }, at);
  timeline.to(group.rotation, { y: value.ry, duration: 1.7, ease: "power2.inOut" }, at);
}

export function mountHeroScene(canvas, { reduce, onPhase }) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return null;
  }
  if (!renderer.getContext()) {
    renderer.dispose();
    return null;
  }

  const mobile = window.matchMedia("(max-width: 720px)").matches;
  const bin = [];
  const textures = [];
  renderer.setPixelRatio(mobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.shadowMap.enabled = !mobile;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  camera.position.set(0, 0.12, 6.5);
  const cameraRig = new THREE.Group();
  cameraRig.add(camera);
  scene.add(cameraRig);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;

  scene.add(new THREE.AmbientLight(0xe7e4f6, 0.55));
  const key = new THREE.DirectionalLight(0xfff8f2, 2.4);
  key.position.set(4.2, 6.2, 5);
  key.castShadow = !mobile;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = 18;
  key.shadow.camera.left = -4;
  key.shadow.camera.right = 4;
  key.shadow.camera.top = 4;
  key.shadow.camera.bottom = -4;
  scene.add(key);
  const rim = new THREE.SpotLight(0x918cde, 10, 14, 0.6, 0.45, 1);
  rim.position.set(-4.5, 2.4, -2);
  scene.add(rim);
  const pointerLight = new THREE.PointLight(0xb7b2e6, mobile ? 0 : 4, 7);
  pointerLight.position.set(0, 1, 2);
  scene.add(pointerLight);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(16, 16),
    new THREE.ShadowMaterial({ opacity: mobile ? 0 : 0.22 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -1.45;
  ground.receiveShadow = true;
  scene.add(ground);

  const laptopScreen = canvasTexture(960, 576, (context, width, height) => paintLaptop(context, width, height, 0));
  const monitorScreen = canvasTexture(960, 614, (context, width, height) => paintMonitor(context, width, height, 0));
  const phoneScreen = canvasTexture(480, 960, (context, width, height) => paintPhone(context, width, height, 2.4));
  const screenLogical = [
    [1440, 864],
    [1440, 920],
    [720, 1440],
  ];
  textures.push(laptopScreen.texture, monitorScreen.texture, phoneScreen.texture);

  const browser = makeDevice("browser", monitorScreen.texture);
  const phone = makeDevice("phone", phoneScreen.texture);
  const laptop = makeDevice("laptop", laptopScreen.texture);
  const screenSurfaces = [laptopScreen, monitorScreen, phoneScreen];
  const screenPainters = [
    (context, width, height, time) => paintLaptop(context, width, height, time),
    (context, width, height, time) => paintMonitor(context, width, height, time + 3.5),
    (context, width, height, time) => paintPhone(context, width, height, time + 1.2),
  ];
  let screenCursor = 0;
  const screenStamp = [0, 0, 0];
  const paintSurface = (index, time) => {
    const surface = screenSurfaces[index];
    const [logicalWidth, logicalHeight] = screenLogical[index];
    surface.context.setTransform(surface.width / logicalWidth, 0, 0, surface.height / logicalHeight, 0, 0);
    screenPainters[index](surface.context, logicalWidth, logicalHeight, time);
    surface.context.setTransform(1, 0, 0, 1, 0, 0);
    surface.texture.needsUpdate = true;
  };
  const paintScreens = (time) => {
    screenSurfaces.forEach((_, index) => paintSurface(index, time));
  };
  const paintNextScreen = (time) => {
    for (let step = 0; step < screenSurfaces.length; step += 1) {
      const index = (screenCursor + step) % screenSurfaces.length;
      if (time - screenStamp[index] < 0.12) continue;
      screenCursor = (index + 1) % screenSurfaces.length;
      screenStamp[index] = time;
      paintSurface(index, time);
      return;
    }
  };
  paintScreens(0);

  const click = {
    browser: { x: 0.55, y: 0.08, z: 0.5, ry: -0.28 },
    phone: { x: 1.72, y: -0.06, z: 0.62, ry: -0.28 },
    laptop: { x: -1.55, y: -0.36, z: -0.35, ry: 0.28 },
  };
  const connect = {
    browser: { x: 0.08, y: 0.18, z: 0.32, ry: -0.08 },
    phone: { x: 1.34, y: -0.08, z: 0.62, ry: -0.5 },
    laptop: { x: -1.68, y: -0.16, z: -0.2, ry: 0.34 },
  };
  const convert = {
    browser: { x: 0.28, y: 0.02, z: 0.78, ry: -0.04 },
    phone: { x: 1.74, y: -0.16, z: 1.02, ry: -0.28 },
    laptop: { x: -1.58, y: -0.22, z: -0.15, ry: 0.18 },
  };

  function apply(set) {
    [browser, phone, laptop].forEach((group, index) => {
      const value = [set.browser, set.phone, set.laptop][index];
      group.position.set(value.x, value.y, value.z);
      group.rotation.y = value.ry;
    });
  }
  apply(click);

  const sculptureMaterial = metal(0xd9d4f2, 0.12);
  sculptureMaterial.emissive = new THREE.Color(0x3a3268);
  sculptureMaterial.emissiveIntensity = 0.45;
  const sculpture = new THREE.Mesh(new THREE.TorusKnotGeometry(0.62, 0.16, 220, 20), sculptureMaterial);
  sculpture.castShadow = true;
  sculpture.position.set(-0.15, 0.95, -1.15);
  scene.add(sculpture, browser, phone, laptop);

  const nodePositions = [
    [-1.7, 0.85, -2.3],
    [-0.55, 1.25, -2.5],
    [0.7, 1.15, -2.4],
    [1.7, 0.6, -2.2],
    [1.2, -1.05, -2.15],
    [-1.05, -1.15, -2.35],
  ];
  const nodeMaterial = new THREE.MeshStandardMaterial({
    color: 0x918cde,
    emissive: 0x2a2458,
    metalness: 0.4,
    roughness: 0.35,
  });
  const nodes = new THREE.Group();
  nodePositions.forEach((position) => {
    const node = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 18), nodeMaterial);
    node.position.set(...position);
    nodes.add(node);
  });
  const linePairs = [];
  const linePositions = [];
  for (let index = 0; index < nodePositions.length; index += 1) {
    const next = nodePositions[(index + 1) % nodePositions.length];
    linePositions.push(...nodePositions[index], ...next);
    linePairs.push([nodePositions[index], next]);
  }
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const trails = new THREE.LineSegments(
    lineGeometry,
    new THREE.LineBasicMaterial({ color: 0xb7b2e8, transparent: true, opacity: 0.12 }),
  );
  scene.add(nodes, trails);
  const pulse = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xe4e0ff }),
  );
  scene.add(pulse);

  const particleCount = mobile ? 70 : 240;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleOrigin = new Float32Array(particleCount * 3);
  const particlePhase = new Float32Array(particleCount);
  for (let index = 0; index < particleCount; index += 1) {
    const offset = index * 3;
    particleOrigin[offset] = (Math.random() - 0.5) * 5.2;
    particleOrigin[offset + 1] = (Math.random() - 0.5) * 3.2;
    particleOrigin[offset + 2] = -1.1 - Math.random() * 1.8;
    particlePositions[offset] = particleOrigin[offset];
    particlePositions[offset + 1] = particleOrigin[offset + 1];
    particlePositions[offset + 2] = particleOrigin[offset + 2];
    particlePhase[index] = Math.random() * Math.PI * 2;
  }
  const particleAttribute = new THREE.BufferAttribute(particlePositions, 3);
  const particles = new THREE.Points(
    new THREE.BufferGeometry().setAttribute("position", particleAttribute),
    new THREE.PointsMaterial({ color: 0xd7d2f6, size: 0.045, transparent: true, opacity: 0.8, depthWrite: false }),
  );
  scene.add(particles);

  const cursor = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xf4f6fb }),
  );
  cursor.position.set(-0.55, 0.45, 1.1);
  scene.add(cursor);

  [sculpture.geometry, ground.geometry, particles.geometry, lineGeometry, cursor.geometry].forEach((geometry) => bin.push(geometry));

  let timeline = null;
  let scrollTween = null;
  let phase = "Click";
  const setPhase = (name) => {
    if (phase === name) return;
    phase = name;
    onPhase?.(name);
  };
  setPhase("Click");

  if (!reduce) {
    timeline = gsap.timeline({ repeat: -1 });
    const play = (set, at) => {
      pose(browser, set.browser, at, timeline);
      pose(phone, set.phone, at, timeline);
      pose(laptop, set.laptop, at, timeline);
    };
    play(connect, 5.3);
    timeline.to(trails.material, { opacity: 0.55, duration: 1.1 }, 5.6);
    timeline.to(cursor.material, { opacity: 0, duration: 0.4 }, 5.4);
    play(convert, 11.2);
    timeline.to(trails.material, { opacity: 0.2, duration: 1 }, 11.6);
    play(click, 16.1);
    timeline.to(cursor.material, { opacity: 1, duration: 0.4 }, 16.6);
    timeline.to(cursor.position, { x: 0.15, y: 0.2, z: 0.9, duration: 1.4, ease: "power2.inOut" }, 0.4);
    timeline.to(cursor.position, { x: -0.55, y: 0.45, z: 1.1, duration: 1.2, ease: "power2.inOut" }, 16.5);
    timeline.set({}, {}, LOOP);

    if (!mobile) {
      scrollTween = gsap.to(camera.position, {
        z: 7.15,
        ease: "none",
        scrollTrigger: { trigger: ".home-hero", start: "top top", end: "bottom top", scrub: true },
      });
    }
  } else {
    paintScreens(11);
  }

  cursor.material.transparent = true;

  let frame = 0;
  let running = true;
  let visible = true;
  let slowFrames = 0;
  let last = performance.now();
  let elapsed = 0;
  let pointerStamp = -10;
  const pointer = { x: 0, y: 0 };
  const deviceMotion = [
    { inner: browser.children[0], speed: 1.55, bob: 0.042, sway: 0.018, yaw: 0.055, pitch: 0.028, phase: 0.2 },
    { inner: phone.children[0], speed: 1.85, bob: 0.05, sway: 0.016, yaw: 0.07, pitch: 0.04, phase: 1.6 },
    { inner: laptop.children[0], speed: 1.25, bob: 0.034, sway: 0.014, yaw: 0.04, pitch: 0.022, phase: 2.5 },
  ];

  function resize() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const aspect = width / height;
    camera.aspect = aspect;
    const portrait = aspect < 1;
    camera.fov = portrait ? 42 : 30;
    camera.position.z = portrait ? 8.6 : 6.5;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  }

  function render(now) {
    if (!running) return;
    frame = requestAnimationFrame(render);
    const frameMs = now - last;
    last = now;
    if (!visible || document.hidden) return;
    if (frameMs > 28) slowFrames += 1;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (!mobile && slowFrames > 30 && renderer.getPixelRatio() > 1) {
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = false;
      slowFrames = 0;
    }
    const delta = Math.min(frameMs / 1000, 0.05);
    elapsed += delta;
    if (!reduce) {
      const time = elapsed;
      sculpture.rotation.y = time * 0.5;
      sculpture.rotation.x = Math.sin(time * 0.55) * 0.14;
      sculpture.rotation.z = Math.sin(time * 0.22) * 0.05;
      deviceMotion.forEach((item) => {
        const t = time * item.speed + item.phase;
        item.inner.position.y = Math.sin(t) * item.bob;
        item.inner.position.x = Math.sin(t * 0.67 + 0.8) * item.sway;
        item.inner.rotation.y = Math.sin(t * 0.58) * item.yaw;
        item.inner.rotation.x = Math.sin(t * 0.43 + 0.4) * item.pitch;
        item.inner.rotation.z = Math.sin(t * 0.31) * item.yaw * 0.35;
      });
      particles.rotation.y = time * 0.055;
      for (let index = 0; index < particleCount; index += 1) {
        const offset = index * 3;
        const phase = particlePhase[index];
        particlePositions[offset] = particleOrigin[offset] + Math.sin(time * 0.62 + phase) * 0.16;
        particlePositions[offset + 1] = particleOrigin[offset + 1] + Math.cos(time * 0.48 + phase) * 0.12;
        particlePositions[offset + 2] = particleOrigin[offset + 2] + Math.sin(time * 0.36 + phase * 1.7) * 0.08;
      }
      particleAttribute.needsUpdate = true;
      const loopTime = timeline ? timeline.time() % LOOP : 0;
      if (loopTime < 6) setPhase("Click");
      else if (loopTime < 12) setPhase("Connect");
      else if (loopTime < 16.1) setPhase("Convert");
      else setPhase("Click");
      const pulseRate = 1.05;
      const hop = linePairs[Math.floor(time * pulseRate) % linePairs.length];
      const along = (time * pulseRate) % 1;
      pulse.position.set(
        hop[0][0] + (hop[1][0] - hop[0][0]) * along,
        hop[0][1] + (hop[1][1] - hop[0][1]) * along,
        hop[0][2] + (hop[1][2] - hop[0][2]) * along,
      );
      if (time - pointerStamp > 0.8) {
        const release = 1 - Math.exp(-2.2 * delta);
        pointer.x += (0 - pointer.x) * release;
        pointer.y += (0 - pointer.y) * release;
      }
      const blend = 1 - Math.exp(-2.6 * delta);
      const aimY = Math.sin(time * 0.22) * 0.14 + pointer.x * 0.1;
      const aimX = Math.sin(time * 0.15 + 0.7) * 0.045 + pointer.y * -0.055;
      cameraRig.rotation.y += (aimY - cameraRig.rotation.y) * blend;
      cameraRig.rotation.x += (aimX - cameraRig.rotation.x) * blend;
      cameraRig.position.z = Math.sin(time * 0.1) * 0.26;
      cameraRig.position.x = Math.sin(time * 0.16 + 0.4) * 0.1;
      const lightBlend = 1 - Math.exp(-1.8 * delta);
      const lightX = Math.sin(time * 0.38) * 1.15 + pointer.x * 1.3;
      const lightY = 1.15 + Math.sin(time * 0.27) * 0.38 + pointer.y * -0.7;
      pointerLight.position.x += (lightX - pointerLight.position.x) * lightBlend;
      pointerLight.position.y += (lightY - pointerLight.position.y) * lightBlend;
      const rimAngle = time * 0.24;
      rim.position.set(Math.cos(rimAngle) * 4.4, 2.2 + Math.sin(time * 0.3) * 0.35, Math.sin(rimAngle) * 3.1 - 1.2);
      rim.intensity = 9.2 + Math.sin(time * 0.55) * 1.4;
      key.intensity = 2.3 + Math.sin(time * 0.33) * 0.18;
      paintNextScreen(time);
    }
    renderer.render(scene, camera);
  }

  const hero = canvas.closest(".home-hero");
  const onPointer = (event) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
    pointerStamp = elapsed;
  };
  const onPointerLeave = () => {
    pointerStamp = -10;
  };
  if (!reduce) {
    hero.addEventListener("pointermove", onPointer);
    hero.addEventListener("pointerleave", onPointerLeave);
  }

  const onVisibility = () => {
    visible = !document.hidden && visibleFlag;
  };
  let visibleFlag = true;
  const observer = new IntersectionObserver(([entry]) => {
    visibleFlag = entry.isIntersecting;
    visible = visibleFlag && !document.hidden;
    if (timeline) {
      if (visible) timeline.resume();
      else timeline.pause();
    }
  });
  observer.observe(canvas);
  document.addEventListener("visibilitychange", onVisibility);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas.parentElement);
  resize();
  document.fonts?.ready.then(() => {
    paintScreens(reduce ? 11 : elapsed);
    if (reduce) renderer.render(scene, camera);
  });
  if (reduce) renderer.render(scene, camera);
  else frame = requestAnimationFrame(render);

  return () => {
    running = false;
    cancelAnimationFrame(frame);
    timeline?.kill();
    scrollTween?.scrollTrigger?.kill();
    scrollTween?.kill();
    observer.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    if (!reduce) {
      hero.removeEventListener("pointermove", onPointer);
      hero.removeEventListener("pointerleave", onPointerLeave);
    }
    textures.forEach((texture) => texture.dispose());
    environment.dispose();
    pmrem.dispose();
    scene.traverse((object) => {
      object.geometry?.dispose();
      if (Array.isArray(object.material)) object.material.forEach((item) => item.dispose());
      else object.material?.dispose();
    });
    bin.forEach((geometry) => geometry.dispose());
    renderer.dispose();
  };
}

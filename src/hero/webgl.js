import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { agency, leadFigures, noraSearch } from "../data/content.js";

gsap.registerPlugin(ScrollTrigger);

const LOOP = 18;

function canvasTexture(width, height, paint) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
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

function paintSite(context, width, height) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#f4f6fb";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#918cde";
  context.fillRect(0, 0, width, 14);
  context.fillStyle = "#514d96";
  context.font = "700 22px Manrope, Segoe UI, sans-serif";
  context.fillText("ILLUSTRATION", width - 230, 58);
  context.fillStyle = "#14182c";
  context.font = "700 34px Manrope, Segoe UI, sans-serif";
  context.fillText("the alifa", 48, 78);
  context.font = "700 64px Manrope, Segoe UI, sans-serif";
  wrapText(context, agency.line, 48, 170, width - 96, 74);
  context.fillStyle = "#3d445c";
  context.font = "400 28px Inter, Segoe UI, sans-serif";
  context.fillText(agency.promise, 48, 340);
  const labels = ["Click", "Connect", "Convert"];
  labels.forEach((label, index) => {
    const x = 120 + index * 270;
    context.fillStyle = "#ffffff";
    context.strokeStyle = "#e1e4ef";
    context.lineWidth = 2;
    context.beginPath();
    context.roundRect(x, height - 138, 220, 78, 16);
    context.fill();
    context.stroke();
    context.fillStyle = "#14182c";
    context.font = "700 28px Manrope, Segoe UI, sans-serif";
    context.fillText(label, x + 28, height - 96);
  });
}

function paintCode(context, width, height, progress) {
  const source = `<section>\n  <h1>${agency.line}</h1>\n  <p>${agency.tagline}</p>\n</section>`;
  const count = Math.max(0, Math.min(source.length, Math.round(source.length * progress)));
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#14182c";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#c9c4ef";
  context.font = "500 34px Consolas, monospace";
  const shown = source.slice(0, count);
  shown.split("\n").forEach((line, index) => {
    context.fillText(line, 48, 90 + index * 52);
  });
}

function paintDash(context, width, height) {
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
  context.font = "700 22px Manrope, Segoe UI, sans-serif";
  context.fillText("REPORTED  ·  NORA EV", 48, 64);
  context.fillStyle = "#14182c";
  context.font = "700 92px Manrope, Segoe UI, sans-serif";
  context.fillText(`+${nora.value}%`, 48, 180);
  context.fillStyle = "#3d445c";
  context.font = "500 26px Inter, Segoe UI, sans-serif";
  context.fillText("Reported lead figure", 48, 224);
  const stats = [
    [clicks.display, "Clicks"],
    [impressions.display, "Impressions"],
    [ctr.display, "Average CTR"],
  ];
  stats.forEach(([value, label], index) => {
    const x = 48 + index * 300;
    context.fillStyle = "#ffffff";
    context.beginPath();
    context.roundRect(x, 280, 270, 120, 18);
    context.fill();
    context.fillStyle = "#14182c";
    context.font = "700 40px Manrope, Segoe UI, sans-serif";
    context.fillText(value, x + 24, 340);
    context.fillStyle = "#5c647c";
    context.font = "500 22px Inter, Segoe UI, sans-serif";
    context.fillText(label, x + 24, 374);
  });
}

function paintPhone(context, width, height) {
  context.clearRect(0, 0, width, height);
  context.fillStyle = "#f7f6fb";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#918cde";
  context.fillRect(0, 0, width, 16);
  context.fillStyle = "#514d96";
  context.font = "700 28px Manrope, Segoe UI, sans-serif";
  context.fillText("ILLUSTRATION", 36, 78);
  context.fillStyle = "#14182c";
  context.font = "700 48px Manrope, Segoe UI, sans-serif";
  wrapText(context, agency.line, 36, 170, width - 72, 58);
  ["Click", "Connect", "Convert"].forEach((label, index) => {
    const y = 460 + index * 100;
    context.fillStyle = "#e7e4f8";
    context.beginPath();
    context.roundRect(36, y, width - 72, 76, 38);
    context.fill();
    context.fillStyle = "#3c3480";
    context.font = "700 32px Manrope, Segoe UI, sans-serif";
    context.fillText(label, 64, y + 48);
  });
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

  const code = canvasTexture(1024, 640, (context, width, height) => paintCode(context, width, height, 0));
  const site = canvasTexture(1024, 640, paintSite);
  const dash = canvasTexture(1024, 640, paintDash);
  const phoneFace = canvasTexture(640, 1100, paintPhone);
  textures.push(code.texture, site.texture, dash.texture, phoneFace.texture);

  const browser = makeDevice("browser", code.texture);
  const phone = makeDevice("phone", phoneFace.texture);
  const laptop = makeDevice("laptop", site.texture);
  const screenMaterial = browser.userData.screen.material;

  const click = {
    browser: { x: 0.42, y: 0.08, z: 0.45, ry: -0.38 },
    phone: { x: 1.7, y: -0.06, z: 0.62, ry: -0.28 },
    laptop: { x: -1.32, y: -0.42, z: -0.45, ry: 0.48 },
  };
  const connect = {
    browser: { x: -0.15, y: 0.22, z: 0.2, ry: -0.12 },
    phone: { x: 1.22, y: -0.08, z: 0.55, ry: -0.62 },
    laptop: { x: -1.38, y: -0.12, z: 0.15, ry: 0.72 },
  };
  const convert = {
    browser: { x: 0.12, y: 0.02, z: 0.85, ry: -0.06 },
    phone: { x: 1.68, y: -0.18, z: 1.02, ry: -0.32 },
    laptop: { x: -1.08, y: -0.28, z: 0.2, ry: 0.26 },
  };

  function apply(set) {
    [browser, phone, laptop].forEach((group, index) => {
      const value = [set.browser, set.phone, set.laptop][index];
      group.position.set(value.x, value.y, value.z);
      group.rotation.y = value.ry;
    });
  }
  apply(click);
  screenMaterial.transparent = true;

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
  for (let index = 0; index < particleCount; index += 1) {
    particlePositions[index * 3] = (Math.random() - 0.5) * 5.2;
    particlePositions[index * 3 + 1] = (Math.random() - 0.5) * 3.2;
    particlePositions[index * 3 + 2] = -1.1 - Math.random() * 1.8;
  }
  const particles = new THREE.Points(
    new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(particlePositions, 3)),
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

  const typeState = { progress: 0 };
  let timeline = null;
  let scrollTween = null;
  let phase = "Click";
  const setPhase = (name) => {
    if (phase === name) return;
    phase = name;
    onPhase?.(name);
  };
  setPhase("Click");

  const redrawCode = () => {
    code.context.clearRect(0, 0, code.width, code.height);
    paintCode(code.context, code.width, code.height, typeState.progress);
    code.texture.needsUpdate = true;
  };

  if (!reduce) {
    timeline = gsap.timeline({ repeat: -1 });
    const play = (set, at) => {
      pose(browser, set.browser, at, timeline);
      pose(phone, set.phone, at, timeline);
      pose(laptop, set.laptop, at, timeline);
    };
    timeline.to(typeState, { progress: 1, duration: 2.1, ease: "none", onUpdate: redrawCode }, 0.35);
    timeline.call(() => fadeScreen(site.texture), [], 2.7);
    play(connect, 5.3);
    timeline.to(trails.material, { opacity: 0.55, duration: 1.1 }, 5.6);
    timeline.to(cursor.material, { opacity: 0, duration: 0.4 }, 5.4);
    play(convert, 11.2);
    timeline.call(() => fadeScreen(dash.texture), [], 11.5);
    timeline.to(trails.material, { opacity: 0.2, duration: 1 }, 11.6);
    play(click, 16.1);
    timeline.call(() => {
      typeState.progress = 0;
      fadeScreen(code.texture);
      redrawCode();
    }, null, 16.3);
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
    fadeScreen(site.texture);
  }

  function fadeScreen(texture) {
    gsap.to(screenMaterial, {
      opacity: 0,
      duration: reduce ? 0 : 0.28,
      onComplete: () => {
        screenMaterial.map = texture;
        texture.needsUpdate = true;
        gsap.to(screenMaterial, { opacity: 1, duration: reduce ? 0 : 0.35 });
      },
    });
  }

  cursor.material.transparent = true;

  let frame = 0;
  let running = true;
  let visible = true;
  let slowFrames = 0;
  let last = performance.now();
  const pointer = { x: 0, y: 0 };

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
    if (!visible || document.hidden) return;
    const delta = now - last;
    last = now;
    if (delta > 28) slowFrames += 1;
    else slowFrames = Math.max(0, slowFrames - 1);
    if (!mobile && slowFrames > 30 && renderer.getPixelRatio() > 1) {
      renderer.setPixelRatio(1);
      renderer.shadowMap.enabled = false;
      slowFrames = 0;
    }
    const time = now * 0.001;
    if (!reduce) {
      sculpture.rotation.y = time * 0.28;
      sculpture.rotation.x = Math.sin(time * 0.35) * 0.12;
      browser.children[0].position.y = Math.sin(time * 0.9) * 0.03;
      phone.children[0].position.y = Math.sin(time * 1.1 + 1) * 0.035;
      laptop.children[0].position.y = Math.sin(time * 0.8 + 2) * 0.025;
      particles.rotation.y = time * 0.03;
      const loopTime = timeline ? timeline.time() % LOOP : 0;
      if (loopTime < 6) setPhase("Click");
      else if (loopTime < 12) setPhase("Connect");
      else if (loopTime < 16.1) setPhase("Convert");
      else setPhase("Click");
      const hop = linePairs[Math.floor(time * 0.6) % linePairs.length];
      const along = (time * 0.6) % 1;
      pulse.position.set(
        hop[0][0] + (hop[1][0] - hop[0][0]) * along,
        hop[0][1] + (hop[1][1] - hop[0][1]) * along,
        hop[0][2] + (hop[1][2] - hop[0][2]) * along,
      );
      cameraRig.rotation.y += (pointer.x * 0.16 - cameraRig.rotation.y) * 0.05;
      cameraRig.rotation.x += (pointer.y * -0.08 - cameraRig.rotation.x) * 0.05;
      pointerLight.position.x += (pointer.x * 2.2 - pointerLight.position.x) * 0.06;
      pointerLight.position.y += (1.2 + pointer.y * -1.2 - pointerLight.position.y) * 0.06;
    }
    renderer.render(scene, camera);
  }

  const hero = canvas.closest(".home-hero");
  const onPointer = (event) => {
    const rect = hero.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width - 0.5;
    pointer.y = (event.clientY - rect.top) / rect.height - 0.5;
  };
  if (!reduce) hero.addEventListener("pointermove", onPointer);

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
    site.redraw();
    dash.redraw();
    phoneFace.redraw();
    redrawCode();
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
    if (!reduce) hero.removeEventListener("pointermove", onPointer);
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

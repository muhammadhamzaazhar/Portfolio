import {
  AdditiveBlending,
  BufferGeometry,
  CanvasTexture,
  Color,
  EdgesGeometry,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  TorusGeometry,
  WebGLRenderer,
} from "three";

const CAMERA_Z = 10;
const FOV = 42;
const CORE_RADIUS = 2.6;
const CORE_TO_ANCHOR = 0.56;

const makeDotTexture = () => {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.85)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return new CanvasTexture(canvas);
};

export function createHeroScene(canvas, { accent, accent2, anchor, reducedMotion = false }) {
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.autoClear = false;

  const sky = new Scene();
  const skyCamera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  skyCamera.position.set(0, 0, CAMERA_Z);

  const scene = new Scene();
  const camera = new PerspectiveCamera(FOV, 1, 0.1, 100);
  camera.position.set(0, 0, CAMERA_Z);

  const accentColor = new Color(accent);
  const accent2Color = new Color(accent2);
  const dotTexture = makeDotTexture();
  const disposables = [dotTexture];
  const track = (...items) => {
    disposables.push(...items);
    return items[0];
  };

  const glowDot = (color, size) =>
    track(
      new PointsMaterial({
        color,
        size,
        map: dotTexture,
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      })
    );

  const rig = new Group();
  const core = new Group();
  rig.add(core);
  scene.add(rig);

  const sphereGeometry = track(new IcosahedronGeometry(CORE_RADIUS, 1));
  core.add(
    new LineSegments(
      track(new EdgesGeometry(sphereGeometry)),
      track(new LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.24 }))
    )
  );
  core.add(new Points(sphereGeometry, glowDot(accentColor, 0.13)));

  const makeRing = ({ radius, tube, color, opacity, tilt, roll, speed }) => {
    const holder = new Group();
    holder.rotation.set(tilt, 0, roll, "ZXY");
    const ring = new Mesh(
      track(new TorusGeometry(radius, tube, 8, 240)),
      track(new MeshBasicMaterial({ color, transparent: true, opacity }))
    );
    const satelliteGeometry = track(new BufferGeometry());
    satelliteGeometry.setAttribute("position", new Float32BufferAttribute([radius, 0, 0], 3));
    ring.add(new Points(satelliteGeometry, glowDot(color, 0.32)));
    holder.add(ring);
    rig.add(holder);
    return { ring, speed };
  };

  const rings = [
    makeRing({
      radius: 3.3,
      tube: 0.012,
      color: accentColor,
      opacity: 0.4,
      tilt: 1.22,
      roll: 0.3,
      speed: 0.32,
    }),
    makeRing({
      radius: 3.75,
      tube: 0.009,
      color: accent2Color,
      opacity: 0.34,
      tilt: 1.3,
      roll: -0.42,
      speed: -0.22,
    }),
  ];
  rings[1].ring.rotation.z = Math.PI;

  const isSmall = window.innerWidth < 768;
  const count = isSmall ? 320 : 950;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const white = new Color("#ffffff");
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 34;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
    positions[i * 3 + 2] = -8 + Math.random() * 12;
    const roll = Math.random();
    const color = roll < 0.5 ? accentColor : roll < 0.8 ? accent2Color : white;
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }
  const sparkGeometry = track(new BufferGeometry());
  sparkGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  sparkGeometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  const sparkMaterial = track(
    new PointsMaterial({
      size: 0.07,
      map: dotTexture,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
      blending: AdditiveBlending,
    })
  );
  const sparks = new Points(sparkGeometry, sparkMaterial);
  sky.add(sparks);

  let width = 1;
  let height = 1;
  let unitsPerPx = 1;
  let anchorKey = "";

  const syncAnchor = () => {
    if (!anchor) return;
    const canvasRect = canvas.getBoundingClientRect();
    const rect = anchor.getBoundingClientRect();
    if (!rect.width) return;
    const cx = rect.left + rect.width / 2 - canvasRect.left;
    const cy = rect.top + rect.height / 2 - canvasRect.top;
    const key = `${width}x${height}|${cx.toFixed(1)}|${cy.toFixed(1)}|${rect.width.toFixed(1)}`;
    if (key === anchorKey) return;
    anchorKey = key;

    camera.setViewOffset(width, height, width / 2 - cx, height / 2 - cy, width, height);
    camera.updateProjectionMatrix();
    rig.scale.setScalar((rect.width * CORE_TO_ANCHOR * unitsPerPx) / CORE_RADIUS);
  };

  const layout = () => {
    width = canvas.clientWidth || 1;
    height = canvas.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmall ? 1.5 : 1.75));
    renderer.setSize(width, height, false);

    for (const cam of [skyCamera, camera]) {
      cam.aspect = width / height;
      cam.updateProjectionMatrix();
    }

    const visibleHeight = 2 * Math.tan((FOV * Math.PI) / 360) * CAMERA_Z;
    unitsPerPx = visibleHeight / height;

    if (anchor) {
      anchorKey = "";
      syncAnchor();
    } else {
      camera.clearViewOffset();
      rig.position.set(visibleHeight * camera.aspect * 0.22, 0, 0);
    }
  };

  layout();

  const render = () => {
    renderer.clear();
    renderer.render(sky, skyCamera);
    renderer.render(scene, camera);
  };

  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  const onPointerMove = (event) => {
    target.x = event.clientX / window.innerWidth - 0.5;
    target.y = event.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener("pointermove", onPointerMove, { passive: true });

  let frameId = 0;
  let running = false;
  let visible = true;
  let last = performance.now();
  let elapsed = 0;

  const tick = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    elapsed += dt;

    core.rotation.y += dt * 0.12;
    core.rotation.x += dt * 0.04;
    for (const { ring, speed } of rings) ring.rotation.z += dt * speed;
    sparks.rotation.y += dt * 0.008;
    sparks.position.y = Math.sin(elapsed * 0.25) * 0.2;
    sparkMaterial.opacity = 0.65 + Math.sin(elapsed * 1.6) * 0.12;

    current.x += (target.x - current.x) * 0.045;
    current.y += (target.y - current.y) * 0.045;
    rig.rotation.y = current.x * 0.4;
    rig.rotation.x = current.y * 0.25;
    sparks.position.x = -current.x * 0.6;

    syncAnchor();
    render();
    frameId = requestAnimationFrame(tick);
  };

  const start = () => {
    if (running || reducedMotion || !visible || document.hidden) return;
    running = true;
    last = performance.now();
    frameId = requestAnimationFrame(tick);
  };

  const stop = () => {
    running = false;
    cancelAnimationFrame(frameId);
  };

  let disposed = false;
  const refresh = () => {
    if (disposed) return;
    syncAnchor();
    if (!running) render();
  };

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
    else stop();
  });
  intersection.observe(canvas);

  const onVisibility = () => (document.hidden ? stop() : start());
  document.addEventListener("visibilitychange", onVisibility);

  const resizeObserver = new ResizeObserver(() => {
    layout();
    if (!running) render();
  });
  resizeObserver.observe(canvas);
  if (anchor) resizeObserver.observe(anchor);

  window.addEventListener("load", refresh);
  document.fonts?.ready.then(refresh).catch(() => {});

  render();
  start();

  return () => {
    disposed = true;
    stop();
    intersection.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("load", refresh);
    document.removeEventListener("visibilitychange", onVisibility);
    disposables.forEach((item) => item.dispose());
    renderer.dispose();
  };
}

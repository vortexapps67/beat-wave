import * as THREE from 'three';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

const BAR_X = [66, 85, 106, 128, 150, 172, 194, 214, 234];
const BAR_H = [13, 28, 60, 98, 142, 98, 60, 30, 13];
const U = 1 / 50;
const BAR_R = 6.6 * U;

function makeGlowTex(stops) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, a]) => r.addColorStop(o, `rgba(255,255,255,${a})`));
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function buildStudioEnv(renderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color('#060608');
  const panel = (w, h, x, y, z, intensity) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#ffffff').multiplyScalar(intensity),
        side: THREE.DoubleSide,
      })
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    studio.add(m);
  };
  panel(1.6, 10, -6, 1, 3, 5.2);
  panel(0.9, 10, 6, 0, 2, 4.4);
  panel(12, 1.6, 0, 6, 1, 3.6);
  panel(6, 3.5, -1, 3.5, 8, 2.0);
  panel(12, 0.8, 0, -5, 3, 1.6);
  panel(2.2, 8, -3, 0, -7, 2.6);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(studio, 0.025).texture;
  pm.dispose();
  return env;
}

function initAmbient3D() {
  const canvas = $('#bw-sub-canvas');
  if (!canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    return;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.z = 12;
  scene.environment = buildStudioEnv(renderer);

  const key = new THREE.DirectionalLight('#ffffff', 2.4);
  key.position.set(-4, 5, 7);
  const rim = new THREE.DirectionalLight('#f5f5f7', 2.8);
  rim.position.set(6, 2, -3);
  const fill = new THREE.AmbientLight('#a1a1aa', 0.45);
  scene.add(key, rim, fill);

  const mat = new THREE.MeshPhysicalMaterial({
    color: '#eceef2',
    metalness: 0.94,
    roughness: 0.14,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.8,
  });

  const waveGroup = new THREE.Group();
  scene.add(waveGroup);

  const bars = BAR_X.map((x, i) => {
    const bh = BAR_H[i] * U;
    const body = Math.max(0.001, bh - BAR_R * 2);
    const mesh = new THREE.Mesh(new THREE.CapsuleGeometry(BAR_R, body, 12, 24), mat);
    mesh.position.set((x - 150) * U * 1.18, 0, -Math.abs(i - 4) * 0.08);
    waveGroup.add(mesh);
    return { mesh, baseLen: bh };
  });

  /* Subtle monochrome dust field */
  const N = innerWidth < 800 ? 70 : 140;
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 18;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
    pos[i * 3 + 2] = -Math.random() * 6 - 0.5;
    seed[i] = 0.06 + Math.random() * 0.22;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: makeGlowTex([[0, 1], [0.4, 0.45], [1, 0]]),
      size: 0.055,
      color: '#e4e4e7',
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(dust);

  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 800 ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  const mouse = { x: 0, y: 0, sx: 0, sy: 0 };
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      mouse.x = (e.clientX / innerWidth) * 2 - 1;
      mouse.y = (e.clientY / innerHeight) * 2 - 1;
    },
    { passive: true }
  );

  let clock = 0;
  let last = performance.now();
  let sp = 0;

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (document.hidden) return;

    const maxS = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const goal = clamp(scrollY / maxS);
    sp = reduce ? goal : lerp(sp, goal, 1 - Math.exp(-dt * 6));
    if (!reduce) clock += dt;

    const k = 1 - Math.exp(-dt * 5);
    mouse.sx = lerp(mouse.sx, reduce ? 0 : mouse.x, k);
    mouse.sy = lerp(mouse.sy, reduce ? 0 : mouse.y, k);

    const heroFade = 1 - clamp(scrollY / (innerHeight * 0.95));
    const baseScale = camera.aspect < 0.85 ? 0.82 : 1.18;
    waveGroup.scale.setScalar(baseScale * lerp(0.84, 1, heroFade));
    waveGroup.position.set(0, lerp(0.55, 0.15, heroFade), lerp(-3.5, -1.8, heroFade));
    waveGroup.rotation.set(
      -mouse.sy * 0.12 + sp * 0.25,
      mouse.sx * 0.22 + (reduce ? 0 : Math.sin(clock * 0.35) * 0.14),
      0
    );

    bars.forEach((b, i) => {
      const wave = reduce ? 1 : 1 + Math.sin(clock * 1.9 - i * 0.65) * 0.1;
      b.mesh.scale.y = wave;
    });

    canvas.style.opacity = String(lerp(0.14, 0.42, heroFade));

    if (!reduce) {
      for (let i = 0; i < N; i++) {
        pos[i * 3 + 1] += seed[i] * dt * 0.25;
        if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5;
      }
      dustGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(frame);
}

function initReveals() {
  const els = $$('[data-bw-reveal]');
  if (!els.length) return;
  if (reduce) {
    els.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

function initProgress() {
  const bar = $('#bw-sub-progress');
  if (!bar) return;
  const update = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.style.transform = `scaleX(${clamp(scrollY / max).toFixed(4)})`;
  };
  addEventListener('scroll', update, { passive: true });
  update();
}

const boot = () => {
  initAmbient3D();
  initReveals();
  initProgress();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

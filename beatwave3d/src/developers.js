import * as THREE from 'three';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

/* Soft radial glow texture */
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

/* Studio softbox environment: obsidian & brushed silver with subtle cool-steel edge */
function buildStudioEnv(renderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color('#05060a');
  const panel = (w, h, x, y, z, intensity, col = '#ffffff') => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(col).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      })
    );
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    studio.add(m);
  };
  panel(1.8, 11, -6.5, 1.5, 3, 5.8, '#ffffff');
  panel(1.0, 10, 6.2, 0.2, 2.5, 4.8, '#dbe8ff');
  panel(12, 1.8, 0, 6.5, 1, 3.8, '#ffffff');
  panel(5.5, 3.5, -1, 3.5, 8, 2.3, '#f5f5f7');
  panel(5, 2.4, 2, -3.5, 8, 1.1, '#7ea2d4');
  panel(14, 0.9, 0, -5.5, 3, 1.9, '#d4d4d8');
  panel(2.4, 8, -3, 0, -7, 3.0, '#ffffff');
  panel(1.8, 8, 4, 0, -6, 2.8, '#5f87be');
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(studio, 0.02).texture;
  pm.dispose();
  return env;
}

/* Build a tight, tapered crescent spiral blade matching vortexapps-logo.png */
function makeSpiralBladeGeometry(innerR, outerR, sweepRad, thickPeak, depth, steps = 44) {
  const outerPts = [];
  const innerPts = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // Smooth logarithmic-style radial curve hugging the core tightly
    const r = lerp(innerR, outerR, Math.pow(t, 0.88));
    const angle = t * sweepRad;
    // Razor-sharp taper at both ends, graceful crescent thickness in the middle
    const w = thickPeak * Math.sin(Math.pow(t, 0.72) * Math.PI);

    const nx = Math.cos(angle);
    const ny = Math.sin(angle);
    outerPts.push(new THREE.Vector2(nx * (r + w * 0.56), ny * (r + w * 0.56)));
    innerPts.push(new THREE.Vector2(nx * (r - w * 0.44), ny * (r - w * 0.44)));
  }

  const shape = new THREE.Shape();
  shape.moveTo(outerPts[0].x, outerPts[0].y);
  for (let i = 1; i < outerPts.length; i++) {
    shape.lineTo(outerPts[i].x, outerPts[i].y);
  }
  for (let i = innerPts.length - 1; i >= 0; i--) {
    shape.lineTo(innerPts[i].x, innerPts[i].y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.012,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

/* Platform accent targets driven by ecosystem interaction */
const PLATFORM_PRESETS = {
  android: { rim: '#f5f5f7', core: '#4f7fc4' },
  pc: { rim: '#dbe8ff', core: '#3c6eb5' },
  web: { rim: '#e4e4e7', core: '#6895d4' },
};

const activePlatform = { key: 'android' };

function initVortexScene() {
  const canvas = $('#vx-canvas');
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
    document.documentElement.classList.add('vx-no3d');
    return;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  camera.position.z = 11.5;

  scene.environment = buildStudioEnv(renderer);

  /* Crisp studio lighting echoing BeatWave + VortexApps steel-blue core */
  const key = new THREE.DirectionalLight('#ffffff', 3.4);
  key.position.set(-5, 6, 8);
  const rimSilver = new THREE.DirectionalLight('#f5f5f7', 3.8);
  rimSilver.position.set(6, 2, -4);
  const rimSteel = new THREE.DirectionalLight('#7ea8e0', 3.0);
  rimSteel.position.set(-6, -3, -2);
  const fill = new THREE.AmbientLight('#a1acc0', 0.52);
  scene.add(key, rimSilver, rimSteel, fill);

  /* Root vortex group */
  const vortex = new THREE.Group();
  scene.add(vortex);

  /* Outer sculpted brushed-silver crescent spiral ring (8 tightly interlocking blades) */
  const outerMat = new THREE.MeshPhysicalMaterial({
    color: '#f2f3f6',
    metalness: 0.96,
    roughness: 0.13,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    reflectivity: 1.0,
    envMapIntensity: 2.25,
  });

  const outerGeo = makeSpiralBladeGeometry(0.92, 2.38, 2.35, 0.24, 0.12);
  const outerGroup = new THREE.Group();
  const OUTER_COUNT = 8;
  for (let i = 0; i < OUTER_COUNT; i++) {
    const blade = new THREE.Mesh(outerGeo, outerMat);
    blade.rotation.z = (i / OUTER_COUNT) * Math.PI * 2;
    outerGroup.add(blade);
  }
  vortex.add(outerGroup);

  /* Inner sculpted steel-blue spiral core (8 tightly interlocking blades matching logo) */
  const innerMat = new THREE.MeshPhysicalMaterial({
    color: '#4f7fc4',
    metalness: 0.88,
    roughness: 0.18,
    clearcoat: 0.95,
    clearcoatRoughness: 0.06,
    envMapIntensity: 2.05,
  });

  const innerGeo = makeSpiralBladeGeometry(0.42, 1.56, 2.55, 0.19, 0.14);
  const innerGroup = new THREE.Group();
  const INNER_COUNT = 8;
  for (let i = 0; i < INNER_COUNT; i++) {
    const blade = new THREE.Mesh(innerGeo, innerMat);
    blade.rotation.z = (i / INNER_COUNT) * Math.PI * 2 + 0.19;
    innerGroup.add(blade);
  }
  vortex.add(innerGroup);

  /* Machined outer framing ring tightly wrapping the blades (matches logo contour) */
  const ringMat = new THREE.MeshStandardMaterial({
    color: '#dcdfe6',
    metalness: 1.0,
    roughness: 0.2,
    transparent: true,
    opacity: 0.6,
  });
  const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(2.44, 0.02, 16, 128), ringMat);
  vortex.add(orbitRing);

  /* Subtle ambient glow sprite behind the vortex core */
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: makeGlowTex([
        [0, 0.65],
        [0.35, 0.22],
        [0.7, 0.05],
        [1, 0],
      ]),
      color: new THREE.Color('#7ca2d6'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.22,
    })
  );
  halo.position.set(0, 0, -1.6);
  halo.scale.set(7.6, 7.6, 1);
  vortex.add(halo);

  /* Sparse precision dust field for atmospheric depth */
  const N = innerWidth < 800 ? 100 : 220;
  const dPos = new Float32Array(N * 3);
  const dSeed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const ang = Math.random() * Math.PI * 2;
    const rad = 1.6 + Math.random() * 6.5;
    dPos[i * 3] = Math.cos(ang) * rad;
    dPos[i * 3 + 1] = Math.sin(ang) * rad;
    dPos[i * 3 + 2] = -Math.random() * 6 + 0.5;
    dSeed[i] = 0.06 + Math.random() * 0.22;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: makeGlowTex([[0, 1], [0.4, 0.5], [1, 0]]),
      size: 0.05,
      color: '#e4e4e7',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  scene.add(dust);

  let visW = 10;
  const visH = 2 * 11.5 * Math.tan(THREE.MathUtils.degToRad(17));
  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 800 ? 1.5 : 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    visW = visH * camera.aspect;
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

  let scrollP = 0;
  let last = performance.now();
  let clock = 0;
  const curRim = new THREE.Color('#f5f5f7');
  const curCore = new THREE.Color('#5d84ba');
  const targetRim = new THREE.Color();
  const targetCore = new THREE.Color();

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (document.hidden) return;

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const goalP = clamp(scrollY / maxScroll);
    scrollP = reduce ? goalP : lerp(scrollP, goalP, 1 - Math.exp(-dt * 6.5));

    const k = 1 - Math.exp(-dt * 5);
    mouse.sx = lerp(mouse.sx, reduce ? 0 : mouse.x, k);
    mouse.sy = lerp(mouse.sy, reduce ? 0 : mouse.y, k);
    if (!reduce) clock += dt;

    const preset = PLATFORM_PRESETS[activePlatform.key] || PLATFORM_PRESETS.android;
    targetRim.set(preset.rim);
    targetCore.set(preset.core);
    curRim.lerp(targetRim, k);
    curCore.lerp(targetCore, k);
    rimSilver.color.copy(curRim);
    innerMat.color.copy(curCore);

    const narrow = camera.aspect < 0.85;
    const leaveHero = smooth(clamp(scrollP / 0.24));
    const deepFade = smooth(clamp((scrollP - 0.18) / 0.42));

    // Rigid precision emblem: stays centered & undeformed, softly scales down and recedes behind content
    const baseScale = narrow ? Math.min(0.62, visW / 5.4) : Math.min(1.04, (visH * 0.62) / 5.0);
    vortex.position.set(0, narrow ? visH * 0.05 : 0.05, lerp(0, -1.6, leaveHero));
    vortex.scale.setScalar(baseScale * lerp(1, 0.82, leaveHero));

    // Dignified slow rigid spin with minimal gentle cursor tilt (NO distortion, NO exploded blades!)
    vortex.rotation.x = mouse.sy * 0.09;
    vortex.rotation.y = mouse.sx * 0.11;
    outerGroup.rotation.z = -clock * 0.11;
    innerGroup.rotation.z = -clock * 0.11;

    // Fade canvas softly behind Team / Stack / Footer so text always stays razor-sharp
    canvas.style.opacity = String(lerp(1, 0.18, deepFade));
    halo.material.opacity = lerp(0.24, 0.06, deepFade);

    // Subtle dust drift
    if (!reduce) {
      for (let i = 0; i < N; i++) {
        dPos[i * 3 + 1] += dSeed[i] * dt * 0.25;
        if (dPos[i * 3 + 1] > 5.5) dPos[i * 3 + 1] = -5.5;
      }
      dustGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(frame);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    document.documentElement.classList.add('vx-no3d');
  });
}

/* Interactive BeatWave Ecosystem switcher */
function initEcosystem() {
  const tabs = $$('.vx-eco-tab');
  const panels = $$('.vx-eco-panel');
  const previewImg = $('#vx-eco-img');
  if (!tabs.length) return;

  const PREVIEWS = {
    android: 'assets/images/beatwave%20home-portrait.png',
    pc: 'assets/images/beatwave%20player-portrait.png',
    web: 'assets/images/beatwave%20album-portrait.png',
  };

  function activate(key) {
    activePlatform.key = key;
    tabs.forEach((t) => {
      const on = t.dataset.platform === key;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', String(on));
    });
    panels.forEach((p) => {
      const on = p.dataset.platform === key;
      p.classList.toggle('is-active', on);
      p.hidden = !on;
    });
    if (previewImg && PREVIEWS[key]) {
      previewImg.style.opacity = '0';
      previewImg.style.transform = 'scale(0.96)';
      setTimeout(() => {
        previewImg.src = PREVIEWS[key];
        previewImg.alt = `BeatWave ${key.toUpperCase()} preview`;
        previewImg.style.opacity = '1';
        previewImg.style.transform = 'scale(1)';
      }, 150);
    }
  }

  tabs.forEach((t) => {
    t.addEventListener('click', () => activate(t.dataset.platform));
    t.addEventListener('pointerenter', () => {
      if (matchMedia('(hover: hover)').matches) activate(t.dataset.platform);
    });
  });

  activate('android');
}

/* Scroll-triggered editorial reveals */
function initReveals() {
  const els = $$('[data-vx-reveal]');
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
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );
  els.forEach((el) => io.observe(el));
}

/* Live Cloud Firestore team sync (single project: beatwave-web) */
function initTeamSync() {
  const list = $('#vx-team-list');
  const countEl = $('#vx-team-count');
  const statusEl = $('#vx-sync-status');
  if (!list) return;

  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  function renderTeam(raw) {
    if (!raw) return;
    const members = Array.isArray(raw)
      ? raw.filter(Boolean)
      : Object.keys(raw)
          .map((k) => raw[k])
          .filter(Boolean);
    if (!members.length) return;

    list.innerHTML = members
      .map((m) => {
        const name = String(m.name || 'Team Member').trim();
        const role = String(m.role || 'Developer').trim();
        const initial = name.charAt(0).toUpperCase() || '?';
        const handle = String(m.insta || '').trim().replace(/^@+/, '');
        const portfolio = String(m.portfolio || '').trim();
        const igIcon = '<svg class="vx-ig-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>';
        let links = '';
        if (handle) {
          links += `<a class="vx-row-link vx-ig-link" href="https://instagram.com/${esc(handle)}" target="_blank" rel="noopener">${igIcon}<span>@${esc(handle)}</span></a>`;
        }
        if (portfolio) {
          const pHref = /^https?:\/\//i.test(portfolio) ? portfolio : `https://${portfolio}`;
          links += `<a class="vx-row-link" href="${esc(pHref)}" target="_blank" rel="noopener">Portfolio</a>`;
        }
        return `
          <li class="vx-member in">
            <div class="vx-member-main"><h3>${esc(name)}</h3></div>
            <p class="vx-member-role">${esc(role)}</p>
            <div class="vx-member-links">${links}</div>
            <span class="vx-member-ghost" aria-hidden="true">${esc(initial)}</span>
          </li>`;
      })
      .join('');

    if (countEl) countEl.textContent = String(members.length);
    if (statusEl) {
      statusEl.textContent = `Live from Firestore · ${members.length} members`;
    }
  }

  // Apply already-fetched live Firestore data if available
  if (window.__bwLiveConfig && Array.isArray(window.__bwLiveConfig.team) && window.__bwLiveConfig.team.length) {
    renderTeam(window.__bwLiveConfig.team);
  }

  // Re-render whenever site-config-sync.js?v=4 pulls fresh data from beatwave-web
  window.addEventListener('bw:config-updated', (e) => {
    const cfg = e.detail;
    if (cfg && Array.isArray(cfg.team) && cfg.team.length) {
      renderTeam(cfg.team);
    }
  });
}

/* Boot */
const boot = () => {
  initVortexScene();
  initEcosystem();
  initReveals();
  initTeamSync();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

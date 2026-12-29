import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const range = (v, a, b) => clamp((v - a) / (b - a));

const fx = { live: !reduce, energy: 0 };

/* BeatWave 9-bar mark measurements (from BeatWave-3D-v3) */
const BAR_X = [66, 85, 106, 128, 150, 172, 194, 214, 234];
const BAR_H = [13, 28, 60, 98, 142, 98, 60, 30, 13];
const U = 1 / 50;
const BAR_R = 6.6 * U;

/* High-res portrait screenshots from beat-wave (400x859) */
const SCREEN_URLS = [
  'assets/images/beatwave%20home-portrait.png',
  'assets/images/beatwave%20search-portrait.png',
  'assets/images/beatwave%20player-portrait.png',
  'assets/images/beatwave%20album-portrait.png',
];

/* Pure monochrome silver tints aligned strictly to beat-wave */
const CHAPTER_TINTS = ['#f5f5f7', '#d4d4d8', '#e4e4e7', '#fafafa'];

function makeDotTexture(stops) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  stops.forEach(([o, a]) => r.addColorStop(o, `rgba(255,255,255,${a})`));
  g.fillStyle = r;
  g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

/* Monochrome studio softbox environment so obsidian/silver liquid-glass catches crisp highlights */
function buildStudioEnv(renderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color('#060608');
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
  panel(1.6, 10, -6, 1, 3, 5.5, '#ffffff');
  panel(0.9, 10, 6, 0, 2, 4.6, '#e4e4e7');
  panel(12, 1.8, 0, 6.2, 1, 3.8, '#ffffff');
  panel(6, 3.5, -1, 3.5, 8, 2.2, '#f5f5f7');
  panel(5, 2.4, 2, -3, 8, 1.0, '#d4d4d8');
  panel(14, 0.9, 0, -5.2, 3, 1.8, '#e4e4e7');
  panel(2.4, 8, -3, 0, -7, 2.8, '#ffffff');
  panel(1.6, 8, 4, 0, -6, 2.4, '#d4d4d8');
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(studio, 0.025).texture;
  pm.dispose();
  return env;
}

/* Single watertight CapsuleGeometry per bar — zero seams, zero cylinder/cap split bugs */
function createCapsuleBar(mat, targetLen) {
  const len = Math.max(BAR_R * 2, targetLen);
  const body = Math.max(0.001, len - BAR_R * 2);
  const geo = new THREE.CapsuleGeometry(BAR_R, body, 14, 32);
  const mesh = new THREE.Mesh(geo, mat);
  const g = new THREE.Group();
  g.add(mesh);
  return { g, mesh, baseLen: len };
}

function setCapsuleLen(b, len) {
  const scaleY = Math.max(0.15, len / Math.max(0.001, b.baseLen));
  b.mesh.scale.y = scaleY;
}

/* ---------- Web Audio Ambient Sound (only after explicit click) ---------- */
const sound = (() => {
  let ctx, master, analyser, data, timer;
  let step = 0, next = 0, on = false;
  const chords = [
    [57, 60, 64, 71],
    [53, 57, 60, 64],
    [48, 55, 59, 64],
    [55, 59, 62, 69],
  ];
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  function tone(freq, t, dur, vol, type = 'sine', attack = 0.01) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  function kick(t) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.setValueAtTime(130, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(0.55, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(t + 0.3);
  }

  function schedule() {
    const beat = 60 / 88 / 2;
    while (next < ctx.currentTime + 0.2) {
      const chord = chords[(step >> 3) % chords.length];
      if (step % 8 === 0) {
        chord.forEach((n) => tone(hz(n), next, beat * 8, 0.045, 'triangle', 0.25));
        tone(hz(chord[0] - 24), next, beat * 7, 0.16);
      }
      if (step % 4 === 0) kick(next);
      if ([1, 3, 6].includes(step % 8)) tone(hz(chord[(step * 3) % 4] + 12), next, 0.5, 0.06);
      next += beat;
      step++;
    }
  }

  return {
    get on() { return on; },
    async toggle() {
      if (!ctx) {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        master = ctx.createGain();
        master.gain.value = 0.45;
        analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        data = new Uint8Array(analyser.frequencyBinCount);
        master.connect(analyser).connect(ctx.destination);
      }
      on = !on;
      if (on) {
        await ctx.resume();
        next = ctx.currentTime + 0.05;
        schedule();
        timer = setInterval(schedule, 60);
      } else {
        clearInterval(timer);
        await ctx.suspend();
      }
      return on;
    },
    level(i) {
      if (!on || !analyser) return 0;
      analyser.getByteFrequencyData(data);
      const bins = [1, 2, 3, 5, 7, 11, 15, 22, 30];
      return data[bins[i]] / 255;
    },
  };
})();

/* =========================================================
   SCENE 1: Intro Liquid-Glass / Chrome 9-Bar Logo
   -> Dust Disintegration -> Blur Everything Except Glowing BEATWAVE
   -> Real beat-wave Hero
   ========================================================= */
function initIntroScene() {
  const section = $('#bw3d-intro');
  const canvas = $('#bw3d-intro-canvas');
  const wordmarkWrap = $('#bw3d-wordmark-wrap');
  const wordmark = $('#bw3d-wordmark');
  const wordmarkHalo = $('#bw3d-wordmark-halo');
  const subline = $('#bw3d-subline');
  const blurVeil = $('#bw3d-blur-veil');
  const vignette = $('#bw3d-vignette');
  const ambient = $('#bw3d-intro-ambient');
  const scrollCue = $('#bw3d-scroll-cue');
  const exitScrim = $('#bw3d-exit-scrim');
  const skipBtn = $('#bw3d-skip-btn');

  if (!section || !canvas) return;

  if (skipBtn) {
    skipBtn.addEventListener('click', () => {
      const hero =
        document.querySelector('[data-framer-name="BeatWave Hero"]') ||
        document.querySelector('.framer-p2db6r-container') ||
        $('#main');
      if (hero) {
        const y = hero.getBoundingClientRect().top + scrollY;
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    section.classList.add('no3d');
    return;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.z = 11.5;

  scene.environment = buildStudioEnv(renderer);

  /* Crisp monochrome studio lighting */
  const key = new THREE.DirectionalLight('#ffffff', 2.8);
  key.position.set(-4, 5, 7);
  const rimRight = new THREE.DirectionalLight('#f5f5f7', 3.2);
  rimRight.position.set(6, 2, -2);
  const rimLeft = new THREE.DirectionalLight('#d4d4d8', 2.2);
  rimLeft.position.set(-6, -2, -2);
  const fill = new THREE.AmbientLight('#a1a1aa', 0.45);
  scene.add(key, rimRight, rimLeft, fill);

  /* Soft neutral silver halo behind logo */
  const glowTex = makeDotTexture([
    [0, 0.72],
    [0.35, 0.28],
    [0.7, 0.07],
    [1, 0],
  ]);
  const backdropHalo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTex,
      color: new THREE.Color('#e4e4e7'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.2,
    })
  );
  backdropHalo.position.set(0, 0.75, -2.6);
  backdropHalo.scale.set(6.8, 4.8, 1);
  scene.add(backdropHalo);

  /* Rock-solid liquid-glass / mercury-chrome material (NO transmission render-target bug!) */
  const liquidGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#eef0f4',
    metalness: 0.94,
    roughness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 1.0,
    envMapIntensity: 1.9,
    transparent: true,
    opacity: 1,
  });

  const logo = new THREE.Group();
  scene.add(logo);

  const bars = BAR_X.map((x, i) => {
    const bx = (x - 150) * U;
    const bh = BAR_H[i] * U;
    const capsule = createCapsuleBar(liquidGlassMat, bh);
    capsule.g.position.set(bx, 0, -Math.abs(i - 4) * 0.06);
    logo.add(capsule.g);
    const distFromCenter = Math.abs(i - 4) / 4;
    return {
      ...capsule,
      x: bx,
      h: bh,
      cur: bh,
      delay: (1 - distFromCenter) * 0.18 + Math.sin(i * 1.7) * 0.025,
    };
  });

  /* Subtle monochrome sonic rings behind logo */
  const ringAdd = {
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  };
  const rings = [0, 1, 2].map(() => {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(1, 1.008, 128),
      new THREE.MeshBasicMaterial({ ...ringAdd, color: '#e4e4e7', side: THREE.DoubleSide })
    );
    r.position.set(0, 0.75, -2.0);
    scene.add(r);
    return r;
  });

  /* Dust disintegration particle system (pure monochrome silver/white dust) */
  const isMobile = innerWidth < 800;
  const PARTICLE_COUNT = isMobile ? 2200 : 4800;
  const pPositions = new Float32Array(PARTICLE_COUNT * 3);
  const pVelocity = new Float32Array(PARTICLE_COUNT * 3);
  const pDelay = new Float32Array(PARTICLE_COUNT);
  const pSize = new Float32Array(PARTICLE_COUNT);
  const pSeed = new Float32Array(PARTICLE_COUNT);
  const pShade = new Float32Array(PARTICLE_COUNT);

  const totalH = BAR_H.reduce((a, b) => a + b, 0);
  let cursor = 0;
  let rng = 2026;
  const rand = () => {
    rng = (rng * 16807) % 2147483647;
    return (rng - 1) / 2147483646;
  };

  for (let bi = 0; bi < BAR_X.length; bi++) {
    const count =
      bi === BAR_X.length - 1
        ? PARTICLE_COUNT - cursor
        : Math.max(90, Math.round((BAR_H[bi] / totalH) * PARTICLE_COUNT));
    const bx = (BAR_X[bi] - 150) * U;
    const bh = BAR_H[bi] * U;
    const body = Math.max(0, bh - BAR_R * 2);
    const barDist = Math.abs(bi - 4) / 4;

    for (let j = 0; j < count && cursor < PARTICLE_COUNT; j++, cursor++) {
      const angle = rand() * Math.PI * 2;
      const rad = BAR_R * Math.pow(rand(), 0.35);
      const t = rand() * 2 - 1;
      const py = t * (body * 0.5 + BAR_R * 0.85);
      const px = bx + Math.cos(angle) * rad;
      const pz = Math.sin(angle) * rad;

      pPositions[cursor * 3] = px;
      pPositions[cursor * 3 + 1] = py;
      pPositions[cursor * 3 + 2] = pz;

      pVelocity[cursor * 3] = bx * 0.95 + (rand() - 0.5) * 3.8;
      pVelocity[cursor * 3 + 1] = 1.6 + rand() * 3.8 + (1 - Math.abs(t)) * 0.65;
      pVelocity[cursor * 3 + 2] = (rand() - 0.42) * 4.0;

      const verticalBias = (t + 1) * 0.5;
      pDelay[cursor] = clamp((1 - barDist) * 0.24 + (1 - verticalBias) * 0.1 + rand() * 0.14, 0, 0.45);
      pSize[cursor] = (isMobile ? 16 : 22) * (0.45 + rand() * 1.15);
      pSeed[cursor] = rand() * Math.PI * 2;
      pShade[cursor] = rand();
    }
  }

  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  dustGeo.setAttribute('aVelocity', new THREE.BufferAttribute(pVelocity, 3));
  dustGeo.setAttribute('aDelay', new THREE.BufferAttribute(pDelay, 1));
  dustGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
  dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1));
  dustGeo.setAttribute('aShade', new THREE.BufferAttribute(pShade, 1));

  const dustUniforms = {
    uDissolve: { value: 0 },
    uTime: { value: 0 },
    uPixelRatio: { value: Math.min(devicePixelRatio, 2) },
  };

  const dustMat = new THREE.ShaderMaterial({
    uniforms: dustUniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: `
      attribute vec3 aVelocity;
      attribute float aDelay;
      attribute float aSize;
      attribute float aSeed;
      attribute float aShade;

      uniform float uDissolve;
      uniform float uTime;
      uniform float uPixelRatio;

      varying float vAlpha;
      varying float vShade;
      varying float vSparkle;

      void main() {
        float local = clamp((uDissolve - aDelay) / 0.55, 0.0, 1.0);
        float ease = 1.0 - pow(1.0 - local, 2.6);

        vec3 pos = position;
        float swirlX = sin(local * 5.2 + aSeed + uTime * 0.8) * 0.55 * ease;
        float swirlY = cos(local * 4.1 + aSeed * 1.3 + uTime * 0.6) * 0.25 * ease;
        float swirlZ = sin(local * 3.7 + aSeed * 0.7) * 0.42 * ease;

        pos += aVelocity * ease + vec3(swirlX, swirlY, swirlZ);

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_Position = projectionMatrix * mvPosition;

        float fadeIn = smoothstep(0.0, 0.14, local);
        float fadeOut = 1.0 - smoothstep(0.45, 1.0, local);
        float sparkle = 0.74 + 0.26 * sin(uTime * 3.1 + aSeed * 12.0);
        vAlpha = fadeIn * fadeOut * sparkle;
        vShade = aShade;
        vSparkle = sparkle;

        float sizeScale = mix(0.65, 1.45, ease) * (1.0 - smoothstep(0.65, 1.0, local) * 0.45);
        gl_PointSize = aSize * sizeScale * uPixelRatio * (10.5 / max(1.0, -mvPosition.z));
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      varying float vShade;
      varying float vSparkle;

      void main() {
        vec2 c = gl_PointCoord - 0.5;
        float d = length(c);
        if (d > 0.5) discard;

        float core = smoothstep(0.5, 0.04, d);
        float glow = pow(core, 2.0);

        vec3 pureWhite = vec3(0.98, 0.98, 0.99);
        vec3 silver = vec3(0.76, 0.77, 0.80);
        vec3 col = mix(silver, pureWhite, vShade);
        gl_FragColor = vec4(col * (1.02 + 0.3 * vSparkle), glow * vAlpha * 0.95);
      }
    `,
  });

  const dustPoints = new THREE.Points(dustGeo, dustMat);
  logo.add(dustPoints);

  /* Ambient floating monochrome dust motes */
  const ambientCount = isMobile ? 80 : 160;
  const ambPos = new Float32Array(ambientCount * 3);
  const ambSeed = new Float32Array(ambientCount);
  for (let i = 0; i < ambientCount; i++) {
    ambPos[i * 3] = (Math.random() - 0.5) * 16;
    ambPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
    ambPos[i * 3 + 2] = -Math.random() * 5 - 0.5;
    ambSeed[i] = 0.08 + Math.random() * 0.24;
  }
  const ambGeo = new THREE.BufferGeometry();
  ambGeo.setAttribute('position', new THREE.BufferAttribute(ambPos, 3));
  const ambMat = new THREE.PointsMaterial({
    map: glowTex,
    size: 0.05,
    color: '#e4e4e7',
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const ambPoints = new THREE.Points(ambGeo, ambMat);
  scene.add(ambPoints);

  let visW = 10;
  const visH = 2 * 11.5 * Math.tan(THREE.MathUtils.degToRad(16));
  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    const pr = Math.min(devicePixelRatio, w < 800 ? 1.6 : 2);
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    dustUniforms.uPixelRatio.value = pr;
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

  let burst = -9;
  section.addEventListener('pointerdown', (e) => {
    if (!e.target.closest('button,a')) burst = clock;
  });

  let u = 0;
  let clock = 0;
  let last = performance.now();
  let forceFirst = true;

  /* ---------- Real Loading Screen Progress & Morph Handover ---------- */
  const loaderUI = $('#bw3d-loader-ui');
  const loaderFill = $('#bw3d-loader-fill');
  const loaderStatus = $('#bw3d-loader-status');
  const loaderPct = $('#bw3d-loader-pct');

  let loaderDone = false;
  let loaderTarget = 0.08;
  let loaderDisplay = 0;
  let currentLabel = '';
  const loadStart = performance.now();

  const KEYWORDS = [
    [0.0, 'Initializing engine'],
    [0.2, 'Loading assets'],
    [0.45, 'Loading animations'],
    [0.72, 'Syncing 3D scene'],
    [0.88, 'Almost there'],
    [0.99, 'Ready'],
  ];

  const setLoaderLabel = (text) => {
    if (!loaderStatus || text === currentLabel) return;
    currentLabel = text;
    loaderStatus.classList.add('swap');
    setTimeout(() => {
      loaderStatus.textContent = text;
      loaderStatus.classList.remove('swap');
    }, 110);
  };

  if (loaderUI) {
    let fastMorph = false;
    try {
      fastMorph = sessionStorage.getItem('bw3d_fast_morph') === '1';
      sessionStorage.removeItem('bw3d_fast_morph');
    } catch (_) {}

    document.documentElement.classList.add('bw3d-loading');
    window.scrollTo(0, 0);

    if (fastMorph) {
      // Returning via internal navigation: quick graceful morph without a cold wait
      setLoaderLabel('Ready');
      loaderTarget = 1.0;
      loaderDisplay = 0.62;
    } else {
      setLoaderLabel('Initializing engine');
      // Real milestone 1: WebGL initialized
      loaderTarget = 0.24;
    }

    // Real milestone 2: Fonts ready
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        loaderTarget = Math.max(loaderTarget, 0.52);
      });
    }

    // Real milestone 3: Key app screenshots decoded
    Promise.all(
      SCREEN_URLS.map(
        (src) =>
          new Promise((res) => {
            const img = new Image();
            img.onload = img.onerror = () => res();
            img.src = src;
          })
      )
    ).then(() => {
      loaderTarget = Math.max(loaderTarget, 0.78);
    });

    // Real milestone 4: Full window load
    const markComplete = () => {
      loaderTarget = 1.0;
    };
    if (document.readyState === 'complete') {
      markComplete();
    } else {
      window.addEventListener('load', markComplete, { once: true });
      // Safety ceiling so slow external trackers never lock the visitor out
      setTimeout(markComplete, 5200);
    }

    // Gentle forward creep between real milestones so the bar feels alive
    const creep = setInterval(() => {
      if (loaderDone) {
        clearInterval(creep);
        return;
      }
      if (loaderTarget < 0.92) {
        loaderTarget = Math.min(0.92, loaderTarget + 0.035);
      }
    }, 280);
  }

  function finishLoaderMorph() {
    if (loaderDone) return;
    loaderDone = true;
    burst = clock; // Subtle harmonic ripple across all 9 liquid-glass bars — key of the morph!
    if (loaderUI) loaderUI.classList.add('is-done');
    // Stagger scroll unlock and hero chrome fade-in cleanly so there is ZERO snap
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.documentElement.classList.remove('bw3d-loading');
      }, 280);
    });
    setTimeout(() => {
      if (loaderUI) loaderUI.remove();
    }, 950);
  }

  function frame(now) {
    if (!section.isConnected) return; // Cleanly exit loop if Framer replaced the node during hydration
    requestAnimationFrame(frame);
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (document.hidden && !forceFirst) return;

    const sr = section.getBoundingClientRect();
    const vh = innerHeight;
    const inView = sr.bottom > -vh * 0.25 && sr.top < vh * 1.25;
    if (!inView && !forceFirst) return;
    forceFirst = false;

    const scrollable = Math.max(1, sr.height - vh);
    const goal = clamp(-sr.top / scrollable);
    u = reduce ? goal : lerp(u, goal, 1 - Math.exp(-dt * 10));

    // Animate real loading progress line & keywords while keeping the 3D logo locked in place
    if (!loaderDone && loaderUI) {
      const elapsed = now - loadStart;
      loaderDisplay = reduce
        ? loaderTarget
        : clamp(lerp(loaderDisplay, loaderTarget, 1 - Math.exp(-dt * 6.5)), 0, 1);
      if (loaderTarget >= 1 && elapsed > 850 && loaderDisplay > 0.985) {
        loaderDisplay = 1;
      }
      const pctInt = Math.min(100, Math.round(loaderDisplay * 100));
      if (loaderFill) loaderFill.style.transform = `scaleX(${loaderDisplay.toFixed(4)})`;
      if (loaderPct) loaderPct.textContent = `${pctInt}%`;
      let label = KEYWORDS[0][1];
      for (const [at, txt] of KEYWORDS) {
        if (loaderDisplay >= at) label = txt;
      }
      setLoaderLabel(label);
      if (loaderDisplay >= 0.999) {
        finishLoaderMorph();
      }
    }

    const live = fx.live ? 1 : 0;
    clock += dt * live;

    const k = 1 - Math.exp(-dt * 6);
    mouse.sx = lerp(mouse.sx, reduce ? 0 : mouse.x, k);
    mouse.sy = lerp(mouse.sy, reduce ? 0 : mouse.y, k);

    const narrow = camera.aspect < 0.85;
    // Sized & lifted so the tallest center bar NEVER overlaps "BEATWAVE" underneath
    const logoScale = narrow ? Math.min(0.82, visW / 4.35) : Math.min(1.04, (visW * 0.29) / 3.5);
    const baseLogoY = narrow ? visH * 0.14 : visH * 0.145;

    // Act 1: 0.00 -> 0.18 (Intact liquid-glass 9-bar logo; BEATWAVE starts slightly blurred & veiled)
    // Act 2: 0.16 -> 0.64 (Disintegrates upward into swirling silver air dust)
    const dissolve = range(u, 0.16, 0.66);
    const solidFade = 1 - smooth(range(u, 0.18, 0.5));

    // Act 2b: Text sharpens & emerges as user starts scrolling
    const revealT = smooth(range(u, 0.04, 0.36));

    // Act 3: 0.40 -> 0.82 (Everything else blurs; BEATWAVE comes forward & glows)
    const focusT = smooth(range(u, 0.4, 0.8));
    const glowT = smooth(range(u, 0.46, 0.8));

    // Act 4: 0.84 -> 1.00 (Smooth crossfade into beat-wave Hero)
    const exitT = smooth(range(u, 0.84, 1.0));

    logo.scale.setScalar(logoScale * (1 + dissolve * 0.08));
    logo.position.set(0, baseLogoY + dissolve * 0.25, 0);
    logo.rotation.set(
      -mouse.sy * 0.16 * (1 - focusT * 0.6),
      mouse.sx * 0.32 * (1 - focusT * 0.6) + live * Math.sin(clock * 0.42) * 0.14,
      0
    );

    liquidGlassMat.opacity = solidFade;
    liquidGlassMat.visible = solidFade > 0.005;

    bars.forEach((b, i) => {
      const wave = live * (Math.sin(clock * 2.4 - i * 0.68) * 0.12 + Math.sin(clock * 1.2 + i) * 0.04);
      const age = clock - burst - Math.abs(i - 4) * 0.06;
      const kickUp = age > 0 ? Math.sin(Math.min(age * 7, Math.PI)) * Math.exp(-age * 2.2) * 0.45 : 0;
      const barBreak = range(dissolve, b.delay, b.delay + 0.42);
      const want = b.h * (1 + wave + kickUp) * (1 - barBreak * 0.32);
      b.cur = lerp(b.cur, Math.max(BAR_R * 2, want), 1 - Math.exp(-dt * 15));
      setCapsuleLen(b, b.cur);
      b.g.position.set(
        b.x * (1 + barBreak * 0.18),
        live * Math.sin(clock * 1.6 - i * 0.5) * 0.04 + barBreak * 0.38,
        -Math.abs(i - 4) * 0.06 - barBreak * 0.3
      );
      const barScale = Math.max(0.001, 1 - barBreak * 0.85);
      b.g.scale.set(barScale, 1, barScale);
      b.g.visible = solidFade > 0.005;
    });

    dustUniforms.uDissolve.value = dissolve;
    dustUniforms.uTime.value = clock;

    const haloOp = 1 - focusT * 0.45;
    backdropHalo.position.y = baseLogoY;
    backdropHalo.material.opacity = 0.22 * haloOp;

    rings.forEach((r, i) => {
      const t = (clock * 0.22 + i / 3) % 1;
      r.position.set(0, baseLogoY, -2.0);
      r.scale.setScalar(1 + t * 3.8 + dissolve * 1.1);
      r.material.opacity = (1 - t) * Math.min(1, t * 4.5) * 0.12 * (1 - exitT);
    });

    if (live) {
      for (let i = 0; i < ambientCount; i++) {
        ambPos[i * 3 + 1] += ambSeed[i] * dt * 0.42;
        ambPos[i * 3] += Math.sin(clock * 0.4 + i) * dt * 0.05;
        if (ambPos[i * 3 + 1] > 5.2) ambPos[i * 3 + 1] = -5.2;
      }
      ambGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);

    /* Update HTML layers */
    if (ambient) {
      ambient.style.opacity = String(lerp(0.95, 0.55, focusT) * (1 - exitT));
      ambient.style.transform = `scale(${1 + focusT * 0.18}) translate3d(${mouse.sx * -16}px, ${mouse.sy * -10}px, 0)`;
    }

    if (blurVeil) {
      const blurPx = focusT * 26;
      const veilAlpha = focusT * 0.46;
      blurVeil.style.opacity = String(focusT);
      blurVeil.style.backdropFilter = `blur(${blurPx.toFixed(1)}px) saturate(${(1 + focusT * 0.1).toFixed(2)})`;
      blurVeil.style.webkitBackdropFilter = blurVeil.style.backdropFilter;
      blurVeil.style.backgroundColor = `rgba(5, 5, 7, ${veilAlpha.toFixed(3)})`;
    }

    if (vignette) {
      vignette.style.opacity = String(lerp(0.35, 0.88, focusT));
    }

    if (wordmarkWrap && wordmark && wordmarkHalo) {
      const startY = narrow ? 25 : 27; // cleanly beneath the tallest center capsule
      const curY = lerp(startY, 0, focusT) - exitT * 3;
      const baseScale = lerp(0.92, 1.0, revealT);
      const targetScale = narrow ? 1.18 : 1.44;
      const curScale = lerp(baseScale, targetScale, focusT) + exitT * 0.16;
      const tracking = lerp(0.14, 0.04, focusT);
      const startBlur = (1 - revealT) * 10;
      const exitBlur = exitT * 14;
      const totalBlur = Math.max(startBlur, exitBlur);
      const startOpacity = lerp(0.22, 0.96, revealT);
      const textOpacity = (1 - exitT) * lerp(startOpacity, 1, glowT);

      wordmarkWrap.style.transform = `translate3d(0, ${curY.toFixed(2)}vh, 0) scale(${curScale.toFixed(3)})`;
      if (loaderDone || !loaderUI) {
        wordmarkWrap.style.opacity = String(textOpacity);
        wordmarkWrap.style.filter = totalBlur > 0.1 ? `blur(${totalBlur.toFixed(1)}px)` : 'none';
      } else {
        wordmarkWrap.style.opacity = '0';
        wordmarkWrap.style.filter = 'blur(18px)';
      }

      wordmark.style.letterSpacing = `${tracking.toFixed(3)}em`;
      wordmark.style.paddingLeft = `${tracking.toFixed(3)}em`;

      if (glowT > 0.01) {
        const g1 = (glowT * 24).toFixed(1);
        const g2 = (glowT * 58).toFixed(1);
        const g3 = (glowT * 104).toFixed(1);
        wordmark.style.color = '#ffffff';
        wordmark.style.textShadow = [
          `0 0 ${g1}px rgba(255, 255, 255, ${(glowT * 0.94).toFixed(2)})`,
          `0 0 ${g2}px rgba(223, 223, 223, ${(glowT * 0.65).toFixed(2)})`,
          `0 0 ${g3}px rgba(161, 161, 161, ${(glowT * 0.4).toFixed(2)})`,
        ].join(', ');
      } else {
        wordmark.style.color = 'rgba(248, 248, 248, 0.96)';
        wordmark.style.textShadow = '0 2px 20px rgba(0, 0, 0, 0.6)';
      }

      wordmarkHalo.style.opacity = String(glowT * 0.92 * (1 - exitT));
      wordmarkHalo.style.transform = `translate(-50%, -50%) scale(${(0.75 + glowT * 0.5).toFixed(3)})`;
    }

    if (subline) {
      // Subline reveals slightly with the wordmark, then blurs out before the focus glow
      const subFade = revealT * (1 - smooth(range(u, 0.24, 0.46)));
      subline.style.opacity = String(subFade * 0.85);
      subline.style.filter = `blur(${((1 - subFade) * 8).toFixed(1)}px)`;
      subline.style.transform = `translateY(${((1 - subFade) * 10).toFixed(1)}px)`;
    }

    if (scrollCue) {
      if (loaderDone || !loaderUI) {
        const cueOp = Math.max(0, 1 - u * 12);
        scrollCue.style.opacity = String(cueOp);
        scrollCue.style.transform = `translateX(-50%) translateY(${(u * 24).toFixed(1)}px)`;
      } else {
        scrollCue.style.opacity = '0';
      }
    }

    if (skipBtn) {
      if (loaderDone || !loaderUI) {
        skipBtn.style.opacity = String(Math.max(0, 1 - exitT * 2.5));
        skipBtn.style.pointerEvents = exitT > 0.5 ? 'none' : 'auto';
      } else {
        skipBtn.style.opacity = '0';
        skipBtn.style.pointerEvents = 'none';
      }
    }

    if (exitScrim) {
      exitScrim.style.opacity = String(exitT * 0.94);
    }
  }

  requestAnimationFrame(frame);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    section.classList.add('no3d');
  });
}

/* =========================================================
   SCENE 2: Transforming 3D Phone Story (from BeatWave-3D-v3)
   Monochrome beat-wave theme + sharp 400x859 PNGs
   ========================================================= */
function initStoryScene() {
  const section = $('#bw3d-story');
  const canvas = $('#bw3d-story-canvas');
  const progressBar = $('#bw3d-story-progress');
  const chapters = $$('.bw3d-chapter', section);
  const dotBtns = $$('#bw3d-dots button', section);
  const soundBtn = $('#bw3d-sound-btn');
  const motionBtn = $('#bw3d-motion-btn');

  if (!section || !canvas) return;

  let active = -1;
  const setChapter = (i) => {
    if (i === active) return;
    active = i;
    chapters.forEach((c, n) => c.classList.toggle('on', n === i));
    dotBtns.forEach((d, n) => {
      d.classList.toggle('on', n === i);
      d.setAttribute('aria-current', n === i ? 'true' : 'false');
    });
  };
  setChapter(0);

  dotBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      const sr = section.getBoundingClientRect();
      const scrollable = Math.max(1, sr.height - innerHeight);
      const targetY = sr.top + scrollY + (idx / 3) * scrollable;
      window.scrollTo({ top: targetY, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  if (soundBtn) {
    soundBtn.addEventListener('click', async () => {
      const on = await sound.toggle();
      soundBtn.setAttribute('aria-pressed', String(on));
      const sp = soundBtn.querySelector('span');
      if (sp) sp.textContent = on ? 'Stop sound' : 'Play sound';
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && sound.on) soundBtn.click();
    });
  }

  if (motionBtn) {
    const syncLabel = () => {
      motionBtn.textContent = fx.live ? 'Pause motion' : 'Play motion';
      motionBtn.setAttribute('aria-pressed', String(!fx.live));
      document.documentElement.classList.toggle('bw3d-still', !fx.live);
    };
    motionBtn.addEventListener('click', () => {
      fx.live = !fx.live;
      syncLabel();
    });
    syncLabel();
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
  } catch {
    section.classList.add('no3d');
    const onScroll = () => {
      const r = section.getBoundingClientRect();
      const along = clamp(-r.top / Math.max(1, r.height - innerHeight));
      setChapter(Math.round(along * 3));
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return;
  }

  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.z = 14;

  scene.environment = buildStudioEnv(renderer);

  const rimA = new THREE.DirectionalLight(CHAPTER_TINTS[0], 3.0);
  rimA.position.set(5, 1, -2);
  const rimB = new THREE.DirectionalLight(CHAPTER_TINTS[1], 1.8);
  rimB.position.set(-6, -2, 1);
  scene.add(rimA, rimB);

  const chrome = new THREE.MeshStandardMaterial({
    color: '#e4e4e7',
    metalness: 1,
    roughness: 0.22,
    envMapIntensity: 1.5,
  });
  const logo = new THREE.Group();
  scene.add(logo);
  const bars = BAR_X.map((x, i) => {
    const bh = BAR_H[i] * U;
    const b = createCapsuleBar(chrome, bh);
    logo.add(b.g);
    return { ...b, x: (x - 150) * U, h: bh, cur: bh };
  });

  /* 3D Phone matched to 400x859 PNG aspect ratio */
  const phone = new THREE.Group();
  scene.add(phone);
  const SW = 2.42;
  const SH = (SW * 859) / 400;
  const shell = new THREE.MeshStandardMaterial({
    color: '#2c2c32',
    metalness: 1,
    roughness: 0.24,
  });
  const roundedShape = (w, h, r) => {
    const s = new THREE.Shape();
    const x = -w / 2;
    const y = -h / 2;
    s.moveTo(x + r, y);
    s.lineTo(x + w - r, y);
    s.quadraticCurveTo(x + w, y, x + w, y + r);
    s.lineTo(x + w, y + h - r);
    s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    s.lineTo(x + r, y + h);
    s.quadraticCurveTo(x, y + h, x, y + h - r);
    s.lineTo(x, y + r);
    s.quadraticCurveTo(x, y, x + r, y);
    return s;
  };
  const body = new THREE.ExtrudeGeometry(roundedShape(SW + 0.12, SH + 0.12, 0.34), {
    depth: 0.2,
    bevelEnabled: true,
    bevelSize: 0.04,
    bevelThickness: 0.04,
    bevelSegments: 4,
    curveSegments: 16,
  });
  body.translate(0, 0, -0.1);
  phone.add(new THREE.Mesh(body, shell));

  const sideBtn = new THREE.Mesh(new RoundedBoxGeometry(0.06, 0.7, 0.1, 2, 0.025), shell);
  sideBtn.position.set(SW / 2 + 0.1, 1.1, 0);
  phone.add(sideBtn);

  const loader = new THREE.TextureLoader();
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const tex = SCREEN_URLS.map((url) => {
    const t = loader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    return t;
  });

  const uni = {
    a: { value: tex[0] },
    b: { value: tex[0] },
    m: { value: 1 },
    size: { value: new THREE.Vector2(SW, SH) },
  };
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(SW, SH),
    new THREE.ShaderMaterial({
      uniforms: uni,
      transparent: true,
      toneMapped: false,
      vertexShader:
        'varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `
        uniform sampler2D a, b;
        uniform float m;
        uniform vec2 size;
        varying vec2 v;
        void main(){
          vec2 p = (v - 0.5) * size;
          float r = 0.27;
          vec2 q = abs(p) - (size * 0.5 - r);
          float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
          float e = smoothstep(m * 1.3 - 0.3, m * 1.3, 1.0 - v.y);
          vec3 c = mix(texture2D(b, v).rgb, texture2D(a, v).rgb, e);
          gl_FragColor = vec4(c, 1.0 - smoothstep(-0.005, 0.005, d));
          #include <colorspace_fragment>
        }
      `,
    })
  );
  screen.position.z = 0.146;
  phone.add(screen);

  let shown = 0;
  const showScreen = (i) => {
    if (i === shown) return;
    uni.a.value = tex[shown];
    uni.b.value = tex[i];
    uni.m.value = reduce ? 1 : 0;
    shown = i;
  };

  const dot = makeDotTexture([
    [0, 0.65],
    [0.35, 0.22],
    [1, 0],
  ]);
  const add = { transparent: true, depthWrite: false, blending: THREE.AdditiveBlending };
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: dot, color: '#e4e4e7', ...add }));
  scene.add(halo);
  const rings = [0, 1, 2].map(() => {
    const r = new THREE.Mesh(
      new THREE.RingGeometry(1, 1.01, 128),
      new THREE.MeshBasicMaterial({ ...add, color: '#d4d4d8', side: THREE.DoubleSide })
    );
    scene.add(r);
    return r;
  });

  const N = innerWidth < 800 ? 140 : 320;
  const pos = new Float32Array(N * 3);
  const seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos.set([(Math.random() - 0.5) * 18, (Math.random() - 0.5) * 10, -Math.random() * 7 + 1], i * 3);
    seed[i] = 0.14 + Math.random() * 0.45;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(
    dustGeo,
    new THREE.PointsMaterial({
      map: makeDotTexture([[0, 1], [0.35, 0.55], [1, 0]]),
      size: 0.055,
      color: '#e4e4e7',
      opacity: 0.28,
      ...add,
    })
  );
  scene.add(dust);

  let visW = 10;
  const visH = 2 * 14 * Math.tan(THREE.MathUtils.degToRad(15));
  const resize = () => {
    const w = canvas.clientWidth || innerWidth;
    const h = canvas.clientHeight || innerHeight;
    if (w === 0 || h === 0) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 800 ? 1.6 : 2));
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

  let p = 0;
  let last = performance.now();
  let clock = 0;
  let lastScroll = scrollY;
  let forceFirst = true;

  function frame(now) {
    if (!section.isConnected) return; // Cleanly exit loop if Framer replaced the node during hydration
    requestAnimationFrame(frame);
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    if (document.hidden && !forceFirst) return;

    const sr = section.getBoundingClientRect();
    const vh = innerHeight;
    const inView = sr.bottom > -vh * 0.25 && sr.top < vh * 1.25;
    if (!inView && !forceFirst) return;
    forceFirst = false;

    const v = Math.min(1, Math.abs(scrollY - lastScroll) / 60);
    lastScroll = scrollY;
    fx.energy += ((fx.live ? v : 0) - fx.energy) * Math.min(1, dt * 6);

    const live = fx.live ? 1 : 0;
    clock += dt * live;

    const enter = clamp(1 - sr.top / vh);
    const along = clamp(-sr.top / Math.max(1, sr.height - vh));
    const goal = enter + along * 3;
    const ci = Math.round(clamp(along * 3, 0, 3));

    setChapter(ci);
    showScreen(ci);

    if (progressBar) {
      progressBar.style.transform = `scaleX(${along.toFixed(4)})`;
    }

    p = reduce ? goal : lerp(p, goal, 1 - Math.exp(-dt * 7));
    uni.m.value = Math.min(1, uni.m.value + dt * 2.2);

    const k = 1 - Math.exp(-dt * 5);
    mouse.sx = lerp(mouse.sx, reduce ? 0 : mouse.x, k);
    mouse.sy = lerp(mouse.sy, reduce ? 0 : mouse.y, k);

    const narrow = camera.aspect < 0.85;
    const o = smooth(clamp(p));
    const side = narrow ? 0 : visW * 0.19;
    const phoneY = narrow ? visH * 0.14 : 0;

    logo.position.set(side, phoneY, -3.2);
    logo.scale.setScalar(narrow ? 0.78 : 1.12);
    logo.rotation.set(-mouse.sy * 0.1, mouse.sx * 0.25 + live * Math.sin(clock * 0.45) * 0.14, 0);
    const spread = narrow ? 1.22 : 1.68;
    bars.forEach((b, i) => {
      const amp = sound.level(i);
      const wave = live * (sound.on ? 0 : Math.sin(clock * 2.6 - i * 0.72) * 0.16 + Math.sin(clock * 1.3 + i) * 0.06);
      const want = b.h * (1 + wave + fx.energy * 0.35 * (i % 2 ? 1 : 0.5)) * (sound.on ? 0.55 + amp * 0.95 : 1) * 1.25;
      b.cur = lerp(b.cur, want, 1 - Math.exp(-dt * 16));
      setCapsuleLen(b, b.cur);
      b.g.position.set(b.x * spread, live * Math.sin(clock * 1.7 - i * 0.55) * 0.07, -Math.abs(i - 4) * 0.12);
    });

    /* Standard clean BeatWave-3D-v3 phone entrance (rises smoothly from below) */
    const s = p - 1;
    const turn = s > 0 ? Math.sin((s - Math.floor(s)) * Math.PI) : 0;
    const ps = narrow ? Math.min(0.72, visW / 3.9) : Math.min(1.02, (visH * 0.82) / (SH + 0.12));
    phone.position.set(side, lerp(-visH * 0.85, phoneY, o) + live * Math.sin(clock * 1.25) * 0.09, 0.4);
    phone.scale.setScalar(ps);
    const dir = Math.floor(Math.max(0, s)) % 2 ? 1 : -1;
    phone.rotation.set(
      mouse.sy * 0.08 + (1 - o) * -0.45,
      -0.24 + turn * 0.6 * dir + mouse.sx * 0.22 + (1 - o) * 1.35 + live * Math.sin(clock * 0.8) * 0.06,
      (1 - o) * 0.22 + live * Math.sin(clock * 0.6) * 0.012
    );

    const pulse = 1 + live * Math.sin(clock * 2) * 0.05 + sound.level(2) * 0.25 + fx.energy * 0.2;
    halo.position.set(side, phoneY, -4.5);
    halo.scale.set(9.2 * pulse, (narrow ? 6.8 : 8.2) * pulse, 1);
    halo.material.opacity = narrow ? 0.07 : 0.1;

    rings.forEach((r, i) => {
      const t = (clock * 0.2 + i / 3) % 1;
      r.position.set(side, phoneY, -3.8);
      r.scale.setScalar(1 + t * 4.2);
      r.material.opacity = (1 - t) * Math.min(1, t * 5) * 0.11;
    });

    if (live) {
      for (let i = 0; i < N; i++) {
        pos[i * 3 + 1] += seed[i] * dt * (0.5 + fx.energy * 5);
        pos[i * 3] += Math.sin(clock * 0.5 + i) * dt * 0.06;
        if (pos[i * 3 + 1] > 5) pos[i * 3 + 1] = -5;
      }
      dustGeo.attributes.position.needsUpdate = true;
    }

    renderer.render(scene, camera);
  }

  requestAnimationFrame(frame);
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    section.classList.add('no3d');
  });
}

/* Mount #bw3d-story ONCE right after BeatWave Hero — NEVER detach/re-insert live <canvas>! */
function mountStorySection() {
  const existing = $('#bw3d-story');
  if (existing) return existing;

  const tpl = $('#bw3d-story-tpl');
  if (!tpl) return null;

  const hero =
    document.querySelector('[data-framer-name="BeatWave Hero"]') ||
    document.querySelector('.framer-p2db6r-container');
  const proof =
    document.querySelector('[data-framer-name="Proof"]') ||
    document.querySelector('.framer-1k3n9vv');

  const node = tpl.content.firstElementChild.cloneNode(true);

  if (hero && hero.parentNode) {
    hero.parentNode.insertBefore(node, hero.nextSibling);
    return node;
  }
  if (proof && proof.parentNode) {
    proof.parentNode.insertBefore(node, proof);
    return node;
  }
  return null;
}

const boot = () => {
  initIntroScene();

  let activeStoryEl = null;

  const ensureStoryMounted = () => {
    // If already mounted and still connected to the live DOM, nothing to do!
    if (activeStoryEl && activeStoryEl.isConnected && $('#bw3d-story')) return true;

    const el = mountStorySection();
    if (!el) return false;

    activeStoryEl = el;
    // Wait one paint frame so clientWidth/clientHeight are settled before creating WebGL
    requestAnimationFrame(() => {
      if (el.isConnected) initStoryScene();
    });
    return true;
  };

  // Mount immediately if Hero is ready, then guard for 15s + on scroll in case Framer's
  // async React hydration reconciles and removes the injected node on a cold load
  // (works reliably on localhost, LAN, GitHub Pages, and Vercel).
  ensureStoryMounted();
  let checks = 0;
  const guardTimer = setInterval(() => {
    checks++;
    ensureStoryMounted();
    if (checks >= 50) clearInterval(guardTimer);
  }, 300);

  const scrollGuard = () => {
    ensureStoryMounted();
  };
  window.addEventListener('scroll', scrollGuard, { passive: true });
  setTimeout(() => window.removeEventListener('scroll', scrollGuard), 20000);

  window.addEventListener('load', () => {
    setTimeout(ensureStoryMounted, 150);
    setTimeout(ensureStoryMounted, 900);
    setTimeout(ensureStoryMounted, 2200);
  }, { once: true });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}

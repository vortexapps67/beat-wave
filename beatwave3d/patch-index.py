import pathlib
import sys

root = pathlib.Path(r'h:\Projects\beatwave-3d-redesign')
index_path = root / 'index.html'
backup_path = root / 'beatwave3d' / 'index.beatwave-orig.html'

if not backup_path.exists():
    backup_path.write_text(index_path.read_text(encoding='utf-8'), encoding='utf-8')
    print(f'Backed up original index.html -> {backup_path}')

html = backup_path.read_text(encoding='utf-8')

head_marker = '</head>'
main_root_marker = '<div id="main" data-framer-hydrate-v2='
body_close_marker = '</body>'

head_i = html.find(head_marker)
main_root_i = html.find(main_root_marker)
body_close = html.rfind(body_close_marker)

if head_i == -1 or main_root_i == -1 or body_close == -1:
    print(f'ERROR: Missing marker head={head_i} main_root={main_root_i} body_close={body_close}', file=sys.stderr)
    sys.exit(1)

HEAD_INJECT = """
<link rel="stylesheet" href="beatwave3d/styles.css?v=13">
<link rel="stylesheet" href="beatwave3d/site-shell.css?v=4">
<link rel="stylesheet" href="beatwave3d/page-transitions.css?v=1">
<script>document.documentElement.classList.add('bw3d-loading');</script>
<script src="beatwave3d/site-config-sync.js?v=4" defer></script>
<script src="beatwave3d/site-shell.js?v=4" defer></script>
<script src="beatwave3d/page-transitions.js?v=2" defer></script>
"""

# Placed OUTSIDE <div id="main"> so Framer React hydration NEVER mismatches or removes it.
INTRO_HTML = """
<!-- ===== BeatWave 3D Intro Stage: Liquid-Glass Logo -> Dust Disintegration -> Glowing BEATWAVE ===== -->
<section id="bw3d-intro" aria-label="BeatWave 3D introduction">
  <div id="bw3d-intro-pin">
    <div id="bw3d-intro-ambient" aria-hidden="true"></div>
    <canvas id="bw3d-intro-canvas" aria-hidden="true"></canvas>
    <img id="bw3d-intro-fallback" src="assets/images/beatwave-logo.png" alt="" aria-hidden="true">
    <div id="bw3d-blur-veil" aria-hidden="true"></div>
    <div id="bw3d-vignette" aria-hidden="true"></div>
    <div id="bw3d-wordmark-wrap">
      <div id="bw3d-wordmark-halo" aria-hidden="true"></div>
      <h2 id="bw3d-wordmark">BEATWAVE</h2>
      <p id="bw3d-subline">Pure sound. Zero noise.</p>
    </div>
    <div id="bw3d-scroll-cue" aria-hidden="true">
      <div class="bw3d-mouse"><i></i></div>
      <span>Scroll</span>
    </div>
    <button id="bw3d-skip-btn" type="button">Skip intro</button>
    <div id="bw3d-loader-ui" role="status" aria-live="polite" aria-label="Loading BeatWave">
      <div id="bw3d-loader-track" aria-hidden="true">
        <div id="bw3d-loader-fill"></div>
      </div>
      <div id="bw3d-loader-meta">
        <span id="bw3d-loader-status">Initializing engine</span>
        <span id="bw3d-loader-pct">0%</span>
      </div>
    </div>
    <div id="bw3d-exit-scrim" aria-hidden="true"></div>
  </div>
</section>
"""

# Stored in a <template> outside <div id="main"> and mounted right after Framer Hero
# once hydration settles (zero hydration mismatch!).
STORY_TEMPLATE = """
<template id="bw3d-story-tpl">
<section id="bw3d-story" aria-label="Inside BeatWave">
  <div id="bw3d-story-pin">
    <div id="bw3d-story-aura" aria-hidden="true"></div>
    <canvas id="bw3d-story-canvas" aria-hidden="true"></canvas>
    <div id="bw3d-story-top-blend" aria-hidden="true"></div>
    <div id="bw3d-story-bot-blend" aria-hidden="true"></div>
    <div id="bw3d-story-progress" aria-hidden="true"></div>

    <article class="bw3d-chapter on">
      <img class="bw3d-fallback-img" src="assets/images/beatwave%20home-portrait.png" alt="BeatWave home screen" loading="lazy">
      <h2>Open it and press play</h2>
      <p>Your recent albums and playlists are on the first screen. There is no sign-up before the music.</p>
    </article>

    <article class="bw3d-chapter">
      <img class="bw3d-fallback-img" src="assets/images/beatwave%20search-portrait.png" alt="BeatWave search screen" loading="lazy">
      <h2>Search the whole catalogue</h2>
      <p>Find tracks, albums and artists on YouTube Music, or browse by mood when you don’t have a name in mind.</p>
    </article>

    <article class="bw3d-chapter">
      <img class="bw3d-fallback-img" src="assets/images/beatwave%20player-portrait.png" alt="BeatWave player screen" loading="lazy">
      <h2>No break between songs</h2>
      <p>Media3 playback with gapless transitions, crossfade, a built-in equaliser and a sleep timer.</p>
    </article>

    <article class="bw3d-chapter">
      <img class="bw3d-fallback-img" src="assets/images/beatwave%20album-portrait.png" alt="BeatWave album screen" loading="lazy">
      <h2>The app takes the album’s colour</h2>
      <p>Artist and album pages pick up their palette from the cover, so each one looks like its record.</p>
    </article>

    <nav id="bw3d-dots" aria-label="App screen chapters">
      <button type="button" class="on" aria-label="Home screen" aria-current="true"></button>
      <button type="button" aria-label="Search screen" aria-current="false"></button>
      <button type="button" aria-label="Player screen" aria-current="false"></button>
      <button type="button" aria-label="Album screen" aria-current="false"></button>
    </nav>

    <div id="bw3d-controls">
      <button id="bw3d-sound-btn" class="bw3d-pill" type="button" aria-pressed="false">
        <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true">
          <path d="M2 6v4M5 3.5v9M8 1.5v13M11 4.5v7M14 6.5v3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>
        </svg>
        <span>Play sound</span>
      </button>
      <button id="bw3d-motion-btn" class="bw3d-pill" type="button" aria-pressed="false">Pause motion</button>
    </div>
  </div>
</section>
</template>
<script src="beatwave3d/bundle.js?v=13" defer></script>
"""

out = (
    html[:head_i]
    + HEAD_INJECT
    + html[head_i:main_root_i]
    + INTRO_HTML
    + html[main_root_i:body_close]
    + STORY_TEMPLATE
    + html[body_close:]
)

index_path.write_text(out, encoding='utf-8')
print(f'Patched index.html (hydration-safe!) Size: {len(html)} -> {len(out)} bytes')

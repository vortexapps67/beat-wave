import pathlib
import re

root = pathlib.Path(r'h:\Projects\beatwave-3d-redesign')

targets = sorted((root / 'subpages').glob('*.html')) + [
    root / 'privacy-policy.html',
    root / 'terms.html',
    root / 'toc.html',
    root / '404.html',
]

def extract_tag(html, pattern, default=''):
    m = re.search(pattern, html, re.S | re.I)
    return m.group(1).strip() if m else default

def build_page(path: pathlib.Path):
    if not path.exists():
        return False
    orig = path.read_text(encoding='utf-8')
    rel = path.relative_to(root)
    in_sub = 'subpages' in rel.parts
    prefix = '../' if in_sub else './'

    # Keep redirect stubs tiny & functional
    if 'http-equiv="refresh"' in orig.lower() or path.name in ('pricing.html', 'privacy.html'):
        dest = '../developers.html' if path.name == 'pricing.html' else '../privacy-policy.html'
        path.write_text(f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Beatwave</title>
  <meta http-equiv="refresh" content="0;url={dest}">
  <link rel="icon" type="image/png" href="{prefix}assets/images/beatwave-logo.png">
</head>
<body style="background:#050507;color:#f5f5f7;font-family:Inter,system-ui,sans-serif;padding:48px;text-align:center;">
  <p>Redirecting to <a href="{dest}" style="color:#fff;">{dest}</a>…</p>
  <script>location.replace('{dest}');</script>
</body>
</html>
""", encoding='utf-8')
        return True

    # Extract meta description
    desc = extract_tag(orig, r'<meta\s+name="description"\s+content="([^"]*)"', 'BeatWave — free, ad-free, open-source music player by VortexApps.')

    # Extract <main> inner content
    main_inner = extract_tag(orig, r'<main[^>]*>(.*?)</main>', '')
    if not main_inner:
        main_inner = extract_tag(orig, r'<body[^>]*>(.*?)</body>', '')

    # Extract hero title (<h1>), lede (.bw-lede or first <p>), updated meta (.bw-updated)
    h1_html = extract_tag(main_inner, r'<h1[^>]*>(.*?)</h1>', path.stem.replace('_', ' ').replace('-', ' ').title())
    lede_html = extract_tag(main_inner, r'<p\s+class="bw-lede"[^>]*>(.*?)</p>', '')
    updated_html = extract_tag(main_inner, r'<p\s+class="bw-updated"[^>]*>(.*?)</p>', '')

    # Strip old eyebrow, h1, lede, updated from body content so there is zero repetition
    body_html = main_inner
    body_html = re.sub(r'<p\s+class="bw-doc-eyebrow"[^>]*>.*?</p>', '', body_html, flags=re.S | re.I)
    body_html = re.sub(r'<h1[^>]*>.*?</h1>', '', body_html, count=1, flags=re.S | re.I)
    if lede_html:
        body_html = re.sub(r'<p\s+class="bw-lede"[^>]*>.*?</p>', '', body_html, count=1, flags=re.S | re.I)
    if updated_html:
        body_html = re.sub(r'<p\s+class="bw-updated"[^>]*>.*?</p>', '', body_html, count=1, flags=re.S | re.I)

    # Fix any stray relative links
    body_html = re.sub(r'href="(?:\./|/)?feature(?:\.html)?"', f'href="{prefix}subpages/features.html"', body_html)

    # Add smooth scroll-reveal attributes to top-level headings, grids, notes, and tables
    body_html = re.sub(r'<h2(?![^>]*data-bw-reveal)', '<h2 data-bw-reveal', body_html)
    body_html = re.sub(r'<div class="bw-grid"(?![^>]*data-bw-reveal)', '<div class="bw-grid" data-bw-reveal', body_html)
    body_html = re.sub(r'<div class="bw-table-wrap"(?![^>]*data-bw-reveal)', '<div class="bw-table-wrap" data-bw-reveal', body_html)
    body_html = re.sub(r'<div class="bw-note"(?![^>]*data-bw-reveal)', '<div class="bw-note" data-bw-reveal', body_html)

    # Active navbar highlight helper
    def nav_cls(key):
        if key == 'features' and path.name == 'features.html':
            return ' class="active" aria-current="page"'
        if key == 'updates' and path.name == 'updates.html':
            return ' class="active" aria-current="page"'
        return ''

    hero_actions = ''
    if path.name in ('features.html', 'download.html', 'updates.html', '404.html'):
        hero_actions = f"""
        <div class="bw-sub-actions">
          <a class="bw-btn bw-btn--primary" href="{prefix}subpages/download.html">Download BeatWave</a>
          <a class="bw-btn" href="{prefix}web.html">Open Web Player</a>
        </div>"""

    out = f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Beatwave</title>
  <meta name="description" content="{desc}">
  <meta name="theme-color" content="#050507">
  <meta name="color-scheme" content="dark">
  <link rel="icon" type="image/png" href="{prefix}assets/images/beatwave-logo.png">
  <link rel="apple-touch-icon" href="{prefix}assets/images/beatwave-logo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{prefix}site-a11y.css?v=1">
  <link rel="stylesheet" href="{prefix}beatwave3d/page-transitions.css?v=1">
  <link rel="stylesheet" href="{prefix}beatwave3d/site-shell.css?v=2">
  <link rel="stylesheet" href="{prefix}beatwave3d/subpage.css?v=1">
  <script src="{prefix}site-prefs.js?v=1" defer></script>
  <script src="{prefix}beatwave3d/page-transitions.js?v=2" defer></script>
  <script src="{prefix}beatwave3d/site-shell.js?v=2" defer></script>
</head>
<body class="bw-sub">
  <a class="bw-skip" href="#main">Skip to content</a>
  <div id="bw-sub-progress" aria-hidden="true"></div>
  <canvas id="bw-sub-canvas" aria-hidden="true"></canvas>
  <div id="bw-sub-scrim" aria-hidden="true"></div>

  <!-- Exact index.html Floating Pill Navbar -->
  <div class="bw-pill-nav-wrap">
    <nav class="bw-pill-nav" aria-label="Primary">
      <a class="bw-pill-brand" href="{prefix}index.html">
        <img src="{prefix}assets/images/beatwave-logo.png" alt="BeatWave" width="28" height="28">
        <span>BeatWave</span>
      </a>
      <div class="bw-pill-links">
        <a href="{prefix}subpages/features.html"{nav_cls('features')}>Features</a>
        <a href="{prefix}developers.html">Developers</a>
        <a href="{prefix}subpages/updates.html"{nav_cls('updates')}>GitHub</a>
      </div>
      <a class="bw-pill-cta" href="https://github.com/vortexapps67/BeatWave/" target="_blank" rel="noopener">Open source ↗</a>
    </nav>
  </div>

  <main id="main" class="bw-sub-main" tabindex="-1">
    <section class="bw-sub-hero">
      <h1>{h1_html}</h1>
      {f'<p class="bw-sub-lede">{lede_html}</p>' if lede_html else ''}
      {f'<p class="bw-sub-meta">{updated_html}</p>' if updated_html else ''}
      {hero_actions}
    </section>

    <div class="bw-sub-content">
      {body_html.strip()}
    </div>
  </main>

  <!-- Exact index.html Floating Rounded-Pill Footer -->
  <div class="bw-pill-footer-wrap">
    <footer class="bw-pill-footer">
      <a class="bw-pill-brand" href="{prefix}index.html">
        <img src="{prefix}assets/images/beatwave-logo.png" alt="BeatWave" width="26" height="26">
        <span>BeatWave</span>
      </a>
      <nav class="bw-pf-links" aria-label="Footer">
        <a href="{prefix}subpages/features.html">Features</a>
        <a href="{prefix}developers.html">Developers</a>
        <a href="{prefix}subpages/download.html">Download</a>
        <a href="{prefix}subpages/help.html">Help</a>
        <a href="https://github.com/vortexapps67/BeatWave/" target="_blank" rel="noopener">GitHub</a>
        <a href="{prefix}privacy-policy.html">Privacy</a>
      </nav>
      <span class="bw-pf-copy">&copy; 2026 BeatWave by Vortex Apps. GPL-3.0 open source.</span>
    </footer>
  </div>

  <script src="{prefix}beatwave-admin.js" defer></script>
  <script src="{prefix}beatwave3d/subpage-bundle.js?v=1" defer></script>
</body>
</html>
"""
    path.write_text(out, encoding='utf-8')
    return True

rebuilt = 0
for p in targets:
    if build_page(p):
        rebuilt += 1
        print(f'Rebuilt: {p.relative_to(root)}')

print(f'Total subpages rebuilt with index.html 3D/Framer theme: {rebuilt}')

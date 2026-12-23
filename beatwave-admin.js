/* =====================================================================
   BeatWave Site Config, Announcement Ticker & Admin Panel
   Persisted locally via localStorage ('beatwave-site-config-v1').
   Open Admin Panel: click bottom-right gear icon or press Ctrl+Shift+A
   Syncs live via Firebase Realtime Database (config.js generated from GitHub Secrets via build-config.js)
   ===================================================================== */
(function () {
  var STORAGE_KEY = 'beatwave-site-config-v1';
  var PASSCODE = 'beatwave67';
  var adminDb = null;
  var firebaseStatus = 'Local Mode (no Firebase config)';

  var DEFAULT_CONFIG = {
    tickerEnabled: true,
    tickerText: 'BeatWave v6.1.1 (Android) & v2.0 (PC) are live on GitHub Releases — 100% free, zero ads, zero tracking · Support: beatwave@gmail.com',
    tickerLink: 'https://github.com/vortexapps67/BeatWave/releases/latest',
    releaseUrl: 'https://github.com/vortexapps67/BeatWave/releases/latest',
    releaseText: 'GitHub Releases',
    releaseSubtext: 'Download on',
    repoUrl: 'https://github.com/vortexapps67/BeatWave/',
    pcUrl: 'https://beatwavepc.vercel.app',
    pcRepoUrl: 'https://github.com/vortexapps67/beatwavepc',
    supportEmail: 'beatwave@gmail.com'
  };

  function loadConfig() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, DEFAULT_CONFIG);
      var parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_CONFIG, parsed || {});
    } catch (_) {
      return Object.assign({}, DEFAULT_CONFIG);
    }
  }

  function saveConfig(cfg) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cfg));
    } catch (_) {}
  }

  function initFirebaseSync(onUpdate) {
    try {
      if (typeof window.firebase === 'undefined' || typeof firebaseConfigs === 'undefined' || !firebaseConfigs || !firebaseConfigs.adminConfig) {
        firebaseStatus = 'Local Mode (config.js not loaded)';
        return;
      }
      var cfg = firebaseConfigs.adminConfig;
      if (!cfg.apiKey || String(cfg.apiKey).indexOf('YOUR_') === 0 || !cfg.databaseURL) {
        firebaseStatus = 'Local Mode (set GitHub Secrets)';
        return;
      }
      var appName = 'beatwave-admin-sync';
      var app = window.firebase.apps && window.firebase.apps.some(function (a) { return a.name === appName; })
        ? window.firebase.app(appName)
        : window.firebase.initializeApp(cfg, appName);
      adminDb = app.database();
      firebaseStatus = 'Firebase Connected (Live Sync)';

      var keyMap = {
        announcementActive: 'tickerEnabled',
        announcement: 'tickerText',
        tickerLink: 'tickerLink',
        downloadText: 'releaseText',
        downloadLink: 'releaseUrl',
        releaseSubtext: 'releaseSubtext',
        repoUrl: 'repoUrl',
        pcUrl: 'pcUrl',
        pcRepoUrl: 'pcRepoUrl',
        supportEmail: 'supportEmail'
      };

      Object.keys(keyMap).forEach(function (fbKey) {
        adminDb.ref(fbKey).on('value', function (snap) {
          var val = snap.val();
          if (val !== null && val !== undefined && val !== '') {
            state[keyMap[fbKey]] = val;
          } else if (fbKey === 'announcementActive' && typeof val === 'boolean') {
            state.tickerEnabled = val;
          }
          saveConfig(state);
          applyConfigToDom();
          if (onUpdate) onUpdate();
        });
      });
    } catch (err) {
      firebaseStatus = 'Firebase Error (falling back to local)';
    }
  }

  function pushConfigToFirebase(cfg) {
    if (!adminDb) return Promise.resolve(false);
    return Promise.all([
      adminDb.ref('announcementActive').set(!!cfg.tickerEnabled),
      adminDb.ref('announcement').set(cfg.tickerText || ''),
      adminDb.ref('tickerLink').set(cfg.tickerLink || ''),
      adminDb.ref('downloadText').set(cfg.releaseText || ''),
      adminDb.ref('downloadLink').set(cfg.releaseUrl || ''),
      adminDb.ref('releaseSubtext').set(cfg.releaseSubtext || ''),
      adminDb.ref('repoUrl').set(cfg.repoUrl || ''),
      adminDb.ref('pcUrl').set(cfg.pcUrl || ''),
      adminDb.ref('pcRepoUrl').set(cfg.pcRepoUrl || ''),
      adminDb.ref('supportEmail').set(cfg.supportEmail || '')
    ]).then(function () { return true; });
  }

  var state = loadConfig();

  function injectStyles() {
    if (document.getElementById('bw-admin-styles')) return;
    var style = document.createElement('style');
    style.id = 'bw-admin-styles';
    style.textContent = [
      /* Announcement Ticker */
      '#bw-ticker { position: fixed; top: 0; left: 0; right: 0; height: 34px; z-index: 9990; background: rgba(8, 8, 12, 0.92); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); border-bottom: 1px solid rgba(255,255,255,0.12); display: flex; align-items: center; overflow: hidden; font-family: Inter, system-ui, -apple-system, sans-serif; font-size: 12px; letter-spacing: 0.01em; color: #f4f4f5; }',
      '#bw-ticker.bw-hidden { display: none !important; }',
      '#bw-ticker a { color: inherit; text-decoration: none; display: flex; align-items: center; width: 100%; height: 100%; }',
      '.bw-ticker-track { display: flex; width: max-content; animation: bw-marquee 30s linear infinite; will-change: transform; }',
      '#bw-ticker:hover .bw-ticker-track { animation-play-state: paused; }',
      '.bw-ticker-item { display: inline-flex; align-items: center; gap: 10px; padding: 0 36px; white-space: nowrap; color: #e4e4e7; }',
      '.bw-ticker-dot { width: 6px; height: 6px; border-radius: 50%; background: #ffffff; box-shadow: 0 0 8px rgba(255,255,255,0.85); flex-shrink: 0; }',
      '@keyframes bw-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }',
      'body.bw-has-ticker { padding-top: 34px !important; }',
      'body.bw-has-ticker #bw-scroll-progress { top: 34px !important; }',

      /* Footer Admin Link */
      '#bw-admin-footer-link { background: transparent; border: none; color: inherit; font: inherit; font-size: 13px; opacity: 0.65; cursor: pointer; padding: 0; margin-left: 12px; text-decoration: none; transition: opacity 0.15s ease; }',
      '#bw-admin-footer-link:hover { opacity: 1; text-decoration: underline; }',
      '.bw-legal-link { color: inherit; font: inherit; font-size: 13px; opacity: 0.65; margin-left: 12px; text-decoration: none; transition: opacity 0.15s ease; }',
      '.bw-legal-link:hover { opacity: 1; text-decoration: underline; }',
      '#bw-admin-footer-wrap { display: inline-flex; align-items: center; gap: 10px; font-family: Inter, system-ui, -apple-system, sans-serif; font-size: 12px; color: #a1a1aa; }',

      /* Cookie Consent Banner */
      '#bw-cookie-banner { position: fixed; left: 16px; right: 16px; bottom: 16px; max-width: 680px; margin: 0 auto; z-index: 9992; background: rgba(12, 12, 16, 0.94); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.14); border-radius: 16px; padding: 14px 18px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; box-shadow: 0 18px 50px rgba(0,0,0,0.65); font-family: Inter, system-ui, -apple-system, sans-serif; color: #e4e4e7; font-size: 13px; line-height: 1.45; }',
      '#bw-cookie-banner a { color: #ffffff; text-decoration: underline; text-underline-offset: 2px; }',
      '.bw-ck-actions { display: flex; gap: 8px; flex-shrink: 0; }',
      '.bw-ck-btn { border-radius: 999px; padding: 8px 14px; font-size: 12px; font-weight: 600; cursor: pointer; border: 1px solid rgba(255,255,255,0.16); background: #1a1a22; color: #f4f4f5; transition: all 0.15s ease; }',
      '.bw-ck-btn:hover { background: #262630; border-color: rgba(255,255,255,0.35); }',
      '.bw-ck-btn.accept { background: #f4f4f5; color: #050507; border-color: #f4f4f5; }',
      '.bw-ck-btn.accept:hover { background: #ffffff; }',

      /* VortexApps Developers Section */
      '#developers { width: 100%; max-width: 1120px; margin: 0 auto; padding: 88px 24px; box-sizing: border-box; font-family: Inter, system-ui, -apple-system, sans-serif; color: #f4f4f5; }',
      '.bw-dev-badge { display: inline-flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.05); font-size: 12px; font-weight: 500; color: #d4d4d8; margin-bottom: 18px; }',
      '.bw-dev-dot { width: 7px; height: 7px; border-radius: 50%; background: #ffffff; box-shadow: 0 0 10px rgba(255,255,255,0.8); }',
      '.bw-dev-heading { font-family: "Bricolage Grotesque", Inter, sans-serif; font-size: clamp(32px, 5vw, 52px); font-weight: 700; letter-spacing: -0.04em; line-height: 1.04; margin: 0 0 14px; color: #fafafa; }',
      '.bw-dev-sub { max-width: 620px; font-size: 16px; line-height: 1.6; color: #a1a1aa; margin: 0 0 36px; }',
      '.bw-dev-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 16px; margin-bottom: 24px; }',
      '.bw-dev-card { background: #101014; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; padding: 24px; transition: border-color 0.2s ease, transform 0.2s ease; }',
      '.bw-dev-card:hover { border-color: rgba(255,255,255,0.28); transform: translateY(-2px); }',
      '.bw-dev-name { font-family: "Bricolage Grotesque", Inter, sans-serif; font-size: 22px; font-weight: 700; letter-spacing: -0.02em; color: #fafafa; margin: 0 0 4px; }',
      '.bw-dev-role { font-size: 13px; color: #a1a1aa; margin: 0 0 14px; }',
      '.bw-dev-bio { font-size: 14px; line-height: 1.55; color: #d4d4d8; margin: 0; }',
      '.bw-dev-meta { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; background: #0c0c10; border: 1px solid rgba(255,255,255,0.09); border-radius: 16px; padding: 18px 22px; }',
      '.bw-dev-stack { font-size: 13px; color: #a1a1aa; line-height: 1.5; }',
      '.bw-dev-stack strong { color: #e4e4e7; font-weight: 600; }',
      '.bw-dev-cta { display: inline-flex; align-items: center; gap: 8px; padding: 11px 20px; border-radius: 999px; background: #f4f4f5; color: #050507; text-decoration: none; font-size: 13px; font-weight: 600; transition: background 0.15s ease, transform 0.15s ease; white-space: nowrap; }',
      '.bw-dev-cta:hover { background: #ffffff; transform: translateY(-1px); }',

      /* Admin Modal */
      '#bw-admin-overlay { position: fixed; inset: 0; z-index: 10000; background: rgba(0,0,0,0.72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: 16px; font-family: Inter, system-ui, -apple-system, sans-serif; }',
      '#bw-admin-overlay.open { display: flex; }',
      '#bw-admin-dialog { width: 100%; max-width: 520px; max-height: 90vh; overflow-y: auto; background: #0c0c10; border: 1px solid rgba(255,255,255,0.16); border-radius: 18px; box-shadow: 0 24px 80px rgba(0,0,0,0.8); color: #f4f4f5; }',
      '.bw-adm-head { display: flex; align-items: center; justify-content: space-between; padding: 18px 22px; border-bottom: 1px solid rgba(255,255,255,0.09); }',
      '.bw-adm-title { display: flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 600; letter-spacing: -0.01em; }',
      '.bw-adm-title img { width: 24px; height: 24px; border-radius: 6px; border: 1px solid rgba(255,255,255,0.2); }',
      '.bw-adm-close { background: transparent; border: none; color: #a1a1aa; font-size: 22px; line-height: 1; cursor: pointer; padding: 2px 6px; border-radius: 6px; }',
      '.bw-adm-close:hover { color: #fff; background: rgba(255,255,255,0.08); }',
      '.bw-adm-body { padding: 20px 22px; display: flex; flex-direction: column; gap: 16px; }',
      '.bw-adm-field { display: flex; flex-direction: column; gap: 6px; }',
      '.bw-adm-field label { font-size: 12px; font-weight: 500; color: #d4d4d8; }',
      '.bw-adm-hint { font-size: 11px; color: #71717a; }',
      '.bw-adm-input { width: 100%; box-sizing: border-box; background: #141419; border: 1px solid rgba(255,255,255,0.14); border-radius: 10px; padding: 10px 12px; color: #f4f4f5; font-size: 13px; font-family: inherit; outline: none; transition: border-color 0.15s ease; }',
      '.bw-adm-input:focus { border-color: rgba(255,255,255,0.5); }',
      '.bw-adm-toggle { display: flex; align-items: center; justify-content: space-between; background: #141419; border: 1px solid rgba(255,255,255,0.1); border-radius: 10px; padding: 10px 12px; cursor: pointer; }',
      '.bw-adm-toggle span { font-size: 13px; font-weight: 500; color: #f4f4f5; }',
      '.bw-adm-toggle input { width: 18px; height: 18px; accent-color: #ffffff; cursor: pointer; }',
      '.bw-adm-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }',
      '.bw-adm-actions { display: flex; flex-wrap: wrap; gap: 10px; padding-top: 6px; }',
      '.bw-adm-btn { border: 1px solid rgba(255,255,255,0.16); background: #1a1a22; color: #f4f4f5; border-radius: 10px; padding: 10px 14px; font-size: 13px; font-weight: 500; cursor: pointer; transition: all 0.15s ease; }',
      '.bw-adm-btn:hover { background: #262630; border-color: rgba(255,255,255,0.35); }',
      '.bw-adm-btn.primary { background: #ffffff; color: #050507; border-color: #ffffff; font-weight: 600; flex: 1; }',
      '.bw-adm-btn.primary:hover { background: #e4e4e7; }',
      '.bw-adm-status { font-size: 12px; min-height: 16px; color: #a1a1aa; }',
      '.bw-adm-status.ok { color: #d4d4d8; }',
      '.bw-adm-status.err { color: #f87171; }',
      '.bw-adm-divider { border: 0; border-top: 1px solid rgba(255,255,255,0.08); margin: 2px 0; }',
    ].join('\n');
    document.head.appendChild(style);
  }

  function renderTicker() {
    var existing = document.getElementById('bw-ticker');
    if (!existing) {
      existing = document.createElement('div');
      existing.id = 'bw-ticker';
      existing.setAttribute('role', 'region');
      existing.setAttribute('aria-label', 'Announcement');
      document.body.insertBefore(existing, document.body.firstChild);
    }

    if (!state.tickerEnabled || !String(state.tickerText || '').trim()) {
      existing.classList.add('bw-hidden');
      document.body.classList.remove('bw-has-ticker');
      return;
    }

    existing.classList.remove('bw-hidden');
    document.body.classList.add('bw-has-ticker');

    var msg = String(state.tickerText).trim();
    var href = String(state.tickerLink || '').trim();
    var itemHtml = '<span class="bw-ticker-item"><span class="bw-ticker-dot"></span>' + escapeHtml(msg) + '</span>';
    var trackHtml = '<div class="bw-ticker-track">' + itemHtml.repeat(8) + '</div>';

    if (href) {
      existing.innerHTML = '<a href="' + escapeAttr(href) + '" target="_blank" rel="noopener noreferrer">' + trackHtml + '</a>';
    } else {
      existing.innerHTML = trackHtml;
    }
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function escapeAttr(s) {
    return escapeHtml(s).replace(/"/g, '&quot;');
  }

  function applyConfigToDom() {
    renderTicker();

    var relUrl = String(state.releaseUrl || DEFAULT_CONFIG.releaseUrl).trim();
    var relText = String(state.releaseText || DEFAULT_CONFIG.releaseText).trim();
    var relSub = String(state.releaseSubtext || DEFAULT_CONFIG.releaseSubtext).trim();
    var repoUrl = String(state.repoUrl || DEFAULT_CONFIG.repoUrl).trim();
    var pcUrl = String(state.pcUrl || DEFAULT_CONFIG.pcUrl).trim();
    var email = String(state.supportEmail || DEFAULT_CONFIG.supportEmail).trim();

    // Update GitHub Release / Download / PC links & button text live
    var anchors = document.querySelectorAll('a[href]');
    anchors.forEach(function (a) {
      var h = a.getAttribute('href') || '';
      var txtAll = (a.textContent || '').trim();
      if (/Get BeatWave PC/i.test(txtAll) || /beatwavepc\.vercel\.app/i.test(h)) {
        a.setAttribute('href', pcUrl);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } else if (/github\.com\/(?:vortexapps67|beatlabs790)\/beatwave\/releases/i.test(h) || /apple\.com\/app-store/i.test(h)) {
        a.setAttribute('href', relUrl);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
        // Update visible button label if it matches default/previous release button text
        if (/GitHub Releases|GitHub APK|App Store/i.test(a.textContent || '')) {
          var bold = a.querySelector('strong, b');
          var nodes = a.querySelectorAll('p, span, div');
          var updated = false;
          nodes.forEach(function (n) {
            if (n.children.length === 0) {
              var txt = (n.textContent || '').trim();
              if (txt === 'GitHub APK' || txt === 'GitHub Releases' || txt === 'App Store' || n.dataset.bwRel === 'main') {
                n.textContent = relText;
                n.dataset.bwRel = 'main';
                updated = true;
              } else if (txt === 'Download on' || txt === 'Download on the' || n.dataset.bwRel === 'sub') {
                n.textContent = relSub;
                n.dataset.bwRel = 'sub';
              }
            }
          });
          if (!updated && bold) bold.textContent = relText;
        }
      } else if (/github\.com\/(?:vortexapps67|beatlabs790)\/beatwave\/?$/i.test(h) || /play\.google\.com\/store/i.test(h)) {
        a.setAttribute('href', repoUrl);
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      } else if (/^mailto:/i.test(h)) {
        a.setAttribute('href', 'mailto:' + email);
      }
    });
  }

  function injectDevelopersSection() {
    if (document.getElementById('developers')) return;
    if (window.location.pathname.indexOf('/subpages/') !== -1) return;
    var footer = document.querySelector('footer, [data-framer-name="Footer"]');
    if (!footer || !footer.parentElement) return;

    var sec = document.createElement('section');
    sec.id = 'developers';
    sec.setAttribute('aria-label', 'Developers — VortexApps');
    sec.innerHTML = [
      '<div class="bw-dev-badge"><img src="./assets/images/vortexapps-logo.png" alt="VortexApps" style="width:18px;height:18px;border-radius:5px;object-fit:cover;"><span>VortexApps &middot; Patna, India</span></div>',
      '<h2 class="bw-dev-heading">Built by VortexApps.</h2>',
      '<p class="bw-dev-sub">A two-person engineering studio building AI-powered products and scalable, high-performance software systems — focused on clean architecture, simplicity, and fast iteration.</p>',
      '<div class="bw-dev-grid">',
      '  <div class="bw-dev-card">',
      '    <h3 class="bw-dev-name">Akshansh Sinha</h3>',
      '    <p class="bw-dev-role">UI/UX, Frontend, Backend</p>',
      '    <p class="bw-dev-bio">@akshansh_6969</p>',
      '  </div>',
      '  <div class="bw-dev-card">',
      '    <h3 class="bw-dev-name">Aarav Sharma</h3>',
      '    <p class="bw-dev-role">UI/Frontend</p>',
      '    <p class="bw-dev-bio">@aarav_sharma_sui</p>',
      '  </div>',
      '  <div class="bw-dev-card">',
      '    <h3 class="bw-dev-name">Aarav Singh</h3>',
      '    <p class="bw-dev-role">UI/Frontend</p>',
      '    <p class="bw-dev-bio">@precizerr</p>',
      '  </div>',
      '  <div class="bw-dev-card">',
      '    <h3 class="bw-dev-name">Arshh</h3>',
      '    <p class="bw-dev-role">Frontend, Backend</p>',
      '    <p class="bw-dev-bio">@arshhispro_</p>',
      '  </div>',
      '</div>',
      '<div class="bw-dev-meta">',
      '  <div class="bw-dev-stack"><strong>Stack:</strong> React &middot; Next.js &middot; TypeScript &middot; Node.js &middot; Python &middot; Firebase &middot; PostgreSQL &middot; WebSockets &middot; Tailwind CSS &middot; Gemini / ML</div>',
      '  <a class="bw-dev-cta" href="./developers.html">Meet the Team &rarr;</a>',
      '</div>'
    ].join('\n');

    footer.parentElement.insertBefore(sec, footer);
  }

  function injectFooterAdminLink(onOpen) {
    if (document.getElementById('bw-admin-footer-link')) return;
    // Try placing directly inside the footer copyright row / footer element
    var footer = document.querySelector('footer, [data-framer-name="Footer"]');
    var btn = document.createElement('button');
    btn.id = 'bw-admin-footer-link';
    btn.type = 'button';
    btn.textContent = 'Admin';
    btn.setAttribute('aria-label', 'Open BeatWave Admin Panel');
    btn.addEventListener('click', onOpen);

    var basePrefix = window.location.pathname.indexOf('/subpages/') !== -1 ? '../' : './';
    var privLink = document.createElement('a');
    privLink.className = 'bw-legal-link';
    privLink.href = basePrefix + 'privacy-policy.html';
    privLink.textContent = 'Privacy';
    var termsLink = document.createElement('a');
    termsLink.className = 'bw-legal-link';
    termsLink.href = basePrefix + 'terms.html';
    termsLink.textContent = 'Terms';

    if (footer) {
      // Append cleanly next to copyright text if present
      var copyEl = null;
      var allP = footer.querySelectorAll('p, span');
      for (var i = allP.length - 1; i >= 0; i--) {
        if (/©|2026|BeatWave/.test(allP[i].textContent || '') && allP[i].children.length === 0) {
          copyEl = allP[i];
          break;
        }
      }
      if (copyEl && copyEl.parentElement) {
        var sep1 = document.createElement('span');
        sep1.textContent = '·';
        sep1.style.cssText = 'opacity:0.45;margin-left:12px;';
        copyEl.parentElement.appendChild(sep1);
        copyEl.parentElement.appendChild(privLink);
        copyEl.parentElement.appendChild(termsLink);
        copyEl.parentElement.appendChild(btn);
      } else {
        var wrap = document.createElement('div');
        wrap.id = 'bw-admin-footer-wrap';
        wrap.style.cssText = 'display:flex;justify-content:center;padding:12px 0 20px;';
        wrap.appendChild(privLink);
        wrap.appendChild(termsLink);
        wrap.appendChild(btn);
        footer.appendChild(wrap);
      }
    } else {
      var fallback = document.createElement('div');
      fallback.id = 'bw-admin-footer-wrap';
      fallback.style.cssText = 'display:flex;justify-content:center;padding:18px 0 28px;';
      fallback.appendChild(privLink);
      fallback.appendChild(termsLink);
      fallback.appendChild(btn);
      document.body.appendChild(fallback);
    }
  }

  function injectCookieBanner() {
    var CK_KEY = 'beatwave-cookie-consent-v1';
    try {
      if (localStorage.getItem(CK_KEY)) return;
    } catch (_) {}
    if (document.getElementById('bw-cookie-banner')) return;

    var basePrefix = window.location.pathname.indexOf('/subpages/') !== -1 ? '../' : './';
    var banner = document.createElement('div');
    banner.id = 'bw-cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML = [
      '<span>We use minimal local storage for preferences — zero ads, zero tracking. See our <a href="' + basePrefix + 'privacy-policy.html">Privacy Policy</a> &amp; <a href="' + basePrefix + 'terms.html">Terms</a>.</span>',
      '<div class="bw-ck-actions">',
      '  <button type="button" class="bw-ck-btn" id="bw-ck-essential">Essential Only</button>',
      '  <button type="button" class="bw-ck-btn accept" id="bw-ck-accept">Accept All</button>',
      '</div>'
    ].join('\n');
    document.body.appendChild(banner);

    function dismiss(val) {
      try { localStorage.setItem(CK_KEY, val); } catch (_) {}
      banner.remove();
    }
    document.getElementById('bw-ck-essential').addEventListener('click', function () { dismiss('essential'); });
    document.getElementById('bw-ck-accept').addEventListener('click', function () { dismiss('all'); });
  }

  function buildAdminUI() {
    if (document.getElementById('bw-admin-overlay')) return;

    var logoSrc = window.location.pathname.indexOf('/subpages/') !== -1
      ? '../assets/images/beatwave-logo.png'
      : './assets/images/beatwave-logo.png';

    var overlay = document.createElement('div');
    overlay.id = 'bw-admin-overlay';
    overlay.setAttribute('data-lenis-prevent', '');
    overlay.innerHTML = [
      '<div id="bw-admin-dialog" role="dialog" aria-modal="true" aria-label="BeatWave Admin Panel" data-lenis-prevent>',
      '  <div class="bw-adm-head">',
      '    <div class="bw-adm-title"><img src="' + logoSrc + '" alt="BeatWave"><span>BeatWave Admin Panel</span></div>',
      '    <button type="button" class="bw-adm-close" id="bw-adm-close" aria-label="Close">&times;</button>',
      '  </div>',
      '  <div class="bw-adm-body" id="bw-adm-login">',
      '    <div class="bw-adm-field">',
      '      <label for="bw-adm-pass">Admin Passcode</label>',
      '      <input id="bw-adm-pass" class="bw-adm-input" type="password" placeholder="Enter admin passcode">',
      '      <span class="bw-adm-hint" id="bw-adm-conn-hint"></span>',
      '    </div>',
      '    <div class="bw-adm-actions">',
      '      <button type="button" class="bw-adm-btn primary" id="bw-adm-unlock">Unlock Panel</button>',
      '    </div>',
      '    <div class="bw-adm-status err" id="bw-adm-login-err"></div>',
      '  </div>',
      '  <div class="bw-adm-body" id="bw-adm-editor" style="display:none;">',
      '    <label class="bw-adm-toggle">',
      '      <span>Show Announcement Ticker</span>',
      '      <input id="bw-cfg-ticker-on" type="checkbox">',
      '    </label>',
      '    <div class="bw-adm-field">',
      '      <label for="bw-cfg-ticker-text">Announcement Ticker Text</label>',
      '      <input id="bw-cfg-ticker-text" class="bw-adm-input" type="text" placeholder="e.g. BeatWave v5.0 is out now!">',
      '    </div>',
      '    <div class="bw-adm-field">',
      '      <label for="bw-cfg-ticker-link">Announcement Ticker Link (optional)</label>',
      '      <input id="bw-cfg-ticker-link" class="bw-adm-input" type="url" placeholder="https://github.com/vortexapps67/BeatWave/releases">',
      '    </div>',
      '    <hr class="bw-adm-divider">',
      '    <div class="bw-adm-row">',
      '      <div class="bw-adm-field">',
      '        <label for="bw-cfg-rel-sub">Button Top Label</label>',
      '        <input id="bw-cfg-rel-sub" class="bw-adm-input" type="text" placeholder="Download on">',
      '      </div>',
      '      <div class="bw-adm-field">',
      '        <label for="bw-cfg-rel-text">Release Button Text</label>',
      '        <input id="bw-cfg-rel-text" class="bw-adm-input" type="text" placeholder="GitHub Releases">',
      '      </div>',
      '    </div>',
      '    <div class="bw-adm-field">',
      '      <label for="bw-cfg-rel-url">GitHub Releases URL</label>',
      '      <input id="bw-cfg-rel-url" class="bw-adm-input" type="url" placeholder="https://github.com/vortexapps67/BeatWave/releases">',
      '    </div>',
      '    <div class="bw-adm-row">',
      '      <div class="bw-adm-field">',
      '        <label for="bw-cfg-repo-url">GitHub Repo URL</label>',
      '        <input id="bw-cfg-repo-url" class="bw-adm-input" type="url" placeholder="https://github.com/vortexapps67/BeatWave/">',
      '      </div>',
      '      <div class="bw-adm-field">',
      '        <label for="bw-cfg-email">Support Email</label>',
      '        <input id="bw-cfg-email" class="bw-adm-input" type="email" placeholder="beatwave@gmail.com">',
      '      </div>',
      '    </div>',
      '    <div class="bw-adm-actions">',
      '      <button type="button" class="bw-adm-btn primary" id="bw-adm-save">Save &amp; Apply</button>',
      '      <button type="button" class="bw-adm-btn" id="bw-adm-copy">Copy JSON</button>',
      '      <button type="button" class="bw-adm-btn" id="bw-adm-reset">Reset</button>',
      '    </div>',
      '    <div class="bw-adm-status ok" id="bw-adm-status"></div>',
      '  </div>',
      '</div>'
    ].join('\n');
    document.body.appendChild(overlay);

    var loginView = document.getElementById('bw-adm-login');
    var editorView = document.getElementById('bw-adm-editor');
    var loginErr = document.getElementById('bw-adm-login-err');
    var statusEl = document.getElementById('bw-adm-status');
    var unlocked = false;

    function fillFields() {
      document.getElementById('bw-cfg-ticker-on').checked = !!state.tickerEnabled;
      document.getElementById('bw-cfg-ticker-text').value = state.tickerText || '';
      document.getElementById('bw-cfg-ticker-link').value = state.tickerLink || '';
      document.getElementById('bw-cfg-rel-sub').value = state.releaseSubtext || '';
      document.getElementById('bw-cfg-rel-text').value = state.releaseText || '';
      document.getElementById('bw-cfg-rel-url').value = state.releaseUrl || '';
      document.getElementById('bw-cfg-repo-url').value = state.repoUrl || '';
      document.getElementById('bw-cfg-email').value = state.supportEmail || '';
    }

    function openModal() {
      overlay.classList.add('open');
      if (unlocked) fillFields();
      else setTimeout(function () { document.getElementById('bw-adm-pass').focus(); }, 60);
    }
    function closeModal() {
      overlay.classList.remove('open');
      statusEl.textContent = '';
      loginErr.textContent = '';
    }

    function unlock() {
      var val = (document.getElementById('bw-adm-pass').value || '').trim();
      if (val === PASSCODE) {
        unlocked = true;
        loginView.style.display = 'none';
        editorView.style.display = 'flex';
        fillFields();
      } else {
        loginErr.textContent = 'Incorrect passcode.';
      }
    }

    injectDevelopersSection();
    injectFooterAdminLink(openModal);
    injectCookieBanner();
    syncGitHubDownloads();
    syncGitHubLatestRelease();
    initUniversalLenis();
    setTimeout(initUniversalLenis, 500);
    setTimeout(function () { injectDevelopersSection(); injectFooterAdminLink(openModal); }, 800);
    setTimeout(function () { injectDevelopersSection(); injectFooterAdminLink(openModal); }, 2000);
    document.getElementById('bw-adm-close').addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
    document.getElementById('bw-adm-unlock').addEventListener('click', unlock);
    document.getElementById('bw-adm-pass').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') unlock();
    });

    document.getElementById('bw-adm-save').addEventListener('click', function () {
      state = {
        tickerEnabled: document.getElementById('bw-cfg-ticker-on').checked,
        tickerText: document.getElementById('bw-cfg-ticker-text').value.trim(),
        tickerLink: document.getElementById('bw-cfg-ticker-link').value.trim(),
        releaseSubtext: document.getElementById('bw-cfg-rel-sub').value.trim() || DEFAULT_CONFIG.releaseSubtext,
        releaseText: document.getElementById('bw-cfg-rel-text').value.trim() || DEFAULT_CONFIG.releaseText,
        releaseUrl: document.getElementById('bw-cfg-rel-url').value.trim() || DEFAULT_CONFIG.releaseUrl,
        repoUrl: document.getElementById('bw-cfg-repo-url').value.trim() || DEFAULT_CONFIG.repoUrl,
        supportEmail: document.getElementById('bw-cfg-email').value.trim() || DEFAULT_CONFIG.supportEmail,
      };
      saveConfig(state);
      applyConfigToDom();
      statusEl.className = 'bw-adm-status ok';
      statusEl.textContent = adminDb ? 'Saving to Firebase...' : 'Saved locally (Firebase not configured).';
      pushConfigToFirebase(state).then(function (synced) {
        if (synced) {
          statusEl.className = 'bw-adm-status ok';
          statusEl.textContent = 'Synced live to Firebase for all users!';
        }
      }).catch(function () {
        statusEl.className = 'bw-adm-status err';
        statusEl.textContent = 'Saved locally, but Firebase write failed (check DB rules).';
      });
    });

    document.getElementById('bw-adm-copy').addEventListener('click', function () {
      var json = JSON.stringify(state, null, 2);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(json).then(function () {
          statusEl.className = 'bw-adm-status ok';
          statusEl.textContent = 'Config JSON copied to clipboard.';
        });
      }
    });

    document.getElementById('bw-adm-reset').addEventListener('click', function () {
      state = Object.assign({}, DEFAULT_CONFIG);
      saveConfig(state);
      fillFields();
      applyConfigToDom();
      pushConfigToFirebase(state).catch(function () {});
      statusEl.className = 'bw-adm-status ok';
      statusEl.textContent = adminDb ? 'Reset & synced to Firebase.' : 'Reset to defaults.';
    });

    document.addEventListener('keydown', function (e) {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        if (overlay.classList.contains('open')) closeModal();
        else openModal();
      } else if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeModal();
      }
    });
  }

  function formatCompact(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace(/\.0$/, '') + 'M+';
    if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K+';
    return String(n);
  }

  function applyDownloadCount(total) {
    if (!total || total <= 0) return;
    var formatted = total.toLocaleString('en-US');
    var compact = formatCompact(total);

    // Update homepage stat counter matching "235+" / "Android APK downloads" / "GitHub downloads"
    var nodes = document.querySelectorAll('p, span, div');
    nodes.forEach(function (el) {
      if (el.children.length !== 0) return;
      var txt = (el.textContent || '').trim();
      if (el.dataset.bwDl === 'num' || txt === '235+' || txt === '235' || txt === '44.4K+' || txt === '44,398') {
        el.textContent = formatted;
        el.dataset.bwDl = 'num';
        el.title = formatted + ' total GitHub release downloads (Android + PC)';
      }
      if (txt === 'Android APK downloads') {
        el.textContent = 'GitHub downloads (Android + PC)';
      }
    });

    // Also update developers.html stat if present
    var vxDl = document.getElementById('vx-downloads-count');
    if (vxDl) {
      vxDl.textContent = compact;
      vxDl.title = formatted + ' total GitHub release downloads (Android + PC)';
    }
  }

  function syncGitHubDownloads() {
    var CACHE_KEY = 'beatwave-gh-downloads-v1';
    var TTL = 10 * 60 * 1000; // 10 minutes
    try {
      var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached && cached.total > 0) {
        applyDownloadCount(cached.total);
        if (Date.now() - (cached.ts || 0) < TTL) return;
      }
    } catch (_) {}

    var repos = ['vortexapps67/BeatWave', 'vortexapps67/beatwavepc'];
    Promise.all(repos.map(function (repo) {
      return fetch('https://api.github.com/repos/' + repo + '/releases?per_page=100')
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
        .then(function (releases) {
          var sum = 0;
          if (Array.isArray(releases)) {
            releases.forEach(function (rel) {
              (rel.assets || []).forEach(function (a) {
                sum += Number(a.download_count || 0);
              });
            });
          }
          return sum;
        });
    })).then(function (counts) {
      var total = counts.reduce(function (a, b) { return a + b; }, 0);
      if (total > 0) {
        try { localStorage.setItem(CACHE_KEY, JSON.stringify({ total: total, ts: Date.now() })); } catch (_) {}
        applyDownloadCount(total);
        // Re-apply after Framer animations/hydration ticks
        setTimeout(function () { applyDownloadCount(total); }, 1000);
        setTimeout(function () { applyDownloadCount(total); }, 2500);
      }
    }).catch(function () {});
  }

  function applyLatestRelease(info) {
    if (!info || !info.androidTag) return;
    var tag = info.androidTag;
    var pcTag = info.pcTag || '';
    var titleText = 'Android ' + tag + (pcTag ? ' · PC ' + pcTag : '');

    var nodes = document.querySelectorAll('p, span, div');
    nodes.forEach(function (el) {
      if (el.children.length !== 0) return;
      var txt = (el.textContent || '').trim();
      if (el.dataset.bwVer === 'num' || txt === '5.0' || txt === 'v6.1.1') {
        el.textContent = tag;
        el.dataset.bwVer = 'num';
        el.title = titleText;
      }
      if (txt === 'Latest release v5.0' || txt === 'Latest release') {
        el.textContent = 'Latest release (Android)';
        el.title = titleText;
      }
    });
  }

  function syncGitHubLatestRelease() {
    var CACHE_KEY = 'beatwave-gh-latest-v1';
    var TTL = 10 * 60 * 1000;
    try {
      var cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
      if (cached && cached.androidTag) {
        applyLatestRelease(cached);
        if (Date.now() - (cached.ts || 0) < TTL) return;
      }
    } catch (_) {}

    Promise.all([
      fetch('https://api.github.com/repos/vortexapps67/BeatWave/releases/latest').then(function (r) { return r.ok ? r.json() : null; }),
      fetch('https://api.github.com/repos/vortexapps67/beatwavepc/releases/latest').then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
    ]).then(function (res) {
      var android = res[0];
      var pc = res[1];
      if (!android || !android.tag_name) return;
      var info = {
        androidTag: String(android.tag_name).trim(),
        androidUrl: android.html_url || 'https://github.com/vortexapps67/BeatWave/releases/latest',
        pcTag: pc && pc.tag_name ? String(pc.tag_name).trim() : '',
        ts: Date.now()
      };
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(info)); } catch (_) {}
      applyLatestRelease(info);
      setTimeout(function () { applyLatestRelease(info); }, 1000);
      setTimeout(function () { applyLatestRelease(info); }, 2500);
    }).catch(function () {});
  }

  function initUniversalLenis() {
    if (window.__lenis) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof window.Lenis !== 'function') return;
    try {
      var lenis = new window.Lenis({
        duration: 1.15,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.6,
        infinite: false
      });
      window.__lenis = lenis;
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    } catch (_) {}
  }

  function boot() {
    // Redirect Framer client-side /pricing route to Developers page
    if (/^\/(?:subpages\/)?pricing(?:\.html)?\/?$/i.test(window.location.pathname)) {
      window.location.replace('/developers.html');
      return;
    }
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a) return;
      var href = a.getAttribute('href') || '';
      if (/^(?:\.\/|\.\.\/|\/)?(?:subpages\/)?pricing(?:\.html)?\/?$/i.test(href) || /^developers\.html$/i.test(href)) {
        e.preventDefault();
        e.stopPropagation();
        window.location.href = '/developers.html';
      }
    }, true);
    injectStyles();
    buildAdminUI();
    applyConfigToDom();

    initFirebaseSync(function () {
      var hint = document.getElementById('bw-adm-conn-hint');
      if (hint) hint.textContent = firebaseStatus;
    });
    var hint = document.getElementById('bw-adm-conn-hint');
    if (hint) hint.textContent = firebaseStatus;

    // Re-apply after Framer React hydration completes so live links & ticker always stay synced
    setTimeout(applyConfigToDom, 600);
    setTimeout(applyConfigToDom, 1800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

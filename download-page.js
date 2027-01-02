(function () {
  'use strict';

  var DEFAULT_PC_REPO = 'vortexapps67/beatwavepc';
  var CONFIG_KEY = 'beatwave-site-config-v1';
  var activePcRepo = '';

  function extractRepoSlug(value) {
    var raw = String(value || '').trim().replace(/\/+$/, '');
    if (!raw) return DEFAULT_PC_REPO;
    var match = /github\.com\/([^/\s]+\/[^/\s]+)/i.exec(raw);
    if (match && match[1]) return match[1].replace(/\.git$/i, '');
    if (/^[^/\s]+\/[^/\s]+$/.test(raw)) return raw.replace(/\.git$/i, '');
    return DEFAULT_PC_REPO;
  }

  function formatDate(value) {
    if (!value) return '';
    var raw = String(value).trim();
    if (!raw) return '';
    var iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw);
    var d = iso
      ? new Date(Date.UTC(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3])))
      : new Date(raw);
    if (isNaN(d.getTime())) return raw;
    return d.toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC'
    });
  }

  function readLocalConfig() {
    try {
      var live = window.__bwLiveConfig && typeof window.__bwLiveConfig === 'object' ? window.__bwLiveConfig : null;
      var saved = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}') || {};
      return Object.assign({}, saved, live || {});
    } catch (e) {
      return {};
    }
  }

  function renderNextUpdates(cfg) {
    var config = cfg && typeof cfg === 'object' ? cfg : readLocalConfig();
    var fields = {
      app: config.nextUpdateApp,
      web: config.nextUpdateWeb,
      pc: config.nextUpdatePc
    };
    Object.keys(fields).forEach(function (platform) {
      var raw = fields[platform] ? String(fields[platform]).trim() : '';
      var label = raw ? formatDate(raw) : '???';
      document.querySelectorAll('[data-next-update="' + platform + '"]').forEach(function (el) {
        el.textContent = label;
      });
    });
  }

  function setText(selector, text) {
    if (!text) return;
    document.querySelectorAll(selector).forEach(function (el) {
      el.textContent = text;
    });
  }

  function formatSize(bytes) {
    var n = Number(bytes);
    if (!isFinite(n) || n <= 0) return '';
    return (n / 1048576).toFixed(2) + ' MB';
  }

  function applyPcRepoLinks(repoSlug) {
    var repoUrl = 'https://github.com/' + repoSlug;
    var releasesLink = repoUrl + '/releases/latest';
    document.querySelectorAll('[data-pc-releases]').forEach(function (a) {
      a.href = releasesLink;
    });
    document.querySelectorAll('[data-pc-repo]').forEach(function (a) {
      a.href = repoUrl;
      a.textContent = 'github.com/' + repoSlug;
    });
  }

  function loadPcRelease(cfg) {
    var config = cfg && typeof cfg === 'object' ? cfg : readLocalConfig();
    var repoSlug = extractRepoSlug(config.pcRepoUrl);
    applyPcRepoLinks(repoSlug);
    if (repoSlug === activePcRepo) return;
    activePcRepo = repoSlug;

    var api = 'https://api.github.com/repos/' + repoSlug + '/releases/latest';
    fetch(api, {
      headers: { Accept: 'application/vnd.github+json' },
      cache: 'no-store'
    })
      .then(function (res) {
        if (!res.ok) throw new Error('GitHub API ' + res.status);
        return res.json();
      })
      .then(function (release) {
        if (repoSlug !== activePcRepo) return;
        if (!release || typeof release !== 'object') return;
        var tag = release.tag_name ? String(release.tag_name).trim() : '';
        if (tag) setText('[data-pc-version]', tag);

        var assets = Array.isArray(release.assets) ? release.assets : [];
        var asset =
          assets.filter(function (a) { return /setup[^/]*\.exe$/i.test(a.name || ''); })[0] ||
          assets.filter(function (a) { return /\.exe$/i.test(a.name || ''); })[0] ||
          assets[0];

        applyPcRepoLinks(repoSlug);

        if (!asset) return;
        var name = asset.name || 'beatwave-setup.exe';
        var size = formatSize(asset.size);
        var published = formatDate(release.published_at || release.created_at);
        var sha = String(asset.digest || '').replace(/^sha256:/i, '').trim();

        setText('[data-pc-file]', name);
        if (size) setText('[data-pc-size]', size);
        if (published) setText('[data-pc-published]', published);
        if (sha) setText('[data-pc-sha]', sha);

        document.querySelectorAll('[data-pc-download]').forEach(function (a) {
          if (asset.browser_download_url) a.href = asset.browser_download_url;
          a.textContent = 'Download ' + name + (size ? ' (' + size + ')' : '');
        });
      })
      .catch(function () {});
  }

  function boot() {
    var cfg = readLocalConfig();
    renderNextUpdates(cfg);
    loadPcRelease(cfg);

    window.addEventListener('bw:config-updated', function (event) {
      var nextCfg = event && event.detail ? event.detail : readLocalConfig();
      renderNextUpdates(nextCfg);
      loadPcRelease(nextCfg);
    });
    window.addEventListener('storage', function (event) {
      if (!event || event.key === CONFIG_KEY) {
        var nextCfg = readLocalConfig();
        renderNextUpdates(nextCfg);
        loadPcRelease(nextCfg);
      }
    });
    setTimeout(function () {
      var nextCfg = readLocalConfig();
      renderNextUpdates(nextCfg);
      loadPcRelease(nextCfg);
    }, 800);
    setTimeout(function () {
      var nextCfg = readLocalConfig();
      renderNextUpdates(nextCfg);
      loadPcRelease(nextCfg);
    }, 2200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

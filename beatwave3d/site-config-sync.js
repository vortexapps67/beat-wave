(function () {
  if (window.__bwSiteConfigSync) return;
  window.__bwSiteConfigSync = true;

  var CONFIG_KEY = 'beatwave-site-config-v1';
  var DEFAULT_PC_REPO = 'https://github.com/vortexapps67/beatwavepc';

  function normalizeRepoUrl(url) {
    var raw = String(url || '').trim().replace(/\/+$/, '');
    if (!raw) return '';
    if (/^https?:\/\/github\.com\/[^/]+\/[^/]+/i.test(raw)) return raw;
    if (/^[^/\s]+\/[^/\s]+$/.test(raw)) return 'https://github.com/' + raw;
    return raw;
  }

  function applyConfig(e) {
    if (!e || typeof e !== 'object') return;
    var resolvedPcRepo = normalizeRepoUrl(e.pcRepoUrl || DEFAULT_PC_REPO);
    e.pcRepoUrl = resolvedPcRepo;
    window.__bwLiveConfig = e;
    try {
      var saved = JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}');
      var merged = Object.assign({}, saved, {
        supportEmail: e.supportEmail || saved.supportEmail,
        studioUrl: e.studioUrl || saved.studioUrl,
        discordUrl: e.discordUrl || saved.discordUrl,
        supportUrl: e.supportUrl || saved.supportUrl,
        tickerEnabled: typeof e.announcementActive === 'boolean' ? e.announcementActive : saved.tickerEnabled,
        tickerText: e.announcement || saved.tickerText,
        tickerLink: e.tickerLink || saved.tickerLink,
        repoUrl: e.repoUrl || saved.repoUrl,
        releaseUrl: e.downloadLink || saved.releaseUrl,
        releaseText: e.downloadText || saved.releaseText,
        releaseSubtext: e.releaseSubtext || saved.releaseSubtext,
        pcUrl: e.pcUrl || saved.pcUrl,
        pcRepoUrl: resolvedPcRepo || normalizeRepoUrl(saved.pcRepoUrl) || DEFAULT_PC_REPO,
        nextUpdateWeb: e.nextUpdateWeb !== undefined ? e.nextUpdateWeb : saved.nextUpdateWeb,
        nextUpdateApp: e.nextUpdateApp !== undefined ? e.nextUpdateApp : saved.nextUpdateApp,
        nextUpdatePc: e.nextUpdatePc !== undefined ? e.nextUpdatePc : saved.nextUpdatePc,
        team: Array.isArray(e.team) && e.team.length ? e.team : saved.team
      });
      localStorage.setItem(CONFIG_KEY, JSON.stringify(merged));
    } catch (err) {}

    if (e.supportEmail) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
        link.setAttribute('href', 'mailto:' + e.supportEmail);
        if (/@/.test((link.textContent || '').trim())) link.textContent = e.supportEmail;
      });
    }
    if (e.studioUrl) {
      document.querySelectorAll('a[href*="vortexapps.vercel.app"]').forEach(function (link) {
        link.setAttribute('href', e.studioUrl);
      });
    }
    if (e.discordUrl) {
      document.querySelectorAll('a[href*="discord.gg/"]').forEach(function (link) {
        link.setAttribute('href', e.discordUrl);
      });
    }
    if (e.supportUrl) {
      document.querySelectorAll('a[href*="support-akshansh.vercel.app"]').forEach(function (link) {
        link.setAttribute('href', e.supportUrl);
      });
    }
    if (e.repoUrl) {
      document.querySelectorAll('a[href*="github.com/vortexapps67/BeatWave"]:not([href*="/releases"])').forEach(function (link) {
        link.setAttribute('href', e.repoUrl);
      });
    }
    if (e.downloadLink) {
      document.querySelectorAll('a[href*="github.com/vortexapps67/BeatWave/releases"]').forEach(function (link) {
        link.setAttribute('href', e.downloadLink);
      });
    }
    if (resolvedPcRepo) {
      var pcSlug = resolvedPcRepo.replace(/^https?:\/\/github\.com\//i, '').replace(/\/+$/, '');
      document.querySelectorAll('a[href*="github.com/arshhpersonal18/beatwave-pc"],a[href*="github.com/vortexapps67/beatwavepc"],a[data-pc-repo]').forEach(function (link) {
        var href = link.getAttribute('href') || '';
        var nextHref = /\/releases\/latest/i.test(href)
          ? resolvedPcRepo + '/releases/latest'
          : /\/releases/i.test(href)
            ? resolvedPcRepo + '/releases'
            : resolvedPcRepo;
        link.setAttribute('href', nextHref);
        if (/github\.com\/(?:arshhpersonal18\/beatwave-pc|vortexapps67\/beatwavepc)/i.test(link.textContent || '')) {
          link.textContent = 'github.com/' + pcSlug;
        }
      });
      document.querySelectorAll('[data-pc-releases]').forEach(function (link) {
        link.setAttribute('href', resolvedPcRepo + '/releases/latest');
      });
    }
    if (e.pcUrl) {
      document.querySelectorAll('a[href*="beatwavepc.vercel.app"]').forEach(function (link) {
        link.setAttribute('href', e.pcUrl);
      });
    }
    window.dispatchEvent(new CustomEvent('bw:config-updated', { detail: e }));
  }

  try {
    var cached = JSON.parse(localStorage.getItem(CONFIG_KEY) || 'null');
    if (cached) applyConfig(cached);
  } catch (err) {}

  function loadSite() {
    fetch('/api/site', { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (payload) {
        if (!payload || !payload.config || typeof payload.config !== 'object') return;
        var config = payload.config;
        if (Array.isArray(payload.team) && payload.team.length) {
          config = Object.assign({}, config, { team: payload.team });
        }
        if (Object.keys(config).length) applyConfig(config);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadSite, { once: true });
  } else {
    loadSite();
  }
})();

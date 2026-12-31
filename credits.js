(function () {
  'use strict';

  var CONFIG_KEY = 'beatwave-site-config-v1';
  var container = null;

  function decodeValue(value) {
    if (!value || typeof value !== 'object') return null;
    if ('stringValue' in value) return value.stringValue;
    if ('booleanValue' in value) return value.booleanValue;
    if ('integerValue' in value) return Number(value.integerValue);
    if ('doubleValue' in value) return Number(value.doubleValue);
    if ('nullValue' in value) return null;
    if ('arrayValue' in value) return (value.arrayValue && value.arrayValue.values || []).map(decodeValue);
    if ('mapValue' in value) {
      var out = {};
      var fields = value.mapValue && value.mapValue.fields || {};
      Object.keys(fields).forEach(function (k) { out[k] = decodeValue(fields[k]); });
      return out;
    }
    return null;
  }

  function decodeDoc(doc) {
    var out = {};
    var fields = doc && doc.fields || {};
    Object.keys(fields).forEach(function (k) { out[k] = decodeValue(fields[k]); });
    return out;
  }

  function readLocalConfig() {
    try {
      return JSON.parse(localStorage.getItem(CONFIG_KEY) || '{}') || {};
    } catch (e) {
      return {};
    }
  }

  function normalizeMember(member, index) {
    if (!member || typeof member !== 'object') return null;
    return {
      name: String(member.name || '').trim(),
      role: String(member.role || '').trim(),
      work: String(member.work || member.contribution || member.helpedIn || '').trim(),
      insta: String(member.insta || '').trim().replace(/^@+/, ''),
      portfolio: String(member.portfolio || '').trim(),
      order: Number.isFinite(Number(member.order)) ? Number(member.order) : index
    };
  }

  function renderMessage(text) {
    if (!container) return;
    container.setAttribute('aria-busy', 'false');
    container.textContent = '';
    var p = document.createElement('p');
    p.className = 'bw-credit-loading';
    p.textContent = text;
    container.appendChild(p);
  }

  function renderMembers(rawMembers) {
    if (!container) return;
    var members = (rawMembers || [])
      .map(normalizeMember)
      .filter(function (m) { return m && m.name; })
      .sort(function (a, b) { return a.order - b.order; });

    if (!members.length) {
      renderMessage('No developers are listed in Firebase yet.');
      return;
    }

    container.setAttribute('aria-busy', 'false');
    container.textContent = '';

    members.forEach(function (member) {
      var card = document.createElement('article');
      card.className = 'bw-card bw-credit-dev';

      var name = document.createElement('h3');
      name.textContent = member.name;
      card.appendChild(name);

      if (member.role) {
        var role = document.createElement('p');
        role.className = 'bw-credit-role';
        role.textContent = member.role;
        card.appendChild(role);
      }

      var work = document.createElement('p');
      work.className = 'bw-credit-work';
      var workLabel = document.createElement('strong');
      workLabel.textContent = 'Helped in BeatWave: ';
      work.appendChild(workLabel);
      work.appendChild(document.createTextNode(member.work || '—'));
      card.appendChild(work);

      if (member.insta || member.portfolio) {
        var links = document.createElement('div');
        links.className = 'bw-credit-links';
        if (member.insta) {
          var ig = document.createElement('a');
          ig.href = 'https://instagram.com/' + encodeURIComponent(member.insta);
          ig.target = '_blank';
          ig.rel = 'noopener';
          ig.textContent = '@' + member.insta;
          links.appendChild(ig);
        }
        if (member.portfolio) {
          var site = document.createElement('a');
          site.href = /^https?:\/\//i.test(member.portfolio) ? member.portfolio : 'https://' + member.portfolio;
          site.target = '_blank';
          site.rel = 'noopener';
          site.textContent = member.portfolio.replace(/^https?:\/\//i, '');
          links.appendChild(site);
        }
        card.appendChild(links);
      }

      container.appendChild(card);
    });
  }

  function renderCachedFallback() {
    var cached = readLocalConfig();
    if (Array.isArray(cached.team) && cached.team.length) {
      renderMembers(cached.team);
      return true;
    }
    if (window.__bwLiveConfig && Array.isArray(window.__bwLiveConfig.team) && window.__bwLiveConfig.team.length) {
      renderMembers(window.__bwLiveConfig.team);
      return true;
    }
    return false;
  }

  function loadDevelopers() {
    if (!container) return;
    renderMessage('Loading developers from Firebase…');
    container.setAttribute('aria-busy', 'true');

    fetch('./config.json', { cache: 'no-store' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .catch(function () { return null; })
      .then(function (cfg) {
        if (!cfg && window.firebaseConfigs) cfg = window.firebaseConfigs;
        var fb = cfg && cfg.firebaseConfig;
        var projectId = fb && fb.projectId ? String(fb.projectId).trim() : '';
        if (!projectId || projectId.indexOf('YOUR_') === 0 || projectId.indexOf('your-project') === 0) {
          throw new Error('Firebase project is not configured.');
        }
        var base = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(projectId) + '/databases/(default)/documents';
        return fetch(base + '/team?pageSize=100', { cache: 'no-store' }).then(function (res) {
          if (!res.ok) throw new Error('Firestore request failed (' + res.status + ').');
          return res.json();
        }).then(function (data) {
          var docs = data && Array.isArray(data.documents) ? data.documents : [];
          renderMembers(docs.map(decodeDoc));
        });
      })
      .catch(function (err) {
        if (!renderCachedFallback()) {
          renderMessage('Could not load developers from Firebase' + (err && err.message ? ': ' + err.message : '.'));
        }
      });
  }

  function boot() {
    container = document.getElementById('credits-devs');
    if (!container) return;
    loadDevelopers();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

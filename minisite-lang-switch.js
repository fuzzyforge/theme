/*
 * Copyright 2026 FuzzyForge
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
(function () {
  // Default to dark theme to match fuzzyforge.org unless the user explicitly chose light mode
  try {
    if (!localStorage.getItem('yupiik-theme')) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  function initLangSwitch() {
    var actions = document.querySelector('.header-actions');
    if (!actions || document.getElementById('lang-toggle')) {
      return;
    }

    var path = window.location.pathname;
    var hash = window.location.hash || '';
    var isFr = /\/fr(\/|$)/.test(path);
    var targetUrl;

    if (isFr) {
      targetUrl = path.replace(/\/fr(\/|$)/, '$1') + hash;
      if (!targetUrl || targetUrl.charAt(0) !== '/') {
        targetUrl = '/' + targetUrl;
      }
    } else {
      var lastSlash = path.lastIndexOf('/');
      var dir = lastSlash >= 0 ? path.slice(0, lastSlash + 1) : '/';
      var file = lastSlash >= 0 ? path.slice(lastSlash + 1) : path;
      targetUrl = dir + 'fr/' + (file || 'index.html') + hash;
    }

    var link = document.createElement('a');
    link.id = 'lang-toggle';
    link.className = 'icon-btn';
    link.href = targetUrl;
    link.title = isFr ? 'Switch to English' : 'Passer en français';
    link.setAttribute('aria-label', link.title);
    link.style.cssText = 'font-size:0.75rem;font-weight:700;text-decoration:none;letter-spacing:0.04em;width:auto;padding:0 10px;';
    link.textContent = isFr ? 'EN' : 'FR';

    var themeToggle = document.getElementById('theme-toggle');
    if (themeToggle && themeToggle.parentNode === actions) {
      actions.insertBefore(link, themeToggle);
    } else {
      actions.appendChild(link);
    }
  }

  function initReleaseBadge() {
    var badge = document.querySelector('.brand-side');
    if (!badge) return;
    var host = window.location.hostname || '';
    var match = host.match(/^([a-z0-9-]+)\.fuzzyforge\.org$/i);
    if (!match) return;
    var repo = match[1].toLowerCase();
    var isFr = /\/fr(\/|$)/.test(window.location.pathname || '');
    var cacheKey = 'ff_rel_' + repo;

    function applyTag(tag) {
      if (!tag) return;
      badge.textContent = isFr ? 'FR · ' + tag : tag;
      if (/^v?0\./.test(tag) && badge.parentNode && !badge.parentNode.querySelector('.brand-incubating')) {
        var inc = document.createElement('span');
        inc.className = 'brand-incubating';
        inc.textContent = 'Incubating';
        badge.insertAdjacentElement('afterend', inc);
      }
    }

    try {
      var cached = sessionStorage.getItem(cacheKey);
      if (cached) {
        applyTag(cached);
        return;
      }
    } catch (e) {}

    fetch('https://api.github.com/repos/fuzzyforge/' + repo + '/releases/latest')
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (data) {
        if (data && data.tag_name) return data.tag_name;
        return fetch('https://api.github.com/repos/fuzzyforge/' + repo + '/releases?per_page=1')
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (list) {
            if (Array.isArray(list) && list.length > 0 && list[0].tag_name) return list[0].tag_name;
            return fetch('https://api.github.com/repos/fuzzyforge/' + repo + '/tags?per_page=1')
              .then(function (r) { return r.ok ? r.json() : null; })
              .then(function (tags) { return Array.isArray(tags) && tags.length > 0 ? tags[0].name : null; });
          });
      })
      .then(function (tag) {
        if (tag) {
          try { sessionStorage.setItem(cacheKey, tag); } catch (e) {}
          applyTag(tag);
        }
      })
      .catch(function () {});
  }

  function initFavicon() {
    var logo = document.querySelector('.brand-logo');
    var href = logo && logo.getAttribute('src') ? logo.getAttribute('src') : 'https://theme.fuzzyforge.org/logo.png';
    var existing = document.querySelector('link[rel*="icon"]');
    if (existing) {
      existing.setAttribute('href', href);
      if (href.endsWith('.svg')) existing.setAttribute('type', 'image/svg+xml');
    } else {
      var link = document.createElement('link');
      link.rel = 'icon';
      link.href = href;
      if (href.endsWith('.svg')) link.type = 'image/svg+xml';
      document.head.appendChild(link);
    }
  }

  function init() {
    initFavicon();
    initLangSwitch();
    initReleaseBadge();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* ChoiBrad Apps — language toggle for static pages (privacy / support) */
(function () {
  'use strict';

  var root = document.documentElement;
  var lang = 'ko';
  try {
    var saved = localStorage.getItem('cb_lang');
    if (saved === 'ko' || saved === 'en') lang = saved;
  } catch (e) { /* storage unavailable */ }

  function apply(next) {
    lang = next;
    root.lang = lang;
    try { localStorage.setItem('cb_lang', lang); } catch (e) { /* ignore */ }

    var title = root.getAttribute('data-title-' + lang);
    if (title) document.title = title;
    var desc = root.getAttribute('data-desc-' + lang);
    var md = document.querySelector('meta[name="description"]');
    if (desc && md) md.setAttribute('content', desc);

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });
    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      var key = node.getAttribute('data-i18n');
      var v = node.getAttribute('data-' + lang);
      if (v != null) node.textContent = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      var v = node.getAttribute('data-' + lang);
      if (v != null) node.setAttribute('aria-label', v);
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-set-lang]');
    if (btn) apply(btn.getAttribute('data-set-lang'));
  });

  apply(lang);
})();

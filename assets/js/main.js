/* ChoiBrad Apps — index page logic (i18n, catalogue, filters, modal) */
(function () {
  'use strict';

  var APPS = window.CB_APPS || [];
  var CATS = ['all', 'game', 'arcade', 'util'];
  var FEATURED_ORDER = ['clearsector', 'duowarden', 'snowbastion', 'mythrilsword', 'vocachime'];
  var SUPPORT_MAIL = 'cswpd80@gmail.com';

  /* ── Translations ─────────────────────────────────────────────── */
  var I18N = {
    ko: {
      'skip': '본문으로 바로가기',
      'nav.soon': '출시 예정', 'nav.apps': '모든 앱', 'nav.about': '만든 사람', 'nav.support': '지원',
      'hero.eyebrow': 'INDEPENDENT APP STUDIO',
      'hero.h1a': '손안의 작은 즐거움을,', 'hero.h1b': '직접 만듭니다.',
      'hero.lead': '게임부터 가계부·메모·사진 정리까지. 기획·디자인·개발·출시까지 한 사람이 끝까지 만든 앱 컬렉션입니다.',
      'hero.cta1': '앱 둘러보기', 'hero.cta2': '출시 예정 신작 보기',
      'stat.apps': '개의 앱', 'stat.live': 'App Store 출시', 'stat.soon': '출시 예정', 'stat.own': '자체 제작',
      'shelf.foot': 'App Store 출시 7종 + 출시 예정 5종',
      'featured.eyebrow': 'COMING SOON', 'featured.h2': '곧 만나요, 다섯 개의 신작',
      'featured.p': '가장 최근에 완성한 고완성도 상용화 앱입니다. 출시 준비가 끝나는 대로 App Store에서 만나보실 수 있어요.',
      'featured.link': '게임 카테고리 보기',
      'featured.badge': '출시 예정', 'featured.preview': '미리보기',
      'catalogue.eyebrow': 'ALL APPS', 'catalogue.h2': '모든 앱',
      'catalogue.p': '게임부터 생활 도구까지 — 카테고리를 골라 둘러보고, 카드를 누르면 스크린샷과 자세한 기능을 볼 수 있습니다.',
      'filter.all': '전체', 'filter.game': '게임·전략', 'filter.arcade': '퍼즐·아케이드', 'filter.util': '유틸리티·생산성',
      'count': '{n}개 앱 표시 중', 'empty': '해당 카테고리의 앱이 아직 없습니다.',
      'card.store': 'App Store', 'card.detail': '자세히', 'card.live': 'App Store', 'card.soon': '출시 예정',
      'about.eyebrow': 'ABOUT', 'about.h2': '만드는 사람',
      'about.p1': '<b>ChoiBrad Apps</b>는 한 사람이 기획부터 디자인, 개발, 출시까지 끝까지 만드는 1인 앱 스튜디오입니다. 손에 들고 노는 짧은 순간이 조금 더 즐거워지도록, 작아도 완성도 있는 앱을 만듭니다.',
      'about.p2': '수백 개의 프로토타입과 50여 종의 상용화 앱을 거쳐, 지금은 가장 완성도 높은 12종을 이곳에 모았습니다. App Store에는 7종이 올라가 있고, 다섯 개의 신작이 출시를 기다리고 있습니다.',
      'about.p3': '광고는 최소한으로, 오프라인에서도 끊기지 않게, 한국어와 영어를 처음부터 함께. 출시는 끝이 아니라 시작이라고 생각하며 꾸준히 다듬습니다.',
      'about.role': '개발자 · App Store 개발자명 SuWon Choi',
      'pr1.t': '한 손에 들어오는 완성도', 'pr1.d': '작은 화면에서도 넘침 없이, 처음 열어도 바로 이해되는 흐름을 먼저 다듬습니다.',
      'pr2.t': '오프라인에서도 끊김 없이', 'pr2.d': '게임과 도구 모두 네트워크가 없어도 핵심 기능이 온전히 돌아가도록 만듭니다.',
      'pr3.t': '개인정보는 가까이, 전송은 최소로', 'pr3.d': '기록은 기기에 저장하고, 동기화가 필요한 경우에도 암호문만 다룹니다.',
      'pr4.t': '출시 후에도 계속 다듬습니다', 'pr4.d': '리뷰와 버그 제보를 다음 버전에 반영하며 꾸준히 업데이트합니다.',
      'band.eyebrow': 'SUPPORT', 'band.h2': '궁금한 점이 있거나 버그를 발견하셨나요?',
      'band.p': '자주 묻는 질문과 답변을 확인하시거나, 이메일로 알려주세요. 보통 1~2 영업일 안에 답장드립니다.',
      'band.b1': '지원 센터', 'band.b2': '개인정보처리방침', 'band.b3': '이메일 문의',
      'footer.tag': '게임부터 생활 도구까지 — 한 사람이 기획·디자인·개발·출시까지 만든 앱 컬렉션.',
      'footer.c1': '둘러보기', 'footer.c2': '리소스', 'footer.c3': '연락',
      'footer.l.soon': '출시 예정 신작', 'footer.l.privacy': '개인정보처리방침',
      'footer.legal': 'App Store는 Apple Inc.의 서비스 상표이며, 그 밖의 상표는 각 소유자의 자산입니다.',
      'modal.shots': '스크린샷', 'modal.highlights': '주요 기능', 'modal.viewStore': 'App Store에서 보기',
      'modal.soonBtn': '출시 준비 중', 'modal.soonNote': '지금 막바지 다듬기를 하고 있습니다. App Store에 올라오면 이 페이지에서 가장 먼저 소개할게요. 출시 소식을 먼저 받고 싶다면 이메일로 알려주세요.',
      'modal.soonMail': '출시 소식 문의하기', 'modal.close': '닫기', 'modal.hint': '스크린샷을 누르면 원본 크기로 열립니다.',
      'modal.aboutApp': '이 앱은 App Store에서 만나보실 수 있습니다.',
      'mail.subject': '[ChoiBrad Apps] 출시 소식 문의: ',
      'title': 'ChoiBrad Apps — 게임부터 생활 도구까지, 직접 만든 앱 포트폴리오',
      'desc': '게임부터 가계부·메모·사진 정리까지. 한 사람이 기획부터 출시까지 만든 앱 컬렉션 ChoiBrad Apps. App Store 출시 7종과 출시 예정 신작 5종을 만나보세요.'
    },
    en: {
      'skip': 'Skip to content',
      'nav.soon': 'Coming soon', 'nav.apps': 'All apps', 'nav.about': 'About', 'nav.support': 'Support',
      'hero.eyebrow': 'INDEPENDENT APP STUDIO',
      'hero.h1a': 'Small joys for your phone,', 'hero.h1b': 'crafted end to end.',
      'hero.lead': 'From games to budgeting, notes and photo cleanup — a collection of apps conceived, designed, built and shipped by one developer.',
      'hero.cta1': 'Browse all apps', 'hero.cta2': 'See what’s coming',
      'stat.apps': 'apps in total', 'stat.live': 'live on the App Store', 'stat.soon': 'coming soon', 'stat.own': 'self-made',
      'shelf.foot': '7 live on the App Store + 5 coming soon',
      'featured.eyebrow': 'COMING SOON', 'featured.h2': 'Five new titles on the way',
      'featured.p': 'Our newest high-craft releases, in final preparation. They will appear on the App Store as soon as they are ready.',
      'featured.link': 'Browse the games',
      'featured.badge': 'Coming soon', 'featured.preview': 'Preview',
      'catalogue.eyebrow': 'ALL APPS', 'catalogue.h2': 'All apps',
      'catalogue.p': 'From games to everyday tools — pick a category, and tap any card to see screenshots and full highlights.',
      'filter.all': 'All', 'filter.game': 'Games & Strategy', 'filter.arcade': 'Puzzle & Arcade', 'filter.util': 'Utilities & Productivity',
      'count': 'Showing {n} apps', 'empty': 'No apps in this category yet.',
      'card.store': 'App Store', 'card.detail': 'Details', 'card.live': 'App Store', 'card.soon': 'Coming soon',
      'about.eyebrow': 'ABOUT', 'about.h2': 'The maker',
      'about.p1': '<b>ChoiBrad Apps</b> is a one-person studio where a single developer conceives, designs, builds and ships every app from start to finish. The goal is simple: make the small moments on your phone a little more enjoyable, with apps that are compact but carefully finished.',
      'about.p2': 'After hundreds of prototypes and more than fifty polished releases, the twelve most complete apps are gathered here — seven live on the App Store today, with five new titles on the way.',
      'about.p3': 'Ads kept to a minimum, apps that work offline, and Korean and English built in from day one. Launch is the start, not the end — updates keep coming.',
      'about.role': 'Developer · App Store seller name SuWon Choi',
      'pr1.t': 'Crafted for one hand', 'pr1.d': 'Small screens first: no clutter, no overflow, and a flow you understand on first launch.',
      'pr2.t': 'Works offline', 'pr2.d': 'Core features run fully without a connection — on the ground, on a plane, anywhere.',
      'pr3.t': 'Private by default', 'pr3.d': 'Your data stays on your device; when sync is needed, only ciphertext leaves it.',
      'pr4.t': 'Updated after launch', 'pr4.d': 'Store reviews and bug reports go straight into the next version.',
      'band.eyebrow': 'SUPPORT', 'band.h2': 'Questions, or a bug to report?',
      'band.p': 'Check the answers to common questions, or send an email. We usually reply within 1–2 business days.',
      'band.b1': 'Support center', 'band.b2': 'Privacy policy', 'band.b3': 'Email us',
      'footer.tag': 'From games to everyday tools — a collection of apps conceived, designed, built and shipped by one developer.',
      'footer.c1': 'Explore', 'footer.c2': 'Resources', 'footer.c3': 'Contact',
      'footer.l.soon': 'Coming soon', 'footer.l.privacy': 'Privacy policy',
      'footer.legal': 'App Store is a service mark of Apple Inc. All other trademarks are the property of their respective owners.',
      'modal.shots': 'Screenshots', 'modal.highlights': 'Highlights', 'modal.viewStore': 'View on the App Store',
      'modal.soonBtn': 'Coming soon', 'modal.soonNote': 'This app is in final polish. It will be introduced here as soon as it goes live on the App Store. Want a heads-up when it launches? Send us an email.',
      'modal.soonMail': 'Ask about release news', 'modal.close': 'Close', 'modal.hint': 'Tap a screenshot to open it full size.',
      'modal.aboutApp': 'This app is available on the App Store.',
      'mail.subject': '[ChoiBrad Apps] Release news request: ',
      'title': 'ChoiBrad Apps — Games, utilities and everyday tools by one developer',
      'desc': 'From games to budgeting, notes and photo cleanup — apps conceived, designed, built and shipped by one developer. 7 live on the App Store, 5 coming soon.'
    }
  };

  /* ── State helpers ────────────────────────────────────────────── */
  var lang = 'ko';
  var filter = 'all';
  var lastFocus = null;
  var openAppId = null;

  try {
    var saved = localStorage.getItem('cb_lang');
    if (saved === 'ko' || saved === 'en') lang = saved;
  } catch (e) { /* storage unavailable */ }

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.ko[key] || key; }
  function pick(obj) { return obj ? (obj[lang] || obj.ko || '') : ''; }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function byId(id) { for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i]; return null; }
  function el(id) { return document.getElementById(id); }

  /* ── Rendering: icon shelf ───────────────────────────────────── */
  function renderShelf() {
    var order = ['zombie', 'roguearcher', 'soullog', 'savingmoney', 'savingmoney_ads', 'locknote', 'mintswipe', 'clearsector', 'duowarden', 'snowbastion', 'mythrilsword', 'vocachime'];
    var html = order.map(function (id) {
      var a = byId(id);
      if (!a) return '';
      return '<a class="shelf-item ' + (a.status === 'soon' ? 'soon' : '') + '" href="#apps" data-open-app="' + a.id + '" ' +
        'style="--glow:' + a.accent + '88" aria-label="' + esc(pick(a.name)) + '" title="' + esc(pick(a.name)) + '">' +
        '<img src="' + a.icon + '" alt="" width="120" height="120" loading="lazy"></a>';
    }).join('');
    el('shelfGrid').innerHTML = html;
  }

  /* ── Rendering: featured (coming soon) ───────────────────────── */
  function renderFeatured() {
    var soon = FEATURED_ORDER.map(byId).filter(function (a) { return a && a.status === 'soon'; });
    if (!soon.length) return;
    var hero = soon[0];
    el('featureHero').innerHTML =
      '<article class="feature-hero" style="--a:' + hero.accent + ';--a2:' + hero.accent2 + '">' +
        '<div class="feature-hero-media"' + (hero.feature ? '' : ' hidden') + '>' +
          (hero.feature ? '<img src="' + hero.feature + '" alt="' + esc(pick(hero.name)) + ' feature graphic" width="1024" height="500">' : '') +
        '</div>' +
        '<div class="feature-hero-body">' +
          '<div class="tag-row" style="margin-top:0"><span class="tag accent">' + esc(t('featured.badge')) + '</span><span class="tag">' + esc(pick(hero.genre)) + '</span></div>' +
          '<h3>' + esc(pick(hero.name)) + '</h3>' +
          '<div class="sub">' + esc(pick(hero.sub)) + '</div>' +
          '<p>' + esc(pick(hero.tagline)) + '</p>' +
          '<div class="feature-actions">' +
            '<button type="button" class="btn btn-primary" data-open-app="' + hero.id + '">' + esc(t('featured.preview')) + ' <span class="arrow" aria-hidden="true">→</span></button>' +
          '</div>' +
        '</div>' +
      '</article>';

    el('featureGrid').innerHTML = soon.slice(1).map(function (a) {
      return '<article class="feature-card" style="--a:' + a.accent + '">' +
        '<button type="button" class="card-hit" data-open-app="' + a.id + '" aria-label="' + esc(pick(a.name)) + ' ' + esc(t('featured.preview')) + '"></button>' +
        '<div class="feature-card-media">' +
          (a.feature ? '<img src="' + a.feature + '" alt="" width="1024" height="500" loading="lazy">' : '') +
          '<span class="pill">' + esc(t('featured.badge')) + '</span>' +
        '</div>' +
        '<div class="feature-card-body">' +
          '<div class="feature-card-title">' +
            '<img src="' + a.icon + '" alt="" width="46" height="46" loading="lazy">' +
            '<div><h3>' + esc(pick(a.name)) + '</h3><small>' + esc(pick(a.sub)) + '</small></div>' +
          '</div>' +
          '<p>' + esc(pick(a.tagline)) + '</p>' +
          '<div class="feature-card-foot">' +
            '<span>' + esc(pick(a.genre)) + '</span>' +
            '<span class="go">' + esc(t('featured.preview')) + ' <span aria-hidden="true">→</span></span>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }

  /* ── Rendering: catalogue ────────────────────────────────────── */
  function renderCatalogue() {
    var list = APPS.filter(function (a) { return filter === 'all' || a.cat === filter; });
    var grid = el('appGrid');

    grid.innerHTML = list.length ? list.map(function (a) {
      var live = a.status === 'live';
      var storeUrl = pick(a.store);
      var storeChip = (live && storeUrl)
        ? '<a class="store-chip" href="' + esc(storeUrl) + '" target="_blank" rel="noopener" aria-label="' + esc(pick(a.name)) + ' ' + esc(t('card.store')) + '">' + esc(t('card.store')) + ' <span aria-hidden="true">↗</span></a>'
        : '';
      return '<article class="app-card" style="--a:' + a.accent + '" data-app-card="' + a.id + '">' +
        '<button type="button" class="card-hit" data-open-app="' + a.id + '" aria-label="' + esc(pick(a.name)) + ' — ' + esc(t('card.detail')) + '"></button>' +
        '<div class="app-card-top">' +
          '<img class="app-icon" src="' + a.icon + '" alt="" width="64" height="64" loading="lazy">' +
          '<span class="status ' + (live ? 'live' : 'soon') + '">' + esc(t(live ? 'card.live' : 'card.soon')) + '</span>' +
        '</div>' +
        '<h3>' + esc(pick(a.name)) + '</h3>' +
        '<div class="sub">' + esc(pick(a.sub)) + ' · ' + esc(pick(a.genre)) + (a.badge ? ' · ' + esc(a.badge) : '') + '</div>' +
        '<p class="tagline">' + esc(pick(a.tagline)) + '</p>' +
        '<div class="app-card-foot">' +
          '<span class="genre">' + esc(pick(a.genre)) + '</span>' +
          '<span class="app-card-links">' + storeChip +
            '<span class="detail-chip">' + esc(t('card.detail')) + ' <span aria-hidden="true">→</span></span>' +
          '</span>' +
        '</div>' +
      '</article>';
    }).join('') : '<p class="empty">' + esc(t('empty')) + '</p>';

    el('filterCount').textContent = t('count').replace('{n}', list.length);
  }

  function updateCounts() {
    CATS.forEach(function (c) {
      var node = document.querySelector('[data-count="' + c + '"]');
      if (!node) return;
      var n = c === 'all' ? APPS.length : APPS.filter(function (a) { return a.cat === c; }).length;
      node.textContent = n;
    });
  }

  /* ── Modal ────────────────────────────────────────────────────── */
  function modalHTML(a) {
    var live = a.status === 'live';
    var storeUrl = pick(a.store);
    var genre = pick(a.genre);
    var shots = (a.shots || []).map(function (src, i) {
      return '<a href="' + src + '" target="_blank" rel="noopener" aria-label="' + esc(pick(a.name)) + ' screenshot ' + (i + 1) + '">' +
        '<img src="' + src + '" alt="' + esc(pick(a.name)) + ' screenshot ' + (i + 1) + '" loading="lazy"></a>';
    }).join('');
    var bullets = (pick(a.bullets) || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');

    var actions = '';
    if (live && storeUrl) {
      actions = '<a class="btn btn-store" href="' + esc(storeUrl) + '" target="_blank" rel="noopener">' + esc(t('modal.viewStore')) + ' <span class="arrow" aria-hidden="true">↗</span></a>';
    } else {
      var subject = encodeURIComponent(t('mail.subject') + pick(a.name));
      actions = '<span class="btn btn-disabled" aria-disabled="true">' + esc(t('modal.soonBtn')) + '</span>' +
        '<a class="btn btn-ghost" href="mailto:' + SUPPORT_MAIL + '?subject=' + subject + '">' + esc(t('modal.soonMail')) + '</a>';
    }

    return '<div class="modal-hero" style="--a:' + a.accent + ';--a2:' + a.accent2 + '">' +
        '<img src="' + a.icon + '" alt="" width="86" height="86">' +
        '<div>' +
          '<h2 id="modalTitle">' + esc(pick(a.name)) + '</h2>' +
          '<div class="sub"><span>' + esc(pick(a.sub)) + '</span><span class="dot"></span><span>' + esc(genre) + '</span>' +
            (a.badge ? '<span class="dot"></span><span>' + esc(a.badge) + '</span>' : '') +
            '<span class="dot"></span><span class="status ' + (live ? 'live' : 'soon') + '">' + esc(t(live ? 'card.live' : 'card.soon')) + '</span>' +
          '</div>' +
        '</div>' +
        '<button type="button" class="modal-close" data-close-modal aria-label="' + esc(t('modal.close')) + '">×</button>' +
      '</div>' +
      '<div class="modal-body">' +
        '<div class="modal-gallery">' +
          (a.feature ? '<div class="modal-feature"><img src="' + a.feature + '" alt="' + esc(pick(a.name)) + ' feature graphic" width="1024" height="500"></div>' : '') +
          '<h4>' + esc(t('modal.shots')) + '</h4>' +
          '<div class="shots">' + shots + '</div>' +
          '<p class="hint">' + esc(t('modal.hint')) + '</p>' +
        '</div>' +
        '<div class="modal-info">' +
          '<p class="desc">' + esc(pick(a.desc)) + '</p>' +
          '<div class="genre-line"><span class="tag accent" style="--a:' + a.accent + '">' + esc(genre) + '</span>' +
            (live && storeUrl ? '<span class="tag">' + esc(t('modal.aboutApp')) + '</span>' : '') + '</div>' +
          '<h4 class="mt">' + esc(t('modal.highlights')) + '</h4>' +
          '<ul class="bullets">' + bullets + '</ul>' +
          '<div class="modal-actions">' + actions + '</div>' +
          (!live ? '<p class="soon-note">' + esc(t('modal.soonNote')) + '</p>' : '') +
        '</div>' +
      '</div>';
  }

  function openModal(id) {
    var a = byId(id);
    if (!a) return;
    lastFocus = document.activeElement;
    openAppId = id;
    var modal = el('appModal');
    el('modalContent').innerHTML = modalHTML(a);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    var panel = modal.querySelector('.modal-panel');
    if (panel) panel.scrollTop = 0;
    var closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    var modal = el('appModal');
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    el('modalContent').innerHTML = '';
    openAppId = null;
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    var modal = el('appModal');
    if (!modal.classList.contains('open')) return;
    var nodes = modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])');
    if (!nodes.length) return;
    var first = nodes[0], last = nodes[nodes.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ── Language ─────────────────────────────────────────────────── */
  function applyLang(next) {
    lang = next;
    try { localStorage.setItem('cb_lang', lang); } catch (e) { /* ignore */ }
    document.documentElement.lang = lang;
    document.title = t('title');
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (node) {
      node.innerHTML = t(node.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });

    renderShelf();
    renderFeatured();
    renderCatalogue();

    var modal = el('appModal');
    if (modal && modal.classList.contains('open') && openAppId) {
      var current = byId(openAppId);
      if (current) {
        el('modalContent').innerHTML = modalHTML(current);
        var cb = modal.querySelector('.modal-close');
        if (cb) cb.focus();
      }
    }
  }

  function setFilter(next) {
    if (CATS.indexOf(next) === -1) next = 'all';
    filter = next;
    document.querySelectorAll('#filterBar .filter-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-filter') === filter ? 'true' : 'false');
    });
    renderCatalogue();
  }

  /* ── Events (delegated) ───────────────────────────────────────── */
  document.addEventListener('click', function (e) {
    var langBtn = e.target.closest('[data-set-lang]');
    if (langBtn) { applyLang(langBtn.getAttribute('data-set-lang')); return; }

    var closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) { closeModal(); return; }

    var filterBtn = e.target.closest('#filterBar .filter-btn');
    if (filterBtn) { setFilter(filterBtn.getAttribute('data-filter')); return; }

    var filterLink = e.target.closest('[data-filter-link]');
    if (filterLink) {
      setFilter(filterLink.getAttribute('data-filter-link'));
      return; /* default anchor scroll proceeds */
    }

    if (e.target.closest('.store-chip')) return; /* let the App Store link work */

    var opener = e.target.closest('[data-open-app]');
    if (opener) {
      e.preventDefault();
      openModal(opener.getAttribute('data-open-app'));
      return;
    }

    var cardEl = e.target.closest('[data-app-card]');
    if (cardEl) { openModal(cardEl.getAttribute('data-app-card')); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
    trapFocus(e);
  });

  /* ── Boot ─────────────────────────────────────────────────────── */
  updateCounts();
  applyLang(lang);
})();

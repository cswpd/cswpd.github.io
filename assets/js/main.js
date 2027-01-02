/* AzLabs — index page logic (i18n, catalogue, filters, modal, deep links, share) */
(function () {
  'use strict';

  var APPS = window.AZ_APPS || [];
  var CATS = ['all', 'game', 'arcade', 'util'];
  var FEATURED_ORDER = ['clearsector', 'duowarden', 'snowbastion', 'mythrilsword', 'vocachime', 'gwichamrok', 'huegate'];
  var SUPPORT_MAIL = 'cswpd80@gmail.com';

  /* ── Share icons (inline SVG, inherit currentColor) ─────────────── */
  var ICON_COPY = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>';
  var ICON_THREADS = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.263 11.097c-.03-3.486-1.92-5.586-5.111-5.586-2.13 0-3.922.963-4.863 2.499l2.062 1.438c.535-.843 1.272-1.543 2.628-1.543 1.528 0 2.318.85 2.544 2.431a15 15 0 0 0-2.236-.173c-4.125 0-6.068 1.867-6.068 4.336s1.943 3.99 4.804 3.99c3.139 0 5.013-2.115 5.781-4.735.798.361 1.348 1.204 1.348 2.47 0 3.387-3.907 5.232-7.22 5.232-4.885 0-8.077-3.207-8.077-8.424 0-6.392 4.223-10.487 9.9-10.487 3.808 0 5.69 1.671 6.97 3.914l2.108-1.475C21.44 2.078 18.331 0 13.663 0 6.227 0 1.168 5.277 1.168 12.934c0 7 4.953 11.066 10.856 11.066 4.878 0 9.809-2.846 9.809-7.716 0-2.545-1.46-4.231-3.569-5.187m-6.33 4.855c-1.077 0-2.026-.512-2.026-1.453 0-1.483 1.822-1.934 3.606-1.934.678 0 1.34.045 1.927.173-.422 1.927-1.671 3.215-3.508 3.214Z"/></svg>';
  var ICON_NATIVE = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M12 15V4"/><path d="m8 8 4-4 4 4"/><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>';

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
      'shelf.foot': 'App Store 출시 11종 + 출시 예정 7종',
      'featured.eyebrow': 'COMING SOON', 'featured.h2': '곧 만나요, 일곱 개의 신작',
      'featured.p': '가장 최근에 완성한 고완성도 상용화 앱입니다. 출시 준비가 끝나는 대로 App Store에서 만나보실 수 있어요.',
      'featured.link': '게임 카테고리 보기',
      'featured.badge': '출시 예정', 'featured.preview': '미리보기',
      'catalogue.eyebrow': 'ALL APPS', 'catalogue.h2': '모든 앱',
      'catalogue.p': '게임부터 생활 도구까지 — 카테고리를 골라 둘러보고, 카드를 누르면 스크린샷과 자세한 기능을 볼 수 있습니다.',
      'filter.all': '전체', 'filter.game': '게임·전략', 'filter.arcade': '퍼즐·아케이드', 'filter.util': '유틸리티·생산성',
      'count': '{n}개 앱 표시 중', 'empty': '해당 카테고리의 앱이 아직 없습니다.',
      'card.store': 'App Store', 'card.detail': '자세히', 'card.live': 'App Store', 'card.soon': '출시 예정',
      'about.eyebrow': 'ABOUT', 'about.h2': '만드는 사람',
      'about.p1': '<b>AzLabs</b>는 한 사람이 기획부터 디자인, 개발, 출시까지 끝까지 만드는 1인 앱 스튜디오입니다. 손에 들고 노는 짧은 순간이 조금 더 즐거워지도록, 작아도 완성도 있는 앱을 만듭니다.',
      'about.p2': '수백 개의 프로토타입과 50여 종의 상용화 앱을 거쳐, 지금은 가장 완성도 높은 18종을 이곳에 모았습니다. App Store에는 11종이 올라가 있고, 일곱 개의 신작이 출시를 기다리고 있습니다.',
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
      'modal.review': '미디어 리뷰', 'modal.reviewMore': '리뷰 읽기',
      'share.label': '공유', 'share.pageLabel': '이 페이지 공유', 'share.modalShare': '이 앱 공유',
      'share.copy': '링크 복사', 'share.x': 'X', 'share.threads': 'Threads', 'share.native': '공유하기',
      'share.aria.copy': '링크 복사', 'share.aria.x': 'X에 공유', 'share.aria.threads': 'Threads에 공유', 'share.aria.native': '공유하기',
      'share.copied': '링크가 복사되었어요', 'share.copyFail': '링크를 복사하지 못했어요. 주소창의 주소를 복사해 주세요.',
      'share.pageText': 'AzLabs — 게임부터 생활 도구까지, 한 사람이 직접 만든 앱 컬렉션',
      'mail.subject': '[AzLabs] 출시 소식 문의: ',
      'challenge.eyebrow': '2027 NEW YEAR CHALLENGE', 'challenge.title': '2027 무지출 챌린지 빙고',
      'challenge.sub': '25칸 도장 채우고 내 빙고판 이미지로 저장·공유 · 100% 무료', 'challenge.cta': '도전하기',
      'event.eyebrow': '2027 NEW YEAR EVENT · 무료 리딤코드',
      'event.title': '무소비가계부 7장 남음 · 엣지 LED 19장 남음',
      'event.sub': '1인 1장 선착순 (만료 2027.01.28) · 반응 좋으면 2탄도 예고!',
      'event.cta': '@cswpd2 참여', 'event.ctaShort': '참여',
      'event.aria': '2027 새해 무료 리딤코드 나눔 — 무소비가계부 (광고제거) 7장, 엣지 LED (광고제거) 19장 남음, 만료 2027년 1월 28일, Threads @cswpd2 댓글로 참여하기',
      'ledtoy.link': '2027 카운트다운 · 콘서트 웹 LED 전광판',
      'ledtoy.eyebrow': 'WEB TOOL · FREE', 'ledtoy.sub': '무료 체험 · 설치 없이 브라우저에서 바로', 'ledtoy.cta': '켜 보기', 'ledtoy.href': 'led/',
      'tidy.eyebrow': 'WEB MINI-GAME · 30 SEC', 'tidy.title': '치우개 · 30초 방 정리 웹 미니게임',
      'tidy.sub': '설치 없이 브라우저에서 바로 한 판!', 'tidy.cta': '한 판 하기', 'tidy.href': 'tidy/',
      'days7.eyebrow': '7-DAY CHALLENGE · FREE', 'days7.title': '7일 무소비 생존 도장판',
      'days7.sub': '하루에 도장 하나, 7일 채우면 완주! · 설치 없이 바로', 'days7.cta': '도장 찍기', 'days7.href': '7days/',
      'top.eyebrow': 'TOP DOWNLOADED', 'top.h2': '가장 많이 다운로드된 대표 앱',
      'top.p': '실제 App Store 최초 다운로드 수 기준 — 지금 가장 많이 설치된 두 앱을 먼저 소개합니다.',
      'top.countLabel': '최초 다운로드', 'top.details': '상세 보기',
      'top.1.pill': 'TOP 1 · 누적 6.9만+', 'top.1.fact': '전 세계 171개국', 'top.1.name': '엣지 LED',
      'top.1.tagline': '테두리까지 빛나는 LED 전광판 — 콘서트·경기장·클럽·학교에서 꺼내 쓰는 엣지스러운 전광판',
      'top.2.pill': 'TOP 2 · 누적 3만+', 'top.2.fact': '★ 4.4 (32) · KR 평점', 'top.2.name': '무소비가계부',
      'top.2.tagline': '돈 안 쓴 날마다 무가 자라는 달력 가계부 — 오늘 얼마까지 써도 되는지 알려주는 초심플 가계부',
      'top.foot': 'App Store Connect 최초 다운로드 기준 (2026-12-26)',
      'title': 'AzLabs — 게임부터 생활 도구까지, 직접 만든 앱 포트폴리오',
      'desc': '게임부터 가계부·메모·사진 정리, LED 전광판까지. 한 사람이 기획부터 출시까지 만든 앱 컬렉션 AzLabs. App Store 출시 11종과 출시 예정 신작 7종을 만나보세요.'
    },
    en: {
      'skip': 'Skip to content',
      'nav.soon': 'Coming soon', 'nav.apps': 'All apps', 'nav.about': 'About', 'nav.support': 'Support',
      'hero.eyebrow': 'INDEPENDENT APP STUDIO',
      'hero.h1a': 'Small joys for your phone,', 'hero.h1b': 'crafted end to end.',
      'hero.lead': 'From games to budgeting, notes and photo cleanup — a collection of apps conceived, designed, built and shipped by one developer.',
      'hero.cta1': 'Browse all apps', 'hero.cta2': 'See what’s coming',
      'stat.apps': 'apps in total', 'stat.live': 'live on the App Store', 'stat.soon': 'coming soon', 'stat.own': 'self-made',
      'shelf.foot': '11 live on the App Store + 7 coming soon',
      'featured.eyebrow': 'COMING SOON', 'featured.h2': 'Seven new titles on the way',
      'featured.p': 'Our newest high-craft releases, in final preparation. They will appear on the App Store as soon as they are ready.',
      'featured.link': 'Browse the games',
      'featured.badge': 'Coming soon', 'featured.preview': 'Preview',
      'catalogue.eyebrow': 'ALL APPS', 'catalogue.h2': 'All apps',
      'catalogue.p': 'From games to everyday tools — pick a category, and tap any card to see screenshots and full highlights.',
      'filter.all': 'All', 'filter.game': 'Games & Strategy', 'filter.arcade': 'Puzzle & Arcade', 'filter.util': 'Utilities & Productivity',
      'count': 'Showing {n} apps', 'empty': 'No apps in this category yet.',
      'card.store': 'App Store', 'card.detail': 'Details', 'card.live': 'App Store', 'card.soon': 'Coming soon',
      'about.eyebrow': 'ABOUT', 'about.h2': 'The maker',
      'about.p1': '<b>AzLabs</b> is a one-person studio where a single developer conceives, designs, builds and ships every app from start to finish. The goal is simple: make the small moments on your phone a little more enjoyable, with apps that are compact but carefully finished.',
      'about.p2': 'After hundreds of prototypes and more than fifty polished releases, the eighteen most complete apps are gathered here — eleven live on the App Store today, with seven new titles on the way.',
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
      'modal.review': 'Featured review', 'modal.reviewMore': 'Read the review',
      'share.label': 'Share', 'share.pageLabel': 'Share this page', 'share.modalShare': 'Share this app',
      'share.copy': 'Copy link', 'share.x': 'X', 'share.threads': 'Threads', 'share.native': 'Share',
      'share.aria.copy': 'Copy link', 'share.aria.x': 'Share on X', 'share.aria.threads': 'Share on Threads', 'share.aria.native': 'Share',
      'share.copied': 'Link copied!', 'share.copyFail': 'Couldn’t copy the link. Please copy it from the address bar.',
      'share.pageText': 'AzLabs — games, utilities and everyday tools, crafted by one developer',
      'mail.subject': '[AzLabs] Release news request: ',
      'challenge.eyebrow': '2027 NEW YEAR CHALLENGE', 'challenge.title': '2027 No-Spend Challenge Bingo',
      'challenge.sub': 'Stamp 25 tiles and save or share your own bingo card · 100% free', 'challenge.cta': 'Play',
      'event.eyebrow': '2027 NEW YEAR EVENT · FREE PROMO CODES',
      'event.title': 'Saving Money: 7 codes left · Edge LED: 19 codes left',
      'event.sub': 'First come, 1 per person (Exp. Jan 28, 2027) · Round 2 teaser if well received',
      'event.cta': 'Join @cswpd2', 'event.ctaShort': 'Join',
      'event.aria': '2027 New Year free promo codes — 7 Saving Money (Remove Ads) codes and 19 Edge LED (Remove Ads) codes left, expire Jan 28 2027, join by commenting on Threads',
      'ledtoy.link': '2027 Countdown & Concert Web LED Board',
      'ledtoy.eyebrow': 'WEB TOOL · FREE', 'ledtoy.sub': 'Free · no install — runs right in your browser', 'ledtoy.cta': 'Try it', 'ledtoy.href': 'led/en/',
      'tidy.eyebrow': 'WEB MINI-GAME · 30 SEC', 'tidy.title': 'Room Tidy · 30s Web Mini-Game',
      'tidy.sub': 'Play right in your browser, no install!', 'tidy.cta': 'Play now', 'tidy.href': 'tidy/en/',
      'days7.eyebrow': '7-DAY CHALLENGE · FREE', 'days7.title': '7-Day No-Spend Stamp Card',
      'days7.sub': 'One stamp a day — fill 7 days and finish! · No install', 'days7.cta': 'Stamp now', 'days7.href': '7days/en/',
      'top.eyebrow': 'TOP DOWNLOADED', 'top.h2': 'The most-downloaded AzLabs apps',
      'top.p': 'Ranked by actual first-time App Store downloads — meet the two most-installed apps first.',
      'top.countLabel': 'first-time downloads', 'top.details': 'Details',
      'top.1.pill': 'TOP 1 · 69K+ downloads', 'top.1.fact': '171 countries worldwide', 'top.1.name': 'Edge LED',
      'top.1.tagline': 'An edge-lit LED banner for concerts, stadiums, clubs and classrooms',
      'top.2.pill': 'TOP 2 · 30K+ downloads', 'top.2.fact': '★ 4.4 (32) · KR rating', 'top.2.name': 'Saving Money',
      'top.2.tagline': 'A radish grows on every no-spend day — the super-simple budget book that tells you what you can spend today',
      'top.foot': 'First-time App Store downloads (as of Dec 26, 2026)',
      'title': 'AzLabs — Games, utilities and everyday tools by one developer',
      'desc': 'From games to budgeting, notes and LED banners — apps conceived, designed, built and shipped by one developer. 11 live on the App Store, 7 coming soon.'
    }
  };

  /* ── State helpers ────────────────────────────────────────────── */
  var lang = 'ko';
  var filter = 'all';
  var lastFocus = null;
  var openAppId = null;
  var toastTimer = null;
  var APP_LOOKUP = null;

  try {
    var saved = localStorage.getItem('cb_lang');
    if (saved === 'ko' || saved === 'en') lang = saved;
  } catch (e) { /* storage unavailable */ }

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.ko[key] || key; }
  function pick(obj) { return obj ? (obj[lang] || obj.ko || '') : ''; }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/\"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function byId(id) { for (var i = 0; i < APPS.length; i++) if (APPS[i].id === id) return APPS[i]; return null; }
  function el(id) { return document.getElementById(id); }

  /* App Store URL 에 유입 채널 캠페인 파라미터(pt / ct / mt)를 붙인다.
     tracking.js 미로드 또는 providerToken 미설정 시에는 원본 URL 을 그대로 돌려준다. */
  function trackedStoreUrl(url, appId) {
    if (!url) return url;
    try {
      if (window.AZ_TRACKING && typeof window.AZ_TRACKING.buildStoreUrl === 'function') {
        return window.AZ_TRACKING.buildStoreUrl(url, appId);
      }
    } catch (e) { /* fall back to the plain store URL */ }
    return url;
  }

  /* ── Deep-link lookup: canonical ?app=<id>; slug / English·Korean name accepted as fallback ── */
  function normKey(s) {
    return String(s == null ? '' : s).trim().toLowerCase()
      .replace(/[\s_]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
  }
  function nameSlug(s) {
    return String(s == null ? '' : s).trim().toLowerCase()
      .replace(/[^0-9a-z\uac00-\ud7a3]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '');
  }
  function buildLookup() {
    APP_LOOKUP = {};
    APPS.forEach(function (a) {
      var keys = [
        a.id, a.slug,
        nameSlug(a.name && a.name.en), (a.name && a.name.en) || '',
        nameSlug(a.name && a.name.ko), (a.name && a.name.ko) || ''
      ].concat(a.aliases || []);
      keys.forEach(function (k) {
        if (!k) return;
        var nk = normKey(nameSlug(k));
        if (!nk) return;
        if (!APP_LOOKUP[nk]) APP_LOOKUP[nk] = a.id;
        var compact = nk.replace(/-/g, '');
        if (compact && !APP_LOOKUP[compact]) APP_LOOKUP[compact] = a.id;
      });
    });
  }
  function resolveAppId(raw) {
    if (raw == null) return null;
    var s = String(raw).trim();
    if (!s) return null;
    if (byId(s)) return s;
    if (!APP_LOOKUP) buildLookup();
    var nk = normKey(nameSlug(s));
    return APP_LOOKUP[nk] || APP_LOOKUP[nk.replace(/-/g, '')] || null;
  }
  function parseDeepLink() {
    var raw = null;
    try {
      var params = new URLSearchParams(window.location.search);
      raw = params.get('app');
    } catch (e) { /* URLSearchParams unavailable */ }
    if (!raw && window.location.hash) {
      var m = window.location.hash.match(/^#app[=\/](.+)$/i);
      if (m) {
        try { raw = decodeURIComponent(m[1]); } catch (e) { raw = m[1]; }
      }
    }
    return raw;
  }
  /* Canonical deep-link value is the app's real id (used by launch posts): ?app=<id> */
  function appSlug(a) { return a.id; }

  function syncUrl(app) {
    if (window.location.protocol === 'file:') return;
    try {
      var u = new URL(window.location.href);
      if (app) u.searchParams.set('app', appSlug(app));
      else u.searchParams.delete('app');
      u.hash = '';
      /* utm_* / ch / ct 같은 추적 파라미터는 URLSearchParams 에 남아 있으므로 ?app= 변경 시에도 그대로 유지된다. */
      window.history.replaceState(null, '', u.pathname + u.search);
    } catch (e) { /* history unavailable */ }
  }

  /* ── Share helpers ────────────────────────────────────────────── */
  function shareBaseUrl() {
    var c = document.querySelector('link[rel="canonical"]');
    if (c && c.href) {
      try {
        var u = new URL(c.href);
        return u.origin + u.pathname;
      } catch (e) { /* fall through */ }
    }
    return window.location.origin + window.location.pathname;
  }
  function pageShareUrl() { return shareBaseUrl(); }
  function pageShareText() { return t('share.pageText'); }
  function appShareUrl(a) { return shareBaseUrl() + '?app=' + encodeURIComponent(appSlug(a)); }
  function appShareText(a) { return pick(a.name) + ' — ' + pick(a.tagline); }
  function xIntent(url, text) {
    return 'https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
  }
  function threadsIntent(url, text) {
    return 'https://www.threads.net/intent/post?text=' + encodeURIComponent(text + '\n' + url);
  }
  function shareRowHTML(app) {
    var url = app ? appShareUrl(app) : pageShareUrl();
    var text = app ? appShareText(app) : pageShareText();
    return '<div class="share-row' + (app ? ' modal-share' : '') + '" role="group" aria-label="' + esc(t(app ? 'share.modalShare' : 'share.pageLabel')) + '"' +
        (app ? ' data-share-app="' + esc(app.id) + '"' : '') + '>' +
        '<span class="share-label">' + esc(t('share.label')) + '</span>' +
        '<button type="button" class="share-btn" data-share="copy" aria-label="' + esc(t('share.aria.copy')) + '">' + ICON_COPY + '<span>' + esc(t('share.copy')) + '</span></button>' +
        '<a class="share-btn" data-share="x" href="' + esc(xIntent(url, text)) + '" target="_blank" rel="noopener" aria-label="' + esc(t('share.aria.x')) + '">' + ICON_X + '<span>' + esc(t('share.x')) + '</span></a>' +
        '<a class="share-btn" data-share="threads" href="' + esc(threadsIntent(url, text)) + '" target="_blank" rel="noopener" aria-label="' + esc(t('share.aria.threads')) + '">' + ICON_THREADS + '<span>' + esc(t('share.threads')) + '</span></a>' +
        '<button type="button" class="share-btn share-native" data-share="native" aria-label="' + esc(t('share.aria.native')) + '">' + ICON_NATIVE + '<span>' + esc(t('share.native')) + '</span></button>' +
      '</div>';
  }
  function updatePageShareLinks() {
    var url = pageShareUrl();
    var text = pageShareText();
    document.querySelectorAll('a[data-share]').forEach(function (a) {
      if (a.closest('[data-share-app]')) return;
      var kind = a.getAttribute('data-share');
      if (kind === 'x') a.setAttribute('href', xIntent(url, text));
      else if (kind === 'threads') a.setAttribute('href', threadsIntent(url, text));
    });
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, text.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) resolve(); else reject(new Error('copy failed'));
      } catch (err) { reject(err); }
    });
  }
  function showToast(msg) {
    var toast = el('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  function shareContext(node) {
    var holder = node.closest('[data-share-app]');
    var app = holder ? byId(holder.getAttribute('data-share-app')) : null;
    if (app) return { app: app, url: appShareUrl(app), text: appShareText(app), title: pick(app.name) + ' — AzLabs' };
    var url = pageShareUrl();
    return { app: null, url: url, text: t('title'), title: t('title') };
  }
  function nativeShare(ctx) {
    if (!navigator.share) return copyAndToast(ctx.url);
    try {
      var p = navigator.share({ title: ctx.title, text: ctx.text, url: ctx.url });
      if (p && typeof p.catch === 'function') {
        p.catch(function (err) {
          if (err && err.name === 'AbortError') return;
          copyAndToast(ctx.url);
        });
      }
    } catch (e) { copyAndToast(ctx.url); }
  }
  function copyAndToast(url) {
    return copyText(url).then(function () { showToast(t('share.copied')); })
      .catch(function () { showToast(t('share.copyFail')); });
  }

  /* ── Rendering: icon shelf ───────────────────────────────────── */
  function renderShelf() {
    var order = ['zombie', 'roguearcher', 'soullog', 'savingmoney_free', 'savingmoney', 'savingmoney_ads', 'locknote', 'mintswipe', 'edgeled', 'edgeled_ads', 'ssakjeongri', 'clearsector', 'duowarden', 'snowbastion', 'mythrilsword', 'vocachime', 'gwichamrok', 'huegate'];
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

  /* ── Rendering: top downloaded showcase ─────────────────────── */
  /* Showcase App Store buttons always carry the account Provider Token.
     With a channel in the URL (utm_source / ch / ct) the existing tracking.js rule wins;
     on a plain visit the click is attributed to the website channel with the same ct as
     the /go/web/<app>/ bridge page (e.g. savingmoney-free → web_smfree, edgeled → web_edgeled). */
  function featuredStoreUrl(a) {
    var base = pick(a.store);
    if (!base) return '';
    var key = a.trackId || a.id;
    var url = trackedStoreUrl(base, key);
    if (url && url.indexOf('pt=') === -1 && window.AZ_TRACKING && typeof window.AZ_TRACKING.buildStoreUrl === 'function') {
      var aliases = window.AZ_TRACKING.ctAliases || {};
      url = window.AZ_TRACKING.buildStoreUrl(base, key, 'web_' + (aliases[key] || key));
    }
    return url;
  }
  function renderTopDownloads() {
    document.querySelectorAll('[data-top-store]').forEach(function (link) {
      var a = byId(link.getAttribute('data-top-store'));
      if (!a) return;
      var url = featuredStoreUrl(a);
      if (url) link.setAttribute('href', url);
      link.setAttribute('aria-label', pick(a.name) + ' ' + t('card.store'));
    });
    document.querySelectorAll('[data-top-detail]').forEach(function (btn) {
      var a = byId(btn.getAttribute('data-top-detail'));
      if (!a) return;
      btn.setAttribute('aria-label', t('top.details') + ' — ' + pick(a.name));
    });
  }

  /* ── Rendering: catalogue ────────────────────────────────────── */
  function renderCatalogue() {
    var list = APPS.filter(function (a) { return filter === 'all' || a.cat === filter; });
    var grid = el('appGrid');

    grid.innerHTML = list.length ? list.map(function (a) {
      var live = a.status === 'live';
      var storeUrl = trackedStoreUrl(pick(a.store), a.trackId || a.id);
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
    var storeUrl = trackedStoreUrl(pick(a.store), a.trackId || a.id);
    var genre = pick(a.genre);
    var shots = (a.shots || []).map(function (src, i) {
      return '<a href="' + src + '" target="_blank" rel="noopener" aria-label="' + esc(pick(a.name)) + ' screenshot ' + (i + 1) + '">' +
        '<img src="' + src + '" alt="' + esc(pick(a.name)) + ' screenshot ' + (i + 1) + '" loading="lazy"></a>';
    }).join('');
    var bullets = (pick(a.bullets) || []).map(function (b) { return '<li>' + esc(b) + '</li>'; }).join('');
    var review = a.review && a.review.url ? a.review : null;
    var reviewHTML = review
      ? '<div class="modal-review" style="--a:' + a.accent + '">' +
          '<span class="modal-review-kicker">' + esc(t('modal.review')) + (review.source ? ' · ' + esc(review.source) : '') + '</span>' +
          '<a class="modal-review-link" href="' + esc(review.url) + '" target="_blank" rel="noopener">' +
            '<span class="modal-review-title">' + esc(pick(review.title)) + '</span>' +
            '<span class="modal-review-cta">' + esc(pick(review.cta) || t('modal.reviewMore')) + ' <span aria-hidden="true">↗</span></span>' +
          '</a>' +
        '</div>'
      : '';

    var actions = '';
    if (live && storeUrl) {
      actions = '<a class="btn btn-store" href="' + esc(storeUrl) + '" target="_blank" rel="noopener">' + esc(t('modal.viewStore')) + ' <span class="arrow" aria-hidden="true">↗</span></a>';
    } else {
      var subject = encodeURIComponent(t('mail.subject') + pick(a.name));
      actions = '<span class="btn btn-disabled" aria-disabled="true">' + esc(t('modal.soonBtn')) + '</span>' +
        '<a class="btn btn-ghost" href="mailto:' + SUPPORT_MAIL + '?subject=' + subject + '">' + esc(t('modal.soonMail')) + '</a>';
    }
    if (a.webGame) {
      actions += '<a class="btn btn-ghost" href="' + esc(pick(a.webGame.href)) + '">' + esc(pick(a.webGame.label)) + ' <span class="arrow" aria-hidden="true">→</span></a>';
    }

    return '<div class="modal-hero" style="--a:' + a.accent + ';--a2:' + a.accent2 + '">' +
        '<img src="' + a.icon + '" alt="" width="86" height="86">' +
        '<div>' +
          '<h2 id="modalTitle">' + esc(pick(a.name)) + '</h2>' +
          '<div class="sub"><span>' + esc(pick(a.sub)) + '</span><span class="dot"></span><span>' + esc(genre) + '</span>' +
            (a.version ? '<span class="dot"></span><span>v' + esc(a.version) + '</span>' : '') +
            (a.price ? '<span class="dot"></span><span>' + esc(pick(a.price)) + '</span>' : '') +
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
          reviewHTML +
          '<div class="modal-actions">' + actions + '</div>' +
          shareRowHTML(a) +
          (!live ? '<p class="soon-note">' + esc(t('modal.soonNote')) + '</p>' : '') +
        '</div>' +
      '</div>';
  }

  function openModal(id) {
    var a = byId(id);
    if (!a) return;
    if (!el('appModal').classList.contains('open')) lastFocus = document.activeElement;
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
    syncUrl(a);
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
    syncUrl(null);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  function trapFocus(e) {
    if (e.key !== 'Tab') return;
    var modal = el('appModal');
    if (!modal.classList.contains('open')) return;
    var nodes = modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex=\"-1\"])');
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
    var md = document.querySelector('meta[name=\"description\"]');
    if (md) md.setAttribute('content', t('desc'));

    document.querySelectorAll('[data-i18n]').forEach(function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (node) {
      node.innerHTML = t(node.getAttribute('data-i18n-html'));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (node) {
      node.setAttribute('aria-label', t(node.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-href]').forEach(function (node) {
      node.setAttribute('href', t(node.getAttribute('data-i18n-href')));
    });
    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === lang ? 'true' : 'false');
    });

    renderShelf();
    renderTopDownloads();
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
    updatePageShareLinks();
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
    var shareBtn = e.target.closest('[data-share]');
    if (shareBtn) {
      var kind = shareBtn.getAttribute('data-share');
      var ctx = shareContext(shareBtn);
      if (kind === 'copy') {
        e.preventDefault();
        copyAndToast(ctx.url);
        if (!shareBtn.classList.contains('is-copied')) {
          shareBtn.classList.add('is-copied');
          setTimeout(function () { shareBtn.classList.remove('is-copied'); }, 1600);
        }
        return;
      }
      if (kind === 'native') {
        e.preventDefault();
        nativeShare(ctx);
        return;
      }
      if (!shareBtn.getAttribute('href')) {
        e.preventDefault();
        var link = kind === 'x' ? xIntent(ctx.url, ctx.text) : threadsIntent(ctx.url, ctx.text);
        window.open(link, '_blank', 'noopener');
      }
      return;
    }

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

  window.addEventListener('hashchange', function () {
    var m = String(window.location.hash || '').match(/^#app[=\/](.+)$/i);
    if (!m) return;
    var raw = m[1];
    try { raw = decodeURIComponent(raw); } catch (e) { /* keep raw */ }
    var id = resolveAppId(raw);
    if (id) openModal(id);
  });

  /* ── Boot ─────────────────────────────────────────────────────── */
  updateCounts();
  buildLookup();
  if (navigator.share) document.documentElement.classList.add('can-native-share');
  applyLang(lang);

  var deepLink = parseDeepLink();
  if (deepLink) {
    var deepId = resolveAppId(deepLink);
    if (deepId) openModal(deepId);
  }
})();

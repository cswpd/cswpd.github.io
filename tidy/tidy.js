/* ═══════════════════════════════════════════════════════════════
   AzLabs — 치우개 30초 방 정리 (Room Tidy 30s) 웹 미니게임
   Pure static JS · zero dependencies · pointer events (drag / tap)
   Pages: /tidy/ (ko) · /tidy/en/ (en) · /tidy/ja/ (ja)
   ═══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 0. Language ─────────────────────────────────────── */
  var LANG = (document.documentElement.getAttribute('lang') || 'ko').toLowerCase().slice(0, 2);
  if (LANG !== 'ko' && LANG !== 'en' && LANG !== 'ja') LANG = 'ko';

  /* ── 1. Dynamic strings (static page copy lives in each HTML) ── */
  var I18N = {
    ko: {
      items: {
        book: '책', pen: '펜', mug: '머그컵', remote: '리모컨', clock: '알람시계', teddy: '곰돌이',
        snack: '과자봉지', can: '음료캔', candy: '사탕껍데기', tissue: '휴지',
        coat: '코트', cap: '모자', scarf: '목도리',
        sock: '양말', towel: '수건', pajamas: '잠옷'
      },
      bins: { trash: '쓰레기통', desk: '책상 정리함', closet: '옷장', laundry: '세탁 바구니' },
      wrong: '{item}의 자리는 {bin}!',
      selectHint: '먼저 물건을 콕 눌러 주세요',
      go: '시작!',
      gradeTitles: { S: '완벽 정리!', A: '산뜻한 정리!', B: '정리 완료!' },
      clearEyebrow: '올클리어!',
      timeEyebrow: '시간 종료!',
      newRecord: '새 기록!',
      firstRecord: '첫 기록!',
      challengeBeaten: '친구 도전장 돌파!',
      timeBonus: '시간 보너스 +{n}',
      bestLine: '최고 기록 {n}점 ({g})',
      bestNone: '아직 기록이 없어요 — 첫 도전!',
      challengeBanner: '친구 도전장: {n}점 — 이 점수를 넘어 보세요!',
      copied: '도전장 링크를 복사했어요!',
      shareTitle: '치우개 30초 방 정리 챌린지',
      shareText: '30초 방 정리에서 {n}점! 나를 이길 수 있어?',
      muteOn: '소리 켜기',
      muteOff: '소리 끄기',
      secUnit: '초'
    },
    en: {
      items: {
        book: 'Book', pen: 'Pen', mug: 'Mug', remote: 'Remote', clock: 'Clock', teddy: 'Teddy',
        snack: 'Snack', can: 'Soda', candy: 'Wrapper', tissue: 'Tissue',
        coat: 'Coat', cap: 'Cap', scarf: 'Scarf',
        sock: 'Sock', towel: 'Towel', pajamas: 'Pajamas'
      },
      bins: { trash: 'Trash', desk: 'Desk Caddy', closet: 'Closet', laundry: 'Laundry' },
      wrong: 'Put {item} in the {bin}!',
      selectHint: 'Tap an item first, then a bin',
      go: 'GO!',
      gradeTitles: { S: 'Perfect tidy!', A: 'Fresh & tidy!', B: 'Tidy done!' },
      clearEyebrow: 'ALL CLEAR!',
      timeEyebrow: "TIME'S UP!",
      newRecord: 'New record!',
      firstRecord: 'First record!',
      challengeBeaten: "Friend's challenge beaten!",
      timeBonus: 'Time bonus +{n}',
      bestLine: 'Best {n} pts ({g})',
      bestNone: 'No record yet — first try!',
      challengeBanner: "Friend's challenge: {n} pts — beat it!",
      copied: 'Challenge link copied!',
      shareTitle: 'Room Tidy 30-Second Challenge',
      shareText: 'I scored {n} in the 30-second Room Tidy challenge! Can you beat me?',
      muteOn: 'Sound on',
      muteOff: 'Mute sound',
      secUnit: 's'
    },
    ja: {
      items: {
        book: '本', pen: 'ペン', mug: 'マグ', remote: 'リモコン', clock: '目覚まし', teddy: 'くま',
        snack: 'スナック', can: '空き缶', candy: '包み紙', tissue: 'ティッシュ',
        coat: 'コート', cap: '帽子', scarf: 'マフラー',
        sock: '靴下', towel: 'タオル', pajamas: 'パジャマ'
      },
      bins: { trash: 'ごみ箱', desk: 'デスク整理', closet: 'クローゼット', laundry: '洗濯かご' },
      wrong: '{item}は{bin}へ！',
      selectHint: '先にアイテムをタップしてね',
      go: 'スタート！',
      gradeTitles: { S: 'パーフェクト！', A: 'すっきり整理！', B: 'お片付け完了！' },
      clearEyebrow: 'オールクリア！',
      timeEyebrow: 'タイムアップ！',
      newRecord: '新記録！',
      firstRecord: '初記録！',
      challengeBeaten: '挑戦状クリア！',
      timeBonus: 'タイムボーナス +{n}',
      bestLine: 'ベスト {n}点（{g}）',
      bestNone: 'まだ記録なし — 初挑戦！',
      challengeBanner: '友だちの挑戦状: {n}点 — 超えてみよう！',
      copied: '挑戦状リンクをコピーしました！',
      shareTitle: '30秒お片付けチャレンジ',
      shareText: '30秒お片付けチャレンジで{n}点！勝てる？',
      muteOn: 'サウンドON',
      muteOff: 'サウンドOFF',
      secUnit: '秒'
    }
  };
  var T = I18N[LANG];

  /* ── 2. Inline SVG artwork (64×64 viewBox, cohesive cozy style) ── */
  function svg(inner) { return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + inner + '</svg>'; }

  var ART = {
    /* 책 — 파란 하드커버 + 금색 라벨 (앱 아이콘의 책) */
    book: svg(
      '<ellipse cx="32" cy="57" rx="17" ry="3.4" fill="#3a2a10" opacity=".13"/>' +
      '<rect x="14" y="11" width="36" height="43" rx="4.5" fill="#2F7DC4"/>' +
      '<rect x="14" y="11" width="10" height="43" rx="4.5" fill="#1F5C99"/>' +
      '<rect x="27" y="19" width="18" height="12" rx="2.5" fill="#F5C23C"/>' +
      '<rect x="29.5" y="22.4" width="13" height="2.2" rx="1.1" fill="#D89A1E"/>' +
      '<rect x="29.5" y="26" width="9" height="2.2" rx="1.1" fill="#D89A1E"/>' +
      '<rect x="27" y="45" width="18" height="3.4" rx="1.7" fill="#FFF6E5" opacity=".9"/>' +
      '<path d="M17.5 14h29" stroke="#8CC6F4" stroke-width="2" stroke-linecap="round" opacity=".7"/>'
    ),
    /* 펜 — 노란 연필 */
    pen: svg(
      '<ellipse cx="32" cy="56" rx="15" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<g transform="rotate(38 32 32)">' +
      '<rect x="25.5" y="6" width="13" height="9" rx="3.5" fill="#F08A8A"/>' +
      '<rect x="25.5" y="14" width="13" height="5" fill="#CBD2DB"/>' +
      '<rect x="25.5" y="18.5" width="13" height="27" fill="#F5C23C"/>' +
      '<rect x="25.5" y="18.5" width="4.2" height="27" fill="#E0A92B"/>' +
      '<polygon points="25.5,45.5 38.5,45.5 32,56.5" fill="#F3DDB8"/>' +
      '<polygon points="30,52.2 34,52.2 32,56.5" fill="#3B3B3B"/>' +
      '</g>'
    ),
    /* 머그컵 — 크림색 + 민트 밴드 + 김이 모락 */
    mug: svg(
      '<ellipse cx="31" cy="56.5" rx="15" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M45.5 27h4.5a7.5 7.5 0 0 1 0 15h-4.5" fill="none" stroke="#EFDFC7" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M14 21h32v22a9 9 0 0 1-9 9H23a9 9 0 0 1-9-9z" fill="#FFF8EC"/>' +
      '<path d="M14 33h32v6.5H14z" fill="#2A9A93"/>' +
      '<ellipse cx="30" cy="21" rx="16" ry="4.6" fill="#F4E7D2"/>' +
      '<ellipse cx="30" cy="21" rx="12.5" ry="3" fill="#7A4B2A"/>' +
      '<path d="M25 12.5c-1.8-1.8 1.8-3.6 0-5.6M35 12.5c-1.8-1.8 1.8-3.6 0-5.6" fill="none" stroke="#C9B79A" stroke-width="2" stroke-linecap="round"/>'
    ),
    /* 리모컨 — 짙은 네이비 + 빨간 전원 버튼 */
    remote: svg(
      '<ellipse cx="32" cy="56.5" rx="11" ry="2.8" fill="#3a2a10" opacity=".13"/>' +
      '<rect x="20" y="7" width="24" height="48" rx="7.5" fill="#3E4658"/>' +
      '<rect x="21.6" y="8.6" width="20.8" height="44.8" rx="6" fill="none" stroke="#5D6884" stroke-width="1.4" opacity=".7"/>' +
      '<circle cx="32" cy="17" r="4.2" fill="#E5484D"/>' +
      '<circle cx="27.6" cy="28.4" r="2.7" fill="#C9D1E0"/><circle cx="36.4" cy="28.4" r="2.7" fill="#C9D1E0"/>' +
      '<circle cx="27.6" cy="36.6" r="2.7" fill="#C9D1E0"/><circle cx="36.4" cy="36.6" r="2.7" fill="#C9D1E0"/>' +
      '<circle cx="27.6" cy="44.8" r="2.7" fill="#C9D1E0"/><circle cx="36.4" cy="44.8" r="2.7" fill="#C9D1E0"/>'
    ),
    /* 알람시계 — 빨간 몸통 + 노란 쌍방울 (앱 아이콘의 시계) */
    clock: svg(
      '<ellipse cx="32" cy="57" rx="14" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M16 47l-5 6M48 47l5 6" stroke="#A93A28" stroke-width="4.2" stroke-linecap="round"/>' +
      '<circle cx="17.5" cy="16" r="7.6" fill="#F5C23C"/><circle cx="46.5" cy="16" r="7.6" fill="#F5C23C"/>' +
      '<circle cx="17.5" cy="16" r="3.4" fill="#DDA01F"/><circle cx="46.5" cy="16" r="3.4" fill="#DDA01F"/>' +
      '<rect x="29" y="6.5" width="6" height="6" rx="3" fill="#A93A28"/>' +
      '<circle cx="32" cy="34.5" r="19.5" fill="#E5484D"/>' +
      '<circle cx="32" cy="34.5" r="14.6" fill="#FFF8EC"/>' +
      '<path d="M32 34.5V25M32 34.5l8 4" fill="none" stroke="#2B1E12" stroke-width="2.6" stroke-linecap="round"/>' +
      '<circle cx="32" cy="34.5" r="2.3" fill="#2B1E12"/>' +
      '<path d="M32 21.6v2.4M44.8 34.5h-2.4M32 47.4v-2.4M19.2 34.5h2.4" stroke="#D2BCA0" stroke-width="1.8" stroke-linecap="round"/>'
    ),
    /* 곰돌이 인형 — 갈색 곰 머리 (앱 아이콘의 곰) */
    teddy: svg(
      '<ellipse cx="32" cy="57" rx="14" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<circle cx="16.5" cy="18.5" r="8.2" fill="#A5713F"/><circle cx="47.5" cy="18.5" r="8.2" fill="#A5713F"/>' +
      '<circle cx="16.5" cy="18.5" r="4.4" fill="#E4B57F"/><circle cx="47.5" cy="18.5" r="4.4" fill="#E4B57F"/>' +
      '<circle cx="32" cy="36.5" r="19" fill="#B57F4B"/>' +
      '<ellipse cx="32" cy="43.5" rx="9.2" ry="7.2" fill="#F0D3AC"/>' +
      '<ellipse cx="32" cy="39.8" rx="3.3" ry="2.5" fill="#3B2716"/>' +
      '<path d="M32 42.2v2.6M32 44.8c-1.6 2.1-4.6 1.7-4.6-.1M32 44.8c1.6 2.1 4.6 1.7 4.6-.1" fill="none" stroke="#3B2716" stroke-width="1.8" stroke-linecap="round"/>' +
      '<circle cx="23.8" cy="32.5" r="2.5" fill="#2B1E12"/><circle cx="40.2" cy="32.5" r="2.5" fill="#2B1E12"/>' +
      '<circle cx="24.6" cy="31.8" r=".9" fill="#fff"/><circle cx="41" cy="31.8" r=".9" fill="#fff"/>'
    ),
    /* 과자봉지 — 주황 봉지 + 쿠키 엠블럼 + 지그재그 씰 */
    snack: svg(
      '<ellipse cx="32" cy="57" rx="15" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<rect x="16" y="8" width="36" height="48" rx="6" fill="#FF8A5B"/>' +
      '<rect x="16" y="8" width="36" height="9" rx="4.5" fill="#E5693B"/>' +
      '<rect x="16" y="47" width="36" height="9" rx="4.5" fill="#E5693B"/>' +
      '<circle cx="32" cy="32" r="11.5" fill="#FFF3D6"/>' +
      '<circle cx="27.2" cy="29" r="2.5" fill="#F5C23C"/><circle cx="36.4" cy="27.4" r="2" fill="#E8873A"/><circle cx="34.2" cy="36" r="2.5" fill="#F5C23C"/><circle cx="27" cy="36" r="1.8" fill="#E8873A"/>' +
      '<rect x="20" y="14" width="3.6" height="36" rx="1.8" fill="#fff" opacity=".22"/>' +
      '<path d="M22 12.5l2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2 2 2 2-2" stroke="#C7522A" stroke-width="1.6" fill="none" stroke-linejoin="round" opacity=".55"/>'
    ),
    /* 음료 캔 — 파란 몸통 + 은색 뚜껑 */
    can: svg(
      '<ellipse cx="32" cy="57" rx="12" ry="3" fill="#3a2a10" opacity=".13"/>' +
      '<rect x="20" y="11" width="24" height="44" rx="5" fill="#3B82C4"/>' +
      '<rect x="20" y="11" width="6" height="44" rx="3" fill="#fff" opacity=".24"/>' +
      '<path d="M20 32c4.5 3 8-3 12 0s7 2 12-1" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M20 39c4.5 3 8-3 12 0s7 2 12-1" stroke="#7ED6C8" stroke-width="3" fill="none" stroke-linecap="round" opacity=".95"/>' +
      '<ellipse cx="32" cy="12" rx="12" ry="4" fill="#D6DEE8"/>' +
      '<ellipse cx="32" cy="12" rx="7.6" ry="2.2" fill="#9AA8B8"/>' +
      '<circle cx="35.5" cy="11.6" r="1.7" fill="#E5484D"/>'
    ),
    /* 사탕 껍데기 — 핑크 래퍼 */
    candy: svg(
      '<ellipse cx="32" cy="54" rx="17" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<g transform="rotate(-16 32 33)">' +
      '<polygon points="10,33 22,24.5 22,41.5" fill="#F49AC1"/>' +
      '<polygon points="54,33 42,24.5 42,41.5" fill="#F49AC1"/>' +
      '<path d="M13 29l5 4-5 4M51 29l-5 4 5 4" stroke="#D9769F" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<rect x="20.5" y="23" width="23" height="20" rx="9.5" fill="#FF6FA5"/>' +
      '<path d="M26.5 25.5c-2.8 4-2.8 11 0 15M37.5 25.5c2.8 4 2.8 11 0 15" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".7"/>' +
      '</g>'
    ),
    /* 휴지 — 구겨진 티슈 뭉치 */
    tissue: svg(
      '<ellipse cx="32" cy="57" rx="14" ry="3" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M13 35c0-4 2-7 5-9 1-5 6-9 12-9 4 0 8 2 11 5 5 1 9 5 10 10 1 4 0 8-3 11-3 3-7 5-11 5-3 2-7 2-10 0-4 1-8-1-10-4-3-1-4-5-4-9z" fill="#FFFFFF" stroke="#D3DDE8" stroke-width="1.8" stroke-linejoin="round"/>' +
      '<path d="M36 44c5-1 9-4 10-8 1 4 0 8-3 11-2 2-5 3-8 2z" fill="#E6EEF6"/>' +
      '<path d="M19 28c4 3 6 7 5 12M44 25c-4 4-6 8-5 13M25 44c4-3 9-3 13 0M31 17c0 5 2 10 6 13" fill="none" stroke="#C7D2DE" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'
    ),
    /* 코트 — 카멜색 트렌치코트 */
    coat: svg(
      '<ellipse cx="32" cy="58" rx="16" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M24 11.5l-9.5 6-4 21.5 8.2 3 2.3-11.5V54h22V30.5L45.3 42l8.2-3-4-21.5-9.5-6-8 5z" fill="#D9A066"/>' +
      '<path d="M24 11.5l8 5 8-5" fill="none" stroke="#B37C45" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M32 17v37" stroke="#B37C45" stroke-width="2"/>' +
      '<path d="M24 11.5l8 5-4.5 6.5zM40 11.5l-8 5 4.5 6.5z" fill="#C68B50"/>' +
      '<circle cx="32" cy="30" r="1.9" fill="#7A4B2A"/><circle cx="32" cy="38" r="1.9" fill="#7A4B2A"/><circle cx="32" cy="46" r="1.9" fill="#7A4B2A"/>'
    ),
    /* 모자 — 빨간 야구 모자 */
    cap: svg(
      '<ellipse cx="32" cy="56" rx="16" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M14 40c0-14.5 8-24.5 20-24.5s20 9.5 20 24.5z" fill="#E5484D"/>' +
      '<path d="M12 40h40c8.5 0 12.5 4 10.5 8.6-11 1.8-38 1.8-49-1-3-2-2.5-7.6-1.5-7.6z" fill="#C93A3F"/>' +
      '<path d="M32 15.8c7.4 0 12.8 4 15.6 10.4" fill="none" stroke="#F58A8E" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>' +
      '<circle cx="32" cy="17" r="2.7" fill="#F5C23C"/>'
    ),
    /* 목도리 — 민트/노랑 줄무늬 니트 목도리 (둥근 고리 + 두 갈래 끝) */
    scarf: svg(
      '<ellipse cx="32" cy="57" rx="17" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M19 33c0-12 5.5-21 13-21s13 9 13 21" fill="none" stroke="#2A9A93" stroke-width="11" stroke-linecap="round"/>' +
      '<path d="M19 33c0-12 5.5-21 13-21s13 9 13 21" fill="none" stroke="#7ED6C8" stroke-width="11" stroke-dasharray="3 12" opacity=".9"/>' +
      '<path d="M20.5 32l2 19" fill="none" stroke="#2A9A93" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M20.5 32l2 19" fill="none" stroke="#F5C23C" stroke-width="10" stroke-dasharray="3.5 8.5" stroke-dashoffset="3"/>' +
      '<path d="M43.5 32l2.5 15" fill="none" stroke="#F5C23C" stroke-width="10" stroke-linecap="round"/>' +
      '<path d="M43.5 32l2.5 15" fill="none" stroke="#FF6B57" stroke-width="10" stroke-dasharray="3.5 8.5" stroke-dashoffset="3"/>' +
      '<path d="M18 54.5v4.5M21.5 54.5v4.5M25 53.5v4.5M42.5 50v4.5M46 49.5v4.5M49.5 49v4.5" stroke="#1E7A75" stroke-width="2" stroke-linecap="round"/>'
    ),
    /* 양말 — 크림색 + 빨간 목 + 민트 줄 */
    sock: svg(
      '<ellipse cx="31" cy="57" rx="15" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M26 13h16v18l-4.5 12.5c-3.2 8.4-11 12.4-19 10-7.2-2.2-9-10.4-4-15.2l8.5-7.4c2-1.8 3-4 3-6.4z" fill="#FFF8EC"/>' +
      '<path d="M26 13h16v10H26z" fill="#E5484D"/>' +
      '<path d="M26 28.5h16M26 34.5h16" stroke="#7ED6C8" stroke-width="3.2"/>' +
      '<path d="M13 45.5c3 6.5 10 7 15.5 3" fill="none" stroke="#E5484D" stroke-width="4" stroke-linecap="round"/>'
    ),
    /* 수건 — 개켜 놓은 민트/하늘색 수건 3장 */
    towel: svg(
      '<ellipse cx="32" cy="57" rx="17" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<rect x="10" y="38" width="44" height="13" rx="5.5" fill="#BFE3F2"/>' +
      '<rect x="12" y="26.5" width="40" height="13" rx="5.5" fill="#7ED6C8"/>' +
      '<rect x="14.5" y="15.5" width="35" height="13" rx="5.5" fill="#BFE3F2"/>' +
      '<path d="M15 22.5h34M13 33.5h38M11 45h42" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".65"/>' +
      '<path d="M52 40.5h3.5M52 43.5h3.5M52 46.5h3.5" stroke="#7FB7CC" stroke-width="1.5" stroke-linecap="round"/>'
    ),
    /* 잠옷 — 보라색 별무늬 잠옷 상의 */
    pajamas: svg(
      '<ellipse cx="32" cy="58" rx="16" ry="3.2" fill="#3a2a10" opacity=".13"/>' +
      '<path d="M24 11.5l-9.5 6-3.8 19 8 2.8 2.3-10.5V54h22V28.8L45.3 39.3l8-2.8-3.8-19-9.5-6-8 5z" fill="#8E7CD8"/>' +
      '<path d="M24 11.5l8 5 8-5" fill="none" stroke="#6F5BC0" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M32 17v37" stroke="#6F5BC0" stroke-width="2"/>' +
      '<circle cx="32" cy="25" r="1.9" fill="#F5C23C"/><circle cx="32" cy="33" r="1.9" fill="#F5C23C"/><circle cx="32" cy="41" r="1.9" fill="#F5C23C"/>' +
      '<circle cx="22" cy="30" r="1.6" fill="#F5C23C" opacity=".85"/><circle cx="40.5" cy="26" r="1.3" fill="#F5C23C" opacity=".85"/><circle cx="41" cy="40" r="1.5" fill="#F5C23C" opacity=".85"/><circle cx="21.5" cy="42" r="1.2" fill="#F5C23C" opacity=".85"/>'
    ),

    /* ── Baskets (bins) ── */
    bin_trash: svg(
      '<path d="M16 22h32l-3.2 31.5a4.4 4.4 0 0 1-4.4 4H23.6a4.4 4.4 0 0 1-4.4-4z" fill="#7B8794"/>' +
      '<path d="M20 25h24l-2.4 25.4a2.6 2.6 0 0 1-2.6 2.4H25a2.6 2.6 0 0 1-2.6-2.4z" fill="#93A0AE" opacity=".6"/>' +
      '<rect x="12.5" y="13.5" width="39" height="8.6" rx="4.3" fill="#5A6572"/>' +
      '<rect x="26.5" y="8.5" width="11" height="6.5" rx="3.2" fill="#5A6572"/>' +
      '<path d="M26.5 31v17M32 31v17M37.5 31v17" stroke="#A7B3C0" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>'
    ),
    bin_desk: svg(
      '<rect x="18" y="9" width="6.5" height="19" rx="3" fill="#F5C23C"/>' +
      '<rect x="27.5" y="12" width="8" height="16" rx="2" fill="#3B82C4"/>' +
      '<rect x="39.5" y="11" width="5.5" height="17" rx="2.7" fill="#FF8A5B"/>' +
      '<rect x="9" y="25" width="46" height="30" rx="6.5" fill="#2A9A93"/>' +
      '<rect x="9" y="25" width="46" height="9" rx="4.5" fill="#1F7A75"/>' +
      '<rect x="31" y="25" width="2.4" height="9" fill="#1F7A75"/>' +
      '<rect x="22" y="40" width="20" height="9" rx="4.5" fill="#FFF6E5" opacity=".92"/>' +
      '<circle cx="27.5" cy="44.5" r="1.9" fill="#2A9A93"/><circle cx="32" cy="44.5" r="1.9" fill="#F5C23C"/><circle cx="36.5" cy="44.5" r="1.9" fill="#FF8A5B"/>'
    ),
    bin_closet: svg(
      '<rect x="14" y="7" width="36" height="49" rx="5.5" fill="#E0A92B"/>' +
      '<rect x="14" y="7" width="36" height="10" rx="5" fill="#C68B1E"/>' +
      '<rect x="18" y="20" width="12" height="30" rx="2.6" fill="#F5C23C"/>' +
      '<rect x="34" y="20" width="12" height="30" rx="2.6" fill="#F5C23C"/>' +
      '<rect x="18" y="20" width="12" height="30" rx="2.6" fill="none" stroke="#C68B1E" stroke-width="1.4" opacity=".7"/>' +
      '<rect x="34" y="20" width="12" height="30" rx="2.6" fill="none" stroke="#C68B1E" stroke-width="1.4" opacity=".7"/>' +
      '<circle cx="27.5" cy="36" r="1.9" fill="#7A4B2A"/><circle cx="36.5" cy="36" r="1.9" fill="#7A4B2A"/>' +
      '<rect x="16" y="55" width="5.5" height="5" rx="1.6" fill="#7A4B2A"/><rect x="42.5" y="55" width="5.5" height="5" rx="1.6" fill="#7A4B2A"/>'
    ),
    bin_laundry: svg(
      '<path d="M20 26c0-8 5-14.5 12-14.5S44 18 44 26z" fill="#7ED6C8"/>' +
      '<path d="M26 26c0-5.5 2.8-9.5 6-9.5s6 4 6 9.5z" fill="#FF8A5B"/>' +
      '<path d="M10 26h44l-5.2 26a5 5 0 0 1-5 4.2H20.2a5 5 0 0 1-5-4.2z" fill="#F0A83C"/>' +
      '<path d="M10.5 26h43" stroke="#C68B1E" stroke-width="4.6" stroke-linecap="round"/>' +
      '<path d="M15.5 34.5h33M16.5 42.5h31M18 50.5h28" stroke="#D9932B" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M22 32v5M27 31v5M32 31v5M37 31v5M42 32v5" stroke="#F8C46A" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>'
    )
  };

  /* ── 3. Game data ────────────────────────────────────── */
  var ITEMS = [
    { id: 'book', cat: 'desk' }, { id: 'pen', cat: 'desk' }, { id: 'mug', cat: 'desk' },
    { id: 'remote', cat: 'desk' }, { id: 'clock', cat: 'desk' }, { id: 'teddy', cat: 'desk' },
    { id: 'snack', cat: 'trash' }, { id: 'can', cat: 'trash' }, { id: 'candy', cat: 'trash' }, { id: 'tissue', cat: 'trash' },
    { id: 'coat', cat: 'closet' }, { id: 'cap', cat: 'closet' }, { id: 'scarf', cat: 'closet' },
    { id: 'sock', cat: 'laundry' }, { id: 'towel', cat: 'laundry' }, { id: 'pajamas', cat: 'laundry' }
  ];
  var BIN_IDS = ['trash', 'desk', 'closet', 'laundry'];
  var BIN_COLOR = { trash: '#6B7683', desk: '#2A9A93', closet: '#D99A1E', laundry: '#3B82C4' };
  var BIN_ICON_KEY = { trash: 'bin_trash', desk: 'bin_desk', closet: 'bin_closet', laundry: 'bin_laundry' };
  var binTotal = { trash: 0, desk: 0, closet: 0, laundry: 0 };
  ITEMS.forEach(function (it) { binTotal[it.cat]++; });

  var ROUND_SECONDS = 30;
  var LS_BEST = 'tidy_best_v1';
  var LS_MUTE = 'tidy_muted_v1';
  /* 16 scattered slots (% of board): messy but never overlapping */
  var SLOTS = [
    [15, 15], [39, 12], [63, 16], [86, 14],
    [13, 38], [37, 36], [62, 39], [86, 37],
    [16, 61], [38, 63], [63, 60], [86, 62],
    [14, 85], [37, 83], [62, 86], [86, 84]
  ];
  var ROTS = [-7, 6, -4, 8, 5, -8, 4, -6, -5, 7, -8, 4, 6, -4, 8, -6];

  /* ── 4. DOM refs ─────────────────────────────────────── */
  function $(id) { return document.getElementById(id); }
  var card = $('gameCard'), board = $('board'), itemsLayer = $('items'), fx = $('fx'), fctx = fx.getContext('2d');
  var timeNum = $('timeNum'), timerFill = $('timerFill'), scoreNum = $('scoreNum');
  var comboChip = $('comboChip'), comboVal = $('comboVal');
  var hintBtn = $('hintBtn'), hintNum = $('hintNum'), muteBtn = $('muteBtn');
  var startOverlay = $('startOverlay'), startBtn = $('startBtn'), bestLine = $('bestLine');
  var resultOverlay = $('resultOverlay'), resEyebrow = $('resEyebrow'), resGrade = $('resGrade'), resTitle = $('resTitle');
  var resScore = $('resScore'), resNew = $('resNew'), resChal = $('resChal'), resBonus = $('resBonus');
  var resCount = $('resCount'), resTime = $('resTime'), resCombo = $('resCombo'), resBestLine = $('resBestLine');
  var againBtn = $('againBtn'), shareBtn = $('shareBtn'), copyBtn = $('copyBtn');
  var challengeBanner = $('challengeBanner'), challengeText = $('challengeText');
  var goFlash = $('goFlash'), toastEl = $('toast');
  var bins = {};
  BIN_IDS.forEach(function (id) { bins[id] = card.querySelector('.bin[data-bin="' + id + '"]'); });

  /* ── 5. State ────────────────────────────────────────── */
  var state = {
    phase: 'ready',            // ready | playing | over
    startAt: 0, endAt: 0, timeLeft: ROUND_SECONDS, lastTick: ROUND_SECONDS, rafId: 0,
    score: 0, combo: 0, maxCombo: 0, sorted: 0, remaining: ITEMS.length, mistakes: 0,
    binSorted: { trash: 0, desk: 0, closet: 0, laundry: 0 },
    hintsLeft: 1, selected: null, drag: null, suppressUntil: 0,
    best: null, challengeBest: 0
  };

  /* ── 6. Helpers ──────────────────────────────────────── */
  function fmt(s, map) {
    return s.replace(/\{(\w+)\}/g, function (m, k) { return map[k] != null ? map[k] : m; });
  }
  function commas(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function restartAnim(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }

  /* ── 7. Sound (Web Audio · generated, no asset files) ── */
  var audioCtx = null;
  var muted = false;
  try { muted = localStorage.getItem(LS_MUTE) === '1'; } catch (e) {}

  function ensureAudio() {
    if (muted) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
    } catch (e) { audioCtx = null; }
    return audioCtx;
  }
  function blip(freq, dur, opts) {
    var ctx = ensureAudio();
    if (!ctx) return;
    opts = opts || {};
    try {
      var t0 = ctx.currentTime + (opts.delay || 0);
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      osc.type = opts.type || 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      if (opts.to) osc.frequency.exponentialRampToValueAtTime(Math.max(30, opts.to), t0 + dur);
      var peak = opts.gain != null ? opts.gain : 0.08;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.03);
    } catch (e) {}
  }
  var SFX = {
    select: function () { blip(620, 0.05, { type: 'triangle', gain: 0.05 }); },
    pick: function () { blip(480, 0.045, { type: 'triangle', gain: 0.04 }); },
    pop: function (combo) {
      var step = Math.min(combo - 1, 10);
      var base = 392 * Math.pow(2, step * 0.075);
      blip(base, 0.09, { type: 'sine', gain: 0.10 });
      blip(base * 1.5, 0.14, { type: 'sine', gain: 0.07, delay: 0.055 });
      blip(base * 2, 0.10, { type: 'triangle', gain: 0.025, delay: 0.02 });
    },
    wrong: function () { blip(200, 0.16, { type: 'triangle', gain: 0.09, to: 120 }); },
    go: function () { blip(523, 0.09, { type: 'sine', gain: 0.09 }); blip(784, 0.16, { type: 'sine', gain: 0.09, delay: 0.08 }); },
    tick: function () { blip(1040, 0.03, { type: 'sine', gain: 0.04 }); },
    hint: function () { blip(880, 0.07, { type: 'sine', gain: 0.07 }); blip(1175, 0.14, { type: 'sine', gain: 0.07, delay: 0.07 }); },
    finish: function (great) {
      var notes = great ? [523, 659, 784, 1047, 1319] : [392, 330, 262];
      notes.forEach(function (f, i) {
        blip(f, i === notes.length - 1 ? 0.32 : 0.16, { type: 'sine', gain: 0.09, delay: i * 0.09 });
      });
    }
  };
  function vibrate(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} }

  /* ── 8. Toast ────────────────────────────────────────── */
  var toastTimer = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 1700);
  }

  /* ── 9. FX canvas (particles · floating score · hint arrow) ── */
  var REDUCED = false;
  try { REDUCED = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) {}
  var fxDpr = 1, fxW = 0, fxH = 0;
  function resizeFx() {
    var r = card.getBoundingClientRect();
    if (!r.width || !r.height) return;
    fxDpr = Math.min(window.devicePixelRatio || 1, 2);
    fxW = r.width; fxH = r.height;
    fx.width = Math.round(fxW * fxDpr); fx.height = Math.round(fxH * fxDpr);
    fctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
  }
  function cardPoint(clientX, clientY) {
    var r = card.getBoundingClientRect();
    return { x: clientX - r.left, y: clientY - r.top };
  }
  var parts = [], floats = [], hintPath = null, fxOn = false;

  function kickFx() { if (!fxOn) { fxOn = true; requestAnimationFrame(fxFrame); } }

  function burst(clientX, clientY, color, n) {
    if (REDUCED) return;
    var p0 = cardPoint(clientX, clientY);
    n = n || 12;
    for (var i = 0; i < n; i++) {
      var a = Math.random() * Math.PI * 2;
      var sp = 1.3 + Math.random() * 3.1;
      parts.push({
        x: p0.x, y: p0.y,
        vx: Math.cos(a) * sp * 1.15, vy: Math.sin(a) * sp * 1.15 - 1.15,
        life: 0, max: 32 + Math.random() * 20,
        size: 2.4 + Math.random() * 3.2,
        color: [color, color, '#F5C23C', '#FFFFFF', '#7ED6C8'][Math.floor(Math.random() * 5)],
        shape: Math.random() < 0.35 ? 'star' : (Math.random() < 0.5 ? 'rect' : 'dot'),
        rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.35
      });
    }
    kickFx();
  }

  function floatText(clientX, clientY, text, color) {
    if (REDUCED) return;
    var p0 = cardPoint(clientX, clientY);
    floats.push({ x: p0.x, y: p0.y, text: text, life: 0, max: 60, color: color || '#1E7A75' });
    kickFx();
  }

  function drawStar(cx, cy, R, r, rot) {
    fctx.beginPath();
    for (var k = 0; k < 8; k++) {
      var rad = (k % 2 === 0) ? R : r * 1.2;
      var ang = rot + k * Math.PI / 4;
      var x = cx + Math.cos(ang) * rad, y = cy + Math.sin(ang) * rad;
      if (k === 0) fctx.moveTo(x, y); else fctx.lineTo(x, y);
    }
    fctx.closePath(); fctx.fill();
  }

  function drawHintArrow(p, now) {
    var sx = p.x1, sy = p.y1, ex = p.x2, ey = p.y2;
    var mx = (sx + ex) / 2, my = (sy + ey) / 2;
    var cx = mx - (ey - sy) * 0.16, cy = my + (ex - sx) * 0.16 - 26;
    var left = p.until - now;
    fctx.save();
    fctx.globalAlpha = Math.max(0, Math.min(1, left / 320));
    fctx.strokeStyle = p.color; fctx.lineWidth = 4.5; fctx.lineCap = 'round';
    fctx.setLineDash([9, 8]);
    fctx.lineDashOffset = -(now / 26) % 17;
    fctx.beginPath(); fctx.moveTo(sx, sy); fctx.quadraticCurveTo(cx, cy, ex, ey); fctx.stroke();
    fctx.setLineDash([]);
    var ang = Math.atan2(ey - cy, ex - cx);
    fctx.fillStyle = p.color;
    fctx.beginPath();
    fctx.moveTo(ex, ey);
    fctx.lineTo(ex - Math.cos(ang - 0.5) * 14, ey - Math.sin(ang - 0.5) * 14);
    fctx.lineTo(ex - Math.cos(ang + 0.5) * 14, ey - Math.sin(ang + 0.5) * 14);
    fctx.closePath(); fctx.fill();
    fctx.restore();
  }

  function fxFrame() {
    if (!fxW || !fxH) resizeFx();
    fctx.clearRect(0, 0, fxW, fxH);
    var alive = false;
    var i, p;
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i];
      p.life++;
      p.vy += 0.14; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx; p.y += p.vy; p.rot += p.vr;
      var t = p.life / p.max;
      if (t >= 1) { parts.splice(i, 1); continue; }
      alive = true;
      fctx.globalAlpha = t < 0.7 ? 1 : (1 - t) / 0.3;
      fctx.fillStyle = p.color;
      if (p.shape === 'star') drawStar(p.x, p.y, p.size * 1.8, p.size * 0.72, p.rot);
      else if (p.shape === 'rect') {
        fctx.save(); fctx.translate(p.x, p.y); fctx.rotate(p.rot);
        fctx.fillRect(-p.size, -p.size * 0.55, p.size * 2, p.size * 1.1); fctx.restore();
      } else {
        fctx.beginPath(); fctx.arc(p.x, p.y, p.size, 0, 6.2832); fctx.fill();
      }
    }
    var f;
    for (i = floats.length - 1; i >= 0; i--) {
      f = floats[i]; f.life++;
      if (f.life >= f.max) { floats.splice(i, 1); continue; }
      alive = true;
      var ft = f.life / f.max;
      var fy = f.y - 40 * (1 - Math.pow(1 - ft, 2));
      fctx.globalAlpha = ft < 0.75 ? 1 : (1 - ft) / 0.25;
      fctx.font = '900 17px "Pretendard Variable", Pretendard, "Hiragino Sans", "Noto Sans JP", sans-serif';
      fctx.textAlign = 'center'; fctx.textBaseline = 'middle';
      fctx.lineWidth = 4.5; fctx.strokeStyle = 'rgba(255,253,248,.94)';
      fctx.strokeText(f.text, f.x, fy);
      fctx.fillStyle = f.color;
      fctx.fillText(f.text, f.x, fy);
    }
    if (hintPath) {
      var now = performance.now();
      if (now > hintPath.until) { hintPath = null; }
      else { alive = true; drawHintArrow(hintPath, now); }
    }
    fctx.globalAlpha = 1;
    if (alive) requestAnimationFrame(fxFrame);
    else { fxOn = false; fctx.clearRect(0, 0, fxW, fxH); }
  }

  /* ── 10. HUD ─────────────────────────────────────────── */
  function updateScore(pop) {
    scoreNum.textContent = commas(state.score);
    if (pop) restartAnim(scoreNum, 'pop');
  }
  function updateCombo(pop) {
    comboVal.textContent = 'x' + state.combo;
    comboChip.classList.toggle('zero', state.combo === 0);
    if (pop) restartAnim(comboChip, 'pop');
  }
  function setBinCount(id) {
    var c = bins[id].querySelector('.bin-count');
    if (c) c.textContent = state.binSorted[id] + '/' + binTotal[id];
  }

  /* ── 11. Round build ─────────────────────────────────── */
  function applySlot(el) {
    var s = el._slot;
    el.style.cssText = '';
    el.style.left = s.x + '%';
    el.style.top = s.y + '%';
    el.style.zIndex = String(s.z);
    el.style.setProperty('--rot', s.rot + 'deg');
  }

  function buildRound() {
    itemsLayer.innerHTML = '';
    state.selected = null; state.drag = null;
    state.binSorted = { trash: 0, desk: 0, closet: 0, laundry: 0 };
    BIN_IDS.forEach(function (b) {
      bins[b].classList.remove('over', 'drop', 'wrong', 'hint-bin');
      setBinCount(b);
    });
    hintPath = null;
    var order = shuffle(ITEMS.slice());
    order.forEach(function (it, i) {
      var el = document.createElement('button');
      el.type = 'button';
      el.className = 'item';
      el.dataset.id = it.id;
      el.dataset.cat = it.cat;
      var slot = SLOTS[i];
      var x = slot[0] + (Math.random() * 2 - 1) * 1.3;
      var y = slot[1] + (Math.random() * 2 - 1) * 0.8;
      var rot = ROTS[i] + (Math.random() * 2 - 1) * 2.5;
      el._slot = { x: +x.toFixed(2), y: +y.toFixed(2), rot: +rot.toFixed(1), z: 1 + (i % 3) };
      applySlot(el);
      el.innerHTML = '<span class="art">' + ART[it.id] + '</span><span class="lbl">' + T.items[it.id] + '</span>';
      el.setAttribute('aria-label', T.items[it.id]);
      el.setAttribute('aria-pressed', 'false');
      el.addEventListener('pointerdown', onItemDown);
      el.addEventListener('pointermove', onItemMove);
      el.addEventListener('pointerup', onItemUp);
      el.addEventListener('pointercancel', onItemCancel);
      el.addEventListener('click', onItemClick);
      itemsLayer.appendChild(el);
    });
    state.remaining = ITEMS.length; state.sorted = 0;
    state.combo = 0; state.maxCombo = 0; state.score = 0; state.mistakes = 0;
  }

  /* ── 12. Selection (tap mode) ────────────────────────── */
  function deselect() {
    if (state.selected) {
      state.selected.classList.remove('selected');
      state.selected.setAttribute('aria-pressed', 'false');
      state.selected = null;
    }
  }
  function toggleSelect(el) {
    if (state.selected === el) { deselect(); SFX.select(); return; }
    deselect();
    state.selected = el;
    el.classList.add('selected');
    el.setAttribute('aria-pressed', 'true');
    SFX.select(); vibrate(6);
  }

  /* ── 13. Pointer drag / tap on items ─────────────────── */
  function onItemDown(e) {
    if (state.phase !== 'playing') return;
    var el = e.currentTarget;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    var r = el.getBoundingClientRect();
    state.drag = {
      el: el, id: e.pointerId, pointerType: e.pointerType,
      startX: e.clientX, startY: e.clientY, moved: false, hover: null,
      rect: { left: r.left, top: r.top, width: r.width, height: r.height }
    };
    el.classList.add('pressing');
    try { el.setPointerCapture(e.pointerId); } catch (err) {}
  }

  function startDragVisual(d) {
    var el = d.el, r = d.rect;
    if (state.selected) deselect();
    el.classList.remove('pressing');
    el.classList.add('dragging');
    el.style.left = r.left + 'px';
    el.style.top = r.top + 'px';
    el.style.width = r.width + 'px';
    el.style.height = r.height + 'px';
    el.style.transform = 'translate(0px,0px) scale(1.08)';
    el.style.transition = 'none';
    SFX.pick(); vibrate(5);
  }

  function updateHoverBin(x, y, d) {
    var found = null, bestDist = 1e9;
    for (var i = 0; i < BIN_IDS.length; i++) {
      var b = bins[BIN_IDS[i]];
      var r = b.getBoundingClientRect();
      if (x >= r.left - 6 && x <= r.right + 6 && y >= r.top - 10 && y <= r.bottom + 10) {
        var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        var dist = (x - cx) * (x - cx) + (y - cy) * (y - cy);
        if (dist < bestDist) { bestDist = dist; found = b; }
      }
    }
    if (d.hover !== found) {
      if (d.hover) d.hover.classList.remove('over');
      if (found) found.classList.add('over');
      d.hover = found;
    }
  }

  function onItemMove(e) {
    var d = state.drag;
    if (!d || e.pointerId !== d.id) return;
    var dx = e.clientX - d.startX, dy = e.clientY - d.startY;
    if (!d.moved) {
      if (dx * dx + dy * dy < 49) return;
      d.moved = true;
      startDragVisual(d);
    }
    if (e.cancelable) e.preventDefault();
    var lift = d.pointerType === 'touch' ? 12 : 0;
    d.el.style.transform = 'translate(' + dx + 'px,' + (dy - lift) + 'px) scale(1.16)';
    updateHoverBin(e.clientX, e.clientY, d);
  }

  function onItemUp(e) {
    var d = state.drag;
    if (!d || e.pointerId !== d.id) return;
    state.drag = null;
    var el = d.el;
    try { el.releasePointerCapture(e.pointerId); } catch (err) {}
    el.classList.remove('pressing');
    if (!d.moved) return;                 // plain tap → the click event selects the item
    state.suppressUntil = performance.now() + 400;
    updateHoverBin(e.clientX, e.clientY, d);
    var bin = d.hover;
    if (bin) bin.classList.remove('over');
    if (bin) attemptSort(el, bin, d);
    else restoreItem(el);
  }

  function onItemCancel(e) {
    var d = state.drag;
    if (!d || e.pointerId !== d.id) return;
    state.drag = null;
    try { d.el.releasePointerCapture(e.pointerId); } catch (err) {}
    d.el.classList.remove('pressing');
    if (d.hover) { d.hover.classList.remove('over'); d.hover = null; }
    if (d.moved) restoreItem(d.el);
  }

  function onItemClick(e) {
    if (state.phase !== 'playing') return;
    if (performance.now() < state.suppressUntil) return;
    if (state.drag) return;
    toggleSelect(e.currentTarget);
  }

  /* ── 14. Sorting logic ───────────────────────────────── */
  function restoreItem(el) {
    el.style.transition = 'transform .26s cubic-bezier(.3,1.35,.6,1)';
    void el.offsetWidth;
    el.style.transform = 'translate(0px,0px)';
    setTimeout(function () {
      if (!el.classList.contains('dragging')) return;
      el.classList.remove('dragging');
      applySlot(el);
    }, 270);
  }

  function flyToBin(el, bin, d) {
    var origin;
    if (d) {
      origin = d.rect;
    } else {
      var cr = el.getBoundingClientRect();
      origin = { left: cr.left, top: cr.top, width: cr.width, height: cr.height };
      el.classList.add('dragging');
      el.style.left = origin.left + 'px';
      el.style.top = origin.top + 'px';
      el.style.width = origin.width + 'px';
      el.style.height = origin.height + 'px';
      el.style.transform = 'translate(0px,0px)';
    }
    var br = bin.getBoundingClientRect();
    var tx = (br.left + br.width / 2) - (origin.left + origin.width / 2);
    var ty = (br.top + br.height * 0.42) - (origin.top + origin.height / 2);
    el.classList.add('fly');
    el.style.transition = 'transform .3s cubic-bezier(.5,0,.75,.45), opacity .3s ease';
    void el.offsetWidth;
    el.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(.16) rotate(' + (tx > 0 ? 18 : -18) + 'deg)';
    el.style.opacity = '0';
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 340);
  }

  function clearHintFor(el) {
    if (el) el.classList.remove('hint-target');
    if (hintPath && hintPath.el === el) hintPath = null;
  }

  function attemptSort(el, bin, d) {
    if (state.phase !== 'playing') { if (d) restoreItem(el); return; }
    var cat = el.dataset.cat, targetId = bin.dataset.bin, itemId = el.dataset.id;
    var br = bin.getBoundingClientRect();
    var bcx = br.left + br.width / 2, bcy = br.top + br.height / 2;
    var wrong = cat !== targetId;

    if (!wrong) {
      state.combo++;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;
      var bonus = Math.min(state.combo - 1, 10) * 20;
      var pts = 100 + bonus;
      state.score += pts;
      state.sorted++;
      state.remaining--;
      state.binSorted[targetId]++;
      updateScore(true);
      updateCombo(true);
      setBinCount(targetId);
      restartAnim(bin, 'drop');
      setTimeout(function () { bin.classList.remove('drop'); }, 440);
      clearHintFor(el);
      bins[targetId].classList.remove('hint-bin');
      flyToBin(el, bin, d);
      burst(bcx, bcy, BIN_COLOR[targetId], state.combo >= 4 ? 16 : 12);
      floatText(bcx, bcy - 10, '+' + pts + (state.combo >= 3 ? '  x' + state.combo : ''), '#1E7A75');
      SFX.pop(state.combo);
      vibrate(state.combo >= 5 ? [12, 22, 12] : 14);
      if (state.remaining === 0) setTimeout(function () { finish(true); }, 430);
    } else {
      state.combo = 0;
      state.mistakes++;
      updateCombo(false);
      restartAnim(bin, 'wrong');
      setTimeout(function () { bin.classList.remove('wrong'); }, 460);
      toast(fmt(T.wrong, { item: T.items[itemId], bin: T.bins[cat] }));
      SFX.wrong(); vibrate([12, 40, 12]);
      if (d) restoreItem(el);
      else { restartAnim(el, 'shake'); setTimeout(function () { el.classList.remove('shake'); }, 380); }
    }
  }

  /* ── 15. Hint (once per round) ───────────────────────── */
  if (hintBtn) {
    hintBtn.addEventListener('click', function () {
      if (state.phase !== 'playing' || state.hintsLeft <= 0) return;
      var els = Array.prototype.slice.call(itemsLayer.querySelectorAll('.item:not(.dragging):not(.fly)'));
      if (!els.length) return;
      var el = els[Math.floor(Math.random() * els.length)];
      var bin = bins[el.dataset.cat];
      state.hintsLeft--;
      hintNum.textContent = '0';
      hintBtn.disabled = true;
      Array.prototype.forEach.call(itemsLayer.querySelectorAll('.hint-target'), function (n) { n.classList.remove('hint-target'); });
      BIN_IDS.forEach(function (b) { bins[b].classList.remove('hint-bin'); });
      el.classList.add('hint-target');
      bin.classList.add('hint-bin');
      var er = el.getBoundingClientRect(), bt = bin.getBoundingClientRect();
      var p1 = cardPoint(er.left + er.width / 2, er.top + er.height / 2);
      var p2 = cardPoint(bt.left + bt.width / 2, bt.top + 6);
      hintPath = { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, color: BIN_COLOR[el.dataset.cat], until: performance.now() + 2000, el: el };
      kickFx();
      SFX.hint();
      setTimeout(function () {
        el.classList.remove('hint-target');
        bin.classList.remove('hint-bin');
      }, 2000);
    });
  }

  /* ── 16. Bin click (tap-mode drop) ───────────────────── */
  BIN_IDS.forEach(function (id) {
    var b = bins[id];
    var art = b.querySelector('.bin-art');
    if (art) art.innerHTML = ART[BIN_ICON_KEY[id]];
    b.addEventListener('click', function () {
      if (state.phase !== 'playing') return;
      var el = state.selected;
      if (!el) {
        restartAnim(b, 'wrong');
        setTimeout(function () { b.classList.remove('wrong'); }, 420);
        toast(T.selectHint);
        return;
      }
      deselect();
      attemptSort(el, b, null);
    });
  });

  /* ── 17. Timer & round flow ──────────────────────────── */
  function startRound() {
    ensureAudio();
    startOverlay.hidden = true;
    resultOverlay.hidden = true;
    card.classList.remove('warn', 'urgent');
    buildRound();
    updateScore(false);
    updateCombo(false);
    timeNum.textContent = ROUND_SECONDS.toFixed(1);
    timerFill.style.width = '100%';
    state.hintsLeft = 1;
    hintBtn.disabled = false;
    hintNum.textContent = '1';
    state.phase = 'playing';
    state.startAt = performance.now();
    state.endAt = state.startAt + ROUND_SECONDS * 1000;
    state.lastTick = ROUND_SECONDS;
    goFlash.textContent = T.go;
    restartAnim(goFlash, 'show');
    SFX.go(); vibrate(10);
    cancelAnimationFrame(state.rafId);
    state.rafId = requestAnimationFrame(tick);
  }

  function tick(now) {
    if (state.phase !== 'playing') return;
    var remain = Math.max(0, state.endAt - now);
    var sec = remain / 1000;
    state.timeLeft = sec;
    timeNum.textContent = sec.toFixed(1);
    timerFill.style.width = (sec / ROUND_SECONDS * 100).toFixed(2) + '%';
    if (sec <= 10) card.classList.add('warn');
    if (sec <= 5) {
      card.classList.add('urgent');
      var whole = Math.ceil(sec);
      if (whole < state.lastTick) {
        state.lastTick = whole;
        if (whole > 0) SFX.tick();
      }
    }
    if (remain <= 0) { finish(false); return; }
    state.rafId = requestAnimationFrame(tick);
  }

  function loadBest() {
    try {
      var o = JSON.parse(localStorage.getItem(LS_BEST) || 'null');
      if (o && typeof o.score === 'number' && isFinite(o.score)) return o;
    } catch (e) {}
    return null;
  }
  function saveBest(b) {
    try { localStorage.setItem(LS_BEST, JSON.stringify(b)); } catch (e) {}
  }
  function renderBestLine() {
    if (state.best) {
      bestLine.innerHTML = fmt(T.bestLine, { n: '<b>' + commas(state.best.score) + '</b>', g: state.best.grade || 'A' });
    } else {
      bestLine.textContent = T.bestNone;
    }
  }

  function celebration() {
    if (REDUCED) return;
    var br = board.getBoundingClientRect();
    if (!br.width) return;
    var cx = br.left + br.width / 2, cy = br.top + br.height * 0.46;
    burst(cx, cy, '#F5C23C', 26);
    setTimeout(function () { burst(br.left + br.width * 0.24, cy - 16, '#2A9A93', 16); }, 130);
    setTimeout(function () { burst(br.left + br.width * 0.76, cy - 16, '#FF5A3C', 16); }, 260);
  }

  function finish(cleared) {
    if (state.phase !== 'playing') return;
    state.phase = 'over';
    cancelAnimationFrame(state.rafId);
    state.drag = null;
    deselect();
    hintPath = null;
    BIN_IDS.forEach(function (b) { bins[b].classList.remove('over', 'hint-bin'); });
    Array.prototype.forEach.call(itemsLayer.querySelectorAll('.hint-target'), function (n) { n.classList.remove('hint-target'); });
    card.classList.remove('warn', 'urgent');

    var now = performance.now();
    var remain = cleared ? Math.max(0, (state.endAt - now) / 1000) : 0;
    var used = cleared ? Math.min(ROUND_SECONDS, ROUND_SECONDS - remain) : ROUND_SECONDS;
    var timeBonus = cleared ? Math.round(remain * 40) : 0;
    state.score += timeBonus;
    var grade = (cleared && remain >= 8) ? 'S' : ((cleared || state.sorted >= 12) ? 'A' : 'B');

    var prevBest = state.best;
    var isNew = state.score > 0 && (!prevBest || state.score > prevBest.score);
    if (isNew) {
      state.best = { score: state.score, grade: grade };
      saveBest(state.best);
    }

    resEyebrow.textContent = cleared ? T.clearEyebrow : T.timeEyebrow;
    resGrade.textContent = grade;
    resGrade.setAttribute('data-grade', grade);
    resTitle.textContent = T.gradeTitles[grade];
    resScore.textContent = commas(state.score);
    resCount.textContent = state.sorted + '/' + ITEMS.length;
    resTime.textContent = used.toFixed(1) + T.secUnit;
    resCombo.textContent = 'x' + state.maxCombo;
    resNew.hidden = !isNew;
    if (isNew) resNew.textContent = prevBest ? T.newRecord : T.firstRecord;
    resChal.hidden = !(state.challengeBest > 0 && state.score > state.challengeBest);
    if (!resChal.hidden) resChal.textContent = T.challengeBeaten;
    resBonus.hidden = !(timeBonus > 0);
    if (timeBonus > 0) resBonus.textContent = fmt(T.timeBonus, { n: commas(timeBonus) });
    resBestLine.textContent = state.best ? fmt(T.bestLine, { n: commas(state.best.score), g: state.best.grade || 'A' }) : '';

    resultOverlay.hidden = false;
    restartAnim(resGrade, 'pop');
    SFX.finish(grade === 'S' || grade === 'A');
    vibrate(grade === 'S' ? [18, 40, 18, 40, 30] : 20);
    if (cleared) celebration();
    try { againBtn.focus({ preventScroll: true }); } catch (e) {}
  }

  /* ── 18. Mute toggle ─────────────────────────────────── */
  function applyMute() {
    muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    muteBtn.setAttribute('aria-label', muted ? T.muteOn : T.muteOff);
    muteBtn.title = muted ? T.muteOn : T.muteOff;
  }
  muteBtn.addEventListener('click', function () {
    muted = !muted;
    try { localStorage.setItem(LS_MUTE, muted ? '1' : '0'); } catch (e) {}
    applyMute();
    if (!muted) { ensureAudio(); SFX.select(); }
  });

  /* ── 19. Share / copy challenge link (?best=score) ───── */
  function shareUrl(score) {
    return location.origin + location.pathname + '?best=' + score;
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }
  function copyText(text) {
    return new Promise(function (resolve) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () { resolve(true); }, function () { resolve(fallbackCopy(text)); });
          return;
        }
      } catch (e) {}
      resolve(fallbackCopy(text));
    });
  }
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var url = shareUrl(state.score);
      copyText(url).then(function (ok) {
        toast(ok ? T.copied : url);
        SFX.select();
      });
    });
  }
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      var url = shareUrl(state.score);
      var text = fmt(T.shareText, { n: commas(state.score) });
      if (navigator.share) {
        try {
          navigator.share({ title: T.shareTitle, text: text, url: url }).then(function () {}, function () {});
          return;
        } catch (e) {}
      }
      copyText(text + ' ' + url).then(function (ok) {
        toast(ok ? T.copied : url);
        SFX.select();
      });
    });
  }

  /* ── 20. Init ────────────────────────────────────────── */
  function readChallenge() {
    try {
      var sp = new URLSearchParams(location.search);
      var v = parseInt(sp.get('best'), 10);
      if (isFinite(v) && v > 0) return Math.min(v, 999999);
    } catch (e) {}
    return 0;
  }

  function init() {
    state.best = loadBest();
    state.challengeBest = readChallenge();
    if (state.challengeBest > 0) {
      challengeText.textContent = fmt(T.challengeBanner, { n: commas(state.challengeBest) });
      challengeBanner.hidden = false;
    }
    buildRound();
    updateScore(false);
    updateCombo(false);
    timeNum.textContent = ROUND_SECONDS.toFixed(1);
    timerFill.style.width = '100%';
    renderBestLine();
    applyMute();
    resizeFx();
    window.addEventListener('resize', resizeFx);
    window.addEventListener('orientationchange', function () { setTimeout(resizeFx, 120); });
    board.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    if (startBtn) startBtn.addEventListener('click', startRound);
    if (againBtn) againBtn.addEventListener('click', startRound);
    card.classList.remove('warn', 'urgent');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/*
 * AzLabs — 앱 카탈로그 데이터
 * 새 앱을 추가할 때는 아래 배열에 객체 하나를 추가하면 카드·필터·상세 모달이 자동으로 반영됩니다.
 *  - slug:   딥링크 보조 별칭(영문 슬러그). 정식 딥링크는 id 사용: https://azlabsapp.com/?app=<id> (예: ?app=zombie) — slug·영문/한글 이름도 함께 매칭됩니다
 *  - trackId: (선택) /go/ 추적과 캠페인 ct 토큰에 쓰는 앱 키. 없으면 id 사용
 *             예: 치우개(ssakjeongri) → trackId: 'chiugae' (ct = <채널>_chiugae)
 *  - status: 'live' (App Store 출시) | 'soon' (출시 예정)
 *  - cat:    'game' (게임·전략) | 'arcade' (퍼즐·아케이드) | 'util' (유틸리티·생산성)
 *  - store:  출시 앱은 국가별 App Store URL, 출시 예정 앱은 빈 문자열("")로 두면 "출시 준비 중"으로 표시됩니다.
 *  - feature: 피처 그래픽이 없으면 null (아이콘 + 그라데이션 커버로 표시)
 *  - version: App Store 최신 버전 (itunes.apple.com/lookup?country=kr 실측, 2027-01-01)
 *  - price:   App Store 표시 가격 { ko, en } (KR ₩ / US $, 2027-01-01 실측)
 *  - badge:   평점 배지 '★ 4.7 (리뷰 수)' — 리뷰가 없으면 null (2027-01-01 실측)
 */
window.AZ_APPS = [
  /* ───────────────────────── App Store 출시 ───────────────────────── */
  {
    id: 'zombie',
    slug: 'zombie-commando',
    status: 'live',
    cat: 'game',
    name: { ko: '좀비특공대', en: 'Zombie Commando' },
    sub: { ko: 'Zombie Commando', en: '좀비특공대' },
    tagline: {
      ko: '끝없이 몰려오는 좀비를 10종 무기 진화와 5명의 영웅으로 막아내는 2D 탑뷰 서바이벌',
      en: 'Hold the line against endless zombie hordes with 10 evolving weapons and 5 heroes'
    },
    genre: { ko: '액션 · 서바이벌', en: 'Action · Survival' },
    accent: '#FF5A3C',
    accent2: '#FFB020',
    icon: 'assets/icons/zombie.png',
    feature: null,
    shots: ['assets/screens/zombie-1.jpg', 'assets/screens/zombie-2.jpg', 'assets/screens/zombie-3.jpg'],
    desc: {
      ko: '좀비특공대는 2D 탑뷰 무한 서바이벌 & 디펜스 게임입니다. 4개 챕터와 무한 모드에서 무기를 진화시키고, 영웅의 궁극기로 방어 신호기를 지켜내세요. 콤보와 피버 모드로 연속 처치할수록 공격력과 치명타, 이동 속도가 치솟습니다.',
      en: 'Zombie Commando is a 2D top-down endless survival and defense game. Fight through 4 chapters and an endless mode, evolve your weapons, and hold the beacon with each hero’s ultimate. Chain kills into combo and fever mode to boost attack, crit chance and movement speed.'
    },
    bullets: {
      ko: [
        '4개 챕터 캠페인 + 무한 모드',
        '10종 무기 · 10종 진화 (무기 Lv.5 + 패시브 1:1)',
        '레온·마야·볼트·람보·노바 — 5명의 영웅, 각자 고유 궁극기',
        '방어 신호기 7초 방어 성공 시 보석·골드·포탑·보급 상자 획득',
        '6슬롯 장비 · 가챠 · 3:1 일괄 합성, 에픽 등급 보장',
        '콤보·피버 모드, 일일 순찰·미션, 7일 출석 보상'
      ],
      en: [
        '4-chapter campaign plus Endless mode',
        '10 weapons with 10 evolutions (weapon Lv.5 + passive 1:1)',
        '5 heroes — Leon, Maya, Volt, Rambo, Nova — each with a unique ultimate',
        'Defend the beacon for 7 seconds to earn gems, gold, turrets and supply crates',
        '6-slot gear, gacha and 3:1 batch fusion with epic guarantee',
        'Combo & Fever mode, daily patrols and missions, 7-day login rewards'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6847444009',
      en: 'https://apps.apple.com/us/app/id6847444009'
    },
    version: '1.0.1',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },
  {
    id: 'roguearcher',
    slug: 'rogue-archer',
    status: 'live',
    cat: 'game',
    name: { ko: '로그아처', en: 'Rogue Archer' },
    sub: { ko: '원터치 로그라이크 아처 RPG', en: '원터치 로그라이크 아처 RPG' },
    tagline: {
      ko: '드래그로 이동, 손을 떼면 자동 사격 — 원터치 무빙샷 로그라이크 아처 RPG',
      en: 'Drag to move, release to auto-fire — a one-touch move-and-shoot roguelike archer RPG'
    },
    genre: { ko: '액션 · 로그라이크 RPG', en: 'Action · Roguelike RPG' },
    accent: '#8BD450',
    accent2: '#FACC15',
    icon: 'assets/icons/roguearcher.png',
    feature: null,
    shots: ['assets/screens/roguearcher-1.jpg', 'assets/screens/roguearcher-2.jpg', 'assets/screens/roguearcher-3.jpg', 'assets/screens/roguearcher-4.jpg'],
    desc: {
      ko: '로그아처는 원터치 무빙샷 로그라이크 액션 RPG입니다. 화면을 드래그하면 이동하고, 손을 떼면 가장 가까운 적을 자동으로 조준·사격합니다. 5개 테마의 100개 스테이지와 끝없이 강해지는 무한의 탑이 언제든 새로운 도전을 기다립니다.',
      en: 'Rogue Archer is a one-touch move-and-shoot roguelike action RPG. Drag to move; release and your archer automatically aims and fires at the nearest enemy. Five themed chapters, 100 stages and an endlessly scaling Tower of Infinity are always ready for another run.'
    },
    bullets: {
      ko: [
        '5개 챕터 × 20스테이지 = 100스테이지 + 무한의 탑',
        '25종 일반 몬스터와 엘리트 변종, 10종 보스의 10가지 공격 패턴',
        '31가지 스킬(일반·희귀·전설)과 중첩 강화',
        '14종 장비(무기·갑옷·반지·정령) 강화·합성·판매',
        '4명의 영웅과 고유 패시브, 천사·악마·룰렛 이벤트',
        '21개 업적 · 7일 연속 보상 · 일일 출석 보상'
      ],
      en: [
        '5 chapters × 20 stages = 100 stages, plus the Tower of Infinity',
        '25 monster types with elite variants, 10 bosses with 10 attack patterns',
        '31 skills (common, rare, legendary) with stacking upgrades',
        '14 gear types (weapons, armor, rings, spirits) to upgrade, fuse and sell',
        '4 heroes with unique passives, plus angel, demon and roulette events',
        '21 achievements, 7-day streak rewards and daily login rewards'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6839607430',
      en: 'https://apps.apple.com/us/app/id6839607430'
    },
    version: '2.0.5',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },
  {
    id: 'soullog',
    slug: 'soullog',
    status: 'live',
    cat: 'arcade',
    name: { ko: '소울로그', en: 'SoulLog' },
    sub: { ko: 'SoulLog', en: '소울로그' },
    tagline: {
      ko: '탄막을 피하고 무기를 조합하는 로그라이크 액션 RPG — 100% 오프라인',
      en: 'Dodge bullet patterns and combine weapons in a roguelike action RPG — 100% offline'
    },
    genre: { ko: '로그라이크 액션 RPG', en: 'Roguelike Action RPG' },
    accent: '#A855F7',
    accent2: '#F472B6',
    icon: 'assets/icons/soullog.png',
    feature: null,
    shots: ['assets/screens/soullog-1.jpg', 'assets/screens/soullog-2.jpg', 'assets/screens/soullog-3.jpg', 'assets/screens/soullog-4.jpg'],
    desc: {
      ko: '소울로그는 랜덤 생성 던전을 탐험하며 탄막을 피하고 무기를 조합하는 로그라이크 액션 RPG입니다. 100% 오프라인에서도 완전히 플레이할 수 있고, 소울 젬으로 영웅을 해금하고 무기를 연구하며 한 판 한 판 성장합니다.',
      en: 'SoulLog is a roguelike action RPG: explore procedurally generated dungeons, dodge bullet-hell patterns and combine weapons. It plays fully offline, and Soul Gems let you unlock heroes and research new weapons between runs.'
    },
    bullets: {
      ko: [
        '랜덤 생성 던전: 4층, 각 층 8~11개 방이 매번 새로 배치',
        '6종류 적 AI — 돌격형·사수·산탄·저격수·돌진형·폭탄형',
        '원형·나선·부채꼴 보스 패턴과 HP 50% 분노 페이즈',
        '18종 무기 · 8계열(관통·도탄·유도·폭발…) 2슬롯 장착',
        '성기사·암살자·원소술사·공병 — 4명의 영웅과 고유 스킬',
        '축복 16종 시너지, 소울 젬 메타 성장, 도감 자동 등록'
      ],
      en: [
        'Procedural dungeons: 4 floors, 8–11 freshly arranged rooms per floor',
        '6 enemy AI types — chargers, shooters, spread gunners, snipers, dashers and bombers',
        'Circular, spiral and fan-shaped boss patterns with an enrage phase below 50% HP',
        '18 weapons across 8 lines (pierce, ricochet, homing, explosive…) in 2 slots',
        '4 heroes — Paladin, Assassin, Elementalist, Engineer — each with a unique skill',
        '16 blessings with synergies, Soul Gem meta progression and an auto-filling codex'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6842487609',
      en: 'https://apps.apple.com/us/app/id6842487609'
    },
    version: '1.0',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },
  {
    id: 'savingmoney_free',
    slug: 'savingmoney-free',
    trackId: 'savingmoney-free',
    status: 'live',
    cat: 'util',
    name: { ko: '무소비가계부 - 초심플 가계부!', en: 'Saving Money - account book' },
    sub: { ko: 'Saving Money - account book', en: '무소비가계부 - 초심플 가계부!' },
    tagline: {
      ko: '돈 안 쓴 날마다 무가 자라는 달력 가계부 — 오늘 얼마까지 써도 되는지 알려주는 초심플 가계부',
      en: 'A radish grows on every no-spend day — the super-simple budget book that tells you what you can spend today'
    },
    genre: { ko: '가계부 · 금융', en: 'Finance · Budgeting' },
    accent: '#22C55E',
    accent2: '#FDE68A',
    icon: 'assets/icons/savingmoney_free.png',
    feature: null,
    shots: ['assets/screens/savingmoney_free-1.jpg', 'assets/screens/savingmoney_free-2.jpg', 'assets/screens/savingmoney_free-3.jpg', 'assets/screens/savingmoney_free-4.jpg', 'assets/screens/savingmoney_free-5.jpg'],
    desc: {
      ko: '무소비가계부는 오직 무(無)소비를 위해 만든 초심플 가계부입니다. 매월 1일 소비 예산을 정하고, 예산 안에서 쓴 지출만 기록하세요. 오늘 얼마까지 써도 되는지, 남은 잔액과 예산 소진율은 얼마나 되는지, 돈 안 쓴 날에는 무가 하나씩 자라는 달력까지 앱이 알려드립니다.',
      en: 'Saving Money is an ultra-simple household budget book made for one thing: no-spend days. Set a monthly budget on the 1st and just log what you spend within it. The app shows how much you can spend today, what is left of your budget, your burn rate, and grows a radish on the calendar for every day you spend nothing.'
    },
    bullets: {
      ko: [
        '매월 예산만 정하면 오늘 쓸 수 있는 금액과 남은 잔액을 자동 계산',
        '돈 안 쓴 날마다 무가 하나씩 자라는 무(無)소비 달력',
        '금액·카테고리·결제수단(현금·체크카드·신용카드)을 한 화면에서 빠르게 입력',
        '지난달 같은 시기보다 덜 썼는지 바로 비교',
        '카테고리별 비중과 월별 예산 소진율 통계',
        '무료 · 광고 포함 — 광고 없는 유료 버전은 별도 앱',
        'Google·Apple 로그인과 클라우드 백업, 위젯이 포함된 버전부터는 유료 광고제거 버전과 같은 계정을 함께 사용 — 계정을 삭제하면 두 앱의 클라우드 백업이 모두 삭제됩니다'
      ],
      en: [
        'Enter your monthly budget and the app works out what you can spend today and what is left',
        'A no-spend calendar where a radish grows on every day you spend nothing',
        'Log amount, category and payment method (cash, debit, credit) on one screen',
        'See at a glance whether you spent less than this time last month',
        'Category breakdown and monthly budget burn-rate stats',
        'Free with ads — the ad-free edition is a separate paid app',
        'From the version with Google/Apple sign-in, cloud backup and a widget, it shares the same account as the paid ad-free edition — deleting the account deletes the cloud backups of both apps'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id1473729094',
      en: 'https://apps.apple.com/us/app/id1473729094'
    },
    version: '1.4.7',
    price: { ko: '무료', en: 'Free' },
    badge: '★ 4.4 (32)'
  },
  {
    id: 'savingmoney',
    slug: 'no-spend-budget',
    status: 'live',
    cat: 'util',
    name: { ko: '무소비가계부+', en: 'No-Spend Budget+' },
    sub: { ko: 'No-Spend Budget+', en: '무소비가계부+' },
    tagline: {
      ko: '쓰지 않은 하루를 기록하는 가계부 — 예산 안에서 소비 흐름을 한눈에',
      en: 'A budget-first ledger that turns every no-spend day into progress'
    },
    genre: { ko: '가계부 · 금융', en: 'Finance · Budgeting' },
    accent: '#10B981',
    accent2: '#6EE7B7',
    icon: 'assets/icons/savingmoney.png',
    feature: 'assets/feature/savingmoney.jpg',
    shots: ['assets/screens/savingmoney-1.jpg', 'assets/screens/savingmoney-2.jpg', 'assets/screens/savingmoney-3.jpg', 'assets/screens/savingmoney-4.jpg'],
    desc: {
      ko: '무소비가계부+는 일상적인 지출을 간편하게 기록하고 가계 상황을 한눈에 파악하도록 도와주는 가계부 앱입니다. 수입·지출을 입력하면 카테고리별로 자동 정리되고, 월별·연도별 통계와 무지출 캘린더로 소비 습관을 돌아볼 수 있습니다.',
      en: 'No-Spend Budget+ makes everyday spending easy to record and your household finances easy to see at a glance. Income and expenses are sorted by category automatically, with monthly and yearly stats and a no-spend calendar to reflect on your habits.'
    },
    bullets: {
      ko: [
        '손쉬운 수입·지출 입력과 카테고리별 자동 정리',
        '월별·연도별 통계와 소비 습관 리포트',
        '무지출 캘린더로 절약한 날을 한눈에',
        '데이터 백업 및 복원 지원',
        '무료 버전 — 광고가 포함되며, 광고 제거 유료 버전은 별도 앱'
      ],
      en: [
        'Quick income & expense entry with automatic category sorting',
        'Monthly and yearly statistics with spending-habit reports',
        'A no-spend calendar that highlights every day you saved',
        'Data backup and restore',
        'Free edition with ads — the ad-free paid edition is a separate app'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6841354800',
      en: 'https://apps.apple.com/us/app/id6841354800'
    },
    version: '1.0',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },
  {
    id: 'savingmoney_ads',
    slug: 'saving-money',
    trackId: 'savingmoney-pro',
    status: 'live',
    cat: 'util',
    name: { ko: '무소비가계부 (광고제거)', en: 'Saving Money (Remove Ads)' },
    sub: { ko: 'Saving Money', en: '무소비가계부 (광고제거)' },
    tagline: {
      ko: '광고 없이 평생 쓰는 유료 버전 — 무(無)소비 챌린지 달력과 iCloud 백업으로 예산을 지키는 초심플 가계부',
      en: 'The ad-free, one-time-purchase edition — a no-spend challenge calendar and iCloud backup in one ultra-simple budget book'
    },
    genre: { ko: '가계부 · 금융', en: 'Finance · Budgeting' },
    accent: '#2DD4BF',
    accent2: '#99F6E4',
    icon: 'assets/icons/savingmoney_ads.png',
    feature: null,
    shots: ['assets/screens/savingmoney_ads-1.jpg', 'assets/screens/savingmoney_ads-2.jpg', 'assets/screens/savingmoney_ads-3.jpg', 'assets/screens/savingmoney_ads-4.jpg', 'assets/screens/savingmoney_ads-5.jpg'],
    desc: {
      ko: '매월 1일 소비 예산을 정하고, 예산 안에서 쓰는 지출만 기록하세요. 나머지는 앱이 알려줍니다 — 남은 예산, 예산 소진율, 그리고 지름신이 강림하지 않은 ‘무소비의 날’. 광고가 없어 더 편리하고, iCloud 백업으로 아이폰을 바꿔도 기록이 이어집니다. 한 번 결제 ₩7,700, 구독 없이 평생 쓰고 가족 공유도 지원합니다.',
      en: 'Set a monthly budget on the 1st, then just log what you spend within it. The app does the rest — remaining balance, budget burn rate and your no-spend days. No ads, plus iCloud backup so your records follow you to a new iPhone. A one-time purchase (₩7,700 / $4.99) with no subscription and Family Sharing support.'
    },
    bullets: {
      ko: [
        '광고 없는 쾌적한 사용 환경',
        'iCloud 백업 — 기기를 바꿔도 기록 유지',
        '지출 없는 날을 모으는 무(無)소비 챌린지와 달력',
        '카테고리 터치 한 번으로 3초 만에 지출 입력',
        '40+ 아이콘으로 커스텀 카테고리 · 월별 소비 통계',
        '한 번 결제 ₩7,700 · 구독 없음 · 가족 공유 지원',
        'Google·Apple 로그인과 클라우드 백업, 위젯이 포함된 버전부터는 무료 버전과 같은 계정을 함께 사용 — 계정을 삭제하면 두 앱의 클라우드 백업이 모두 삭제됩니다'
      ],
      en: [
        'A clean experience with no ads',
        'iCloud backup — your records carry over to a new device',
        'A no-spend challenge and calendar that collects your zero-spend days',
        'Log an expense in 3 seconds with one category tap',
        '40+ icons for custom categories and monthly spending stats',
        'One-time purchase (₩7,700 / $4.99) — no subscription, Family Sharing supported',
        'From the version with Google/Apple sign-in, cloud backup and a widget, it shares the same account as the free edition — deleting the account deletes the cloud backups of both apps'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id1670071216',
      en: 'https://apps.apple.com/us/app/id1670071216'
    },
    version: '1.0.7',
    price: { ko: '₩7,700', en: '$4.99' },
    badge: '★ 4.7 (9)'
  },
  {
    id: 'locknote',
    slug: 'locknote',
    status: 'live',
    cat: 'util',
    name: { ko: '락노트', en: 'LockNote' },
    sub: { ko: 'LockNote', en: '락노트' },
    tagline: {
      ko: 'AES‑256‑GCM 암호화와 E2E 동기화로 안전하게 지키는 메모·할 일·노트북',
      en: 'Notes, to-dos and notebooks protected by AES-256-GCM encryption and E2E sync'
    },
    genre: { ko: '메모 · 생산성', en: 'Notes · Productivity' },
    accent: '#6C7BFF',
    accent2: '#A5B4FC',
    icon: 'assets/icons/locknote.png',
    feature: null,
    shots: ['assets/screens/locknote-1.jpg', 'assets/screens/locknote-2.jpg', 'assets/screens/locknote-3.jpg'],
    desc: {
      ko: '락노트는 로컬 AES‑256‑GCM 암호화와 종단간(E2E) 동기화를 지원하는 메모·할 일·노트북 오거나이저입니다. 암호화 키는 기기의 키체인에 보관되고, 서버에는 암호문만 저장되므로 개발자조차 내용을 볼 수 없습니다. 중요한 아이디어와 업무를 안전하게 기록하세요.',
      en: 'LockNote is a notes, to-do and notebook organizer with local AES-256-GCM encryption and end-to-end sync. Keys stay in the device keychain, and only ciphertext is stored on the server — not even the developer can read your notes. Keep important ideas and work safely.'
    },
    bullets: {
      ko: [
        'AES‑256‑GCM 로컬 암호화 — 키는 iOS 키체인·Android Keystore에 보관',
        'Face ID·지문·기기 비밀번호 앱 잠금',
        '실시간 E2E 동기화 — 서버에는 암호문만 저장',
        '홈 대시보드: 빠른 메모, 오늘 할 일, 고정·최근·주간 기록',
        '마크다운 읽기·편집, #해시태그 자동 인식, 태그·본문 검색',
        '체크리스트 드래그 정렬·진행률, 다크 모드·9색 팔레트, 회의록·플래너 템플릿',
        '구독: 월간 ₩2,900 / 연간 ₩19,000 / 평생권 ₩39,000 (앱 내 결제)'
      ],
      en: [
        'Local AES-256-GCM encryption — keys kept in the iOS Keychain / Android Keystore',
        'App lock with Face ID, fingerprint or device passcode',
        'Real-time end-to-end sync — only ciphertext is stored on the server',
        'Home dashboard: quick notes, today’s to-dos, pinned, recent and weekly notes',
        'Markdown reading and editing, automatic #hashtags, tag and full-text search',
        'Drag-to-sort checklists with progress, dark mode with 9 palettes, meeting and planner templates',
        'Subscription: ₩2,900 monthly / ₩19,000 yearly / ₩39,000 lifetime (in-app)'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6847136381',
      en: 'https://apps.apple.com/us/app/id6847136381'
    },
    review: {
      source: 'Dreamboat',
      url: 'https://dreamboat.kr/discover/locknote-encrypted-memo-todo-app',
      title: {
        ko: '「Face ID로 잠그는 아이폰 암호화 메모 앱」',
        en: '“Face ID로 잠그는 아이폰 암호화 메모 앱”'
      },
      cta: { ko: '리뷰 읽기', en: 'Read the review' }
    },
    version: '2.2.1',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },
  {
    id: 'mintswipe',
    slug: 'mintswipe',
    trackId: 'mintswipe',
    status: 'live',
    cat: 'util',
    name: { ko: 'MintSwipe', en: 'MintSwipe' },
    sub: { ko: '스와이프클린 · 사진 정리', en: 'Photo Cleaner' },
    tagline: {
      ko: '좌우 스와이프로 사진첩을 게임처럼 정리하는 스마트 사진 관리 앱',
      en: 'Declutter your camera roll like a game — one swipe at a time'
    },
    genre: { ko: '사진 · 유틸리티', en: 'Photo & Video · Utility' },
    accent: '#38BDF8',
    accent2: '#67E8F9',
    icon: 'assets/icons/mintswipe.png',
    feature: null,
    shots: ['assets/screens/mintswipe-1.jpg', 'assets/screens/mintswipe-2.jpg', 'assets/screens/mintswipe-3.jpg', 'assets/screens/mintswipe-4.jpg'],
    desc: {
      ko: 'MintSwipe(스와이프클린)는 사진첩을 빠르고 간편하게 정리해 주는 스마트 사진 관리 앱입니다. 좌우 스와이프만으로 수천 장의 사진과 스크린샷을 삭제·보관·나중에 보기로 분류하고, 즉시 저장 용량을 회복하세요.',
      en: 'MintSwipe is a smart photo manager that makes cleaning your camera roll fast and fun. Swipe left to delete, right to keep, up for later — sort thousands of photos and screenshots and free up storage on the spot.'
    },
    bullets: {
      ko: [
        '왼쪽 스와이프 삭제 · 오른쪽 스와이프 보관 · 위로 스와이프 나중에 보기',
        '스마트 정리: 스크린샷, 용량 큰 동영상, 유사·중복 사진 자동 탐지',
        '정리 모드: 전체 · 월별 · 최근 30일 · 오늘의 그날 · 랜덤 50장 · 나중에 보기',
        '되돌리기로 이번 세션의 판정을 바로 복구',
        '진행률 링과 연속 정리 일수 표시',
        '전체 화면 확대·줌·동영상 재생 지원'
      ],
      en: [
        'Swipe left to delete, right to keep, up for later',
        'Smart clean: finds screenshots, large videos and similar or duplicate photos',
        'Clean modes: all, by month, last 30 days, this day in history, random 50, later',
        'Undo restores any decision from the current session',
        'Progress ring and consecutive cleanup day streak',
        'Full-screen zoom and video playback'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6840821284',
      en: 'https://apps.apple.com/us/app/id6840821284'
    },
    version: '1.1.1',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },
  {
    id: 'edgeled',
    slug: 'edge-led',
    status: 'live',
    cat: 'util',
    name: { ko: '엣지 LED', en: 'Edge LED' },
    sub: { ko: 'Edge LED', en: '엣지 LED' },
    tagline: {
      ko: '테두리까지 빛나는 LED 전광판 — 콘서트·경기장·클럽·학교에서 꺼내 쓰는 엣지스러운 전광판',
      en: 'An edge-lit LED banner for concerts, stadiums, clubs and classrooms'
    },
    genre: { ko: '유틸리티 · 라이프스타일', en: 'Utilities · Lifestyle' },
    accent: '#22C55E',
    accent2: '#FA9C08',
    icon: 'assets/icons/edgeled.png',
    feature: null,
    shots: ['assets/screens/edgeled-1.jpg', 'assets/screens/edgeled-2.jpg', 'assets/screens/edgeled-3.jpg', 'assets/screens/edgeled-4.jpg', 'assets/screens/edgeled-5.jpg'],
    desc: {
      ko: '엣지 LED는 테두리까지 네온빛으로 빛나는 LED 전광판 앱입니다. 콘서트, 경기장, 클럽, 학교처럼 사람들 사이에서 메시지를 띄우고 싶은 순간에 꺼내 쓰세요. 재생 속도와 폰트 크기·컬러, 배경 영상, 이벤트·애니메이션 효과, 폰트 효과를 내 마음대로 조절할 수 있습니다.',
      en: 'Edge LED is a glowing LED banner app with an edge-lit neon frame. Take it out at concerts, stadiums, clubs or school whenever you want to get a message across. Adjust the play speed, font size and color, background video, event and animation effects, and font effects to make it yours.'
    },
    bullets: {
      ko: [
        '테두리까지 빛나는 엣지스럽고 예쁜 LED 전광판',
        '재생 속도 조절',
        '폰트 크기 조정 · 폰트 컬러 조절',
        '배경 영상 수정 · 이벤트 효과 · 애니메이션 효과',
        '폰트 효과 수정',
        '이모지와 큰 글씨로 메시지 전달',
        '콘서트 · 경기장 · 클럽 · 학교 등 언제 어디서나',
        '무료 · 광고 포함 (광고 없는 유료 버전 별도 제공)'
      ],
      en: [
        'An edgy, pretty LED banner that glows around the edges',
        'Adjust the play speed',
        'Font size and font color controls',
        'Edit the background video, with event and animation effects',
        'Font effects',
        'Big text and emoji to get your message across',
        'For concerts, stadiums, clubs, schools and anywhere else',
        'Free with ads — an ad-free paid edition is available separately'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id1606739964',
      en: 'https://apps.apple.com/us/app/id1606739964'
    },
    version: '1.6.0',
    price: { ko: '무료', en: 'Free' },
    badge: '★ 3.7 (11)'
  },
  {
    id: 'edgeled_ads',
    slug: 'edge-led-remove-ads',
    status: 'live',
    cat: 'util',
    name: { ko: '엣지 LED (광고제거)', en: 'Edge LED (Remove Ads)' },
    sub: { ko: 'Edge LED', en: '엣지 LED (광고제거)' },
    tagline: {
      ko: '광고 없는 유료 버전 — 테두리까지 빛나는 엣지 LED 전광판을 더 깔끔하게',
      en: 'The ad-free paid edition of the edge-lit LED banner'
    },
    genre: { ko: '유틸리티 · 라이프스타일', en: 'Utilities · Lifestyle' },
    accent: '#FA9C08',
    accent2: '#22C55E',
    icon: 'assets/icons/edgeled_ads.png',
    feature: null,
    shots: ['assets/screens/edgeled_ads-1.jpg', 'assets/screens/edgeled_ads-2.jpg', 'assets/screens/edgeled_ads-3.jpg'],
    desc: {
      ko: '엣지 LED (광고제거)는 많은 이용자의 요청으로 출시된 광고 없는 유료 버전입니다. 엣지스럽고 예쁜 LED 전광판을 광고 없이 깔끔하게 사용할 수 있습니다. 재생 속도, 폰트 크기·컬러, 배경 영상, 이벤트·애니메이션 효과, 폰트 효과를 그대로 조절하세요.',
      en: 'Edge LED (Remove Ads) is the ad-free paid edition released at the request of many users. It keeps the same edgy, pretty LED banner, without ads. Adjust the play speed, font size and color, background video, event and animation effects, and font effects just as before.'
    },
    bullets: {
      ko: [
        '광고 없는 유료 버전 — ₩7,700 (App Store 유료 앱)',
        '테두리까지 빛나는 엣지스럽고 예쁜 LED 전광판',
        '재생 속도 조절 · 폰트 크기 · 폰트 컬러 조절',
        '배경 영상 수정 · 이벤트 효과 · 애니메이션 효과',
        '폰트 효과 수정',
        '이모지와 큰 글씨로 메시지 전달',
        '콘서트 · 경기장 · 클럽 · 학교 등 언제 어디서나'
      ],
      en: [
        'Ad-free paid edition — $4.99 on the US App Store (₩7,700 in Korea)',
        'An edgy, pretty LED banner that glows around the edges',
        'Play speed, font size and font color controls',
        'Edit the background video, with event and animation effects',
        'Font effects',
        'Big text and emoji to get your message across',
        'For concerts, stadiums, clubs, schools and anywhere else'
      ]
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id1670372035',
      en: 'https://apps.apple.com/us/app/id1670372035'
    },
    version: '1.4.0',
    price: { ko: '₩7,700', en: '$4.99' },
    badge: '★ 5.0 (2)'
  },
  {
    id: 'ssakjeongri',
    slug: 'room-tidy-puzzle',
    aliases: ['chiugae'],
    trackId: 'chiugae',
    status: 'live',
    cat: 'arcade',
    name: { ko: '치우개', en: 'Room Tidy Puzzle' },
    sub: { ko: 'Room Tidy Puzzle', en: '치우개' },
    tagline: {
      ko: '어질러진 방과 세계 곳곳의 공간을 차근차근 정리하는 오프라인 힐링 퍼즐 게임',
      en: 'A cozy offline room-tidying puzzle game across homes, workshops and imaginative worlds'
    },
    genre: { ko: '퍼즐 · 힐링', en: 'Puzzle · Cozy' },
    accent: '#2A9A93',
    accent2: '#F5C23C',
    icon: 'assets/icons/ssakjeongri.png',
    feature: 'assets/feature/ssakjeongri.jpg',
    shots: [
      'assets/screens/ssakjeongri-1.jpg',
      'assets/screens/ssakjeongri-2.jpg',
      'assets/screens/ssakjeongri-3.jpg',
      'assets/screens/ssakjeongri-4.jpg'
    ],
    desc: {
      ko: '치우개는 어질러진 방을 내 손으로 말끔히 정리하는 오프라인 힐링 퍼즐 게임입니다. 우리 집 침실과 주방부터 마법사의 연구실, 우주 정거장, 인어의 궁전까지 24개 테마 공간과 25개의 제자리 찾기 방을 여유롭게 즐길 수 있습니다. 끌기(드래그)는 물론 톡 눌러 배치하는 간편 조작과 고대비·물건 이름 표시 등 세심한 접근성 설정을 지원합니다.',
      en: 'Room Tidy Puzzle is a cozy offline tidying puzzle game where you sort messy rooms and put every item back in its place. Tidy 24 themed spaces on the World Map — from your bedroom and kitchen to a wizard’s lab, space station and mermaid palace — plus 25 classic rooms. Supports both drag and tap-to-place controls along with thoughtful accessibility options.'
    },
    bullets: {
      ko: [
        '세계 지도 모드: 5개 지역 24개 테마 공간 × 5단계 + 황금 열쇠로 여는 숨은 방(총 144스테이지)과 공간 꾸미기',
        '공간별 20여 가지 고유 규칙 — 먼지 털기·마법약 조합·크기별 짐칸·손전등·무중력·부품 조립·꽃다발·단서 연결 등',
        '제자리 찾기 모드: 25개 방 · 4가지 방식(일반·타임어택·릴랙스·타임 트라이얼) + 숨은 물건 찾기 · 오늘의 방 · 고객 의뢰',
        '별로 여는 20종 장식 자유 꾸미기, 가구 세트 4종, 정리 사진 앨범, 업적 38종',
        '세심한 접근성: 물건 이름 표시·고대비·움직임 줄이기·큰 글씨·타임어택 1.5배 여유·OS 설정 자동 연동',
        '무료 · 광고 포함 — 계정 없이 오프라인 플레이, 광고 제거·코인 팩 인앱 결제 지원'
      ],
      en: [
        'World Map: 5 regions, 24 themed spaces × 5 stages plus secret rooms unlocked with golden keys (144 stages total) and room redecorating',
        '20+ unique space rules — dust wiping, potion recipes, size sorting, flashlight search, zero-gravity drift, robot assembly, bouquets and clues',
        'Classic Mode: 25 rooms across 4 modes (Normal, Time Attack, Relax, Time Trial) plus Hidden Object, Daily Room and client commissions',
        '20 star-unlocked decorations for free room decorating, 4 furniture sets, a completed-room photo album and 38 achievements',
        'Thoughtful accessibility: item name labels, high contrast, reduced motion, large text, 1.5× extra time and OS preference sync',
        'Free with ads · play offline with no account required · optional Remove Ads and coin-pack in-app purchases'
      ]
    },
    webGame: {
      href: { ko: 'tidy/', en: 'tidy/en/' },
      label: { ko: '30초 방 정리 웹 미니게임 해 보기', en: 'Play the 30s Room Tidy web mini-game' }
    },
    store: {
      ko: 'https://apps.apple.com/kr/app/id6851685817',
      en: 'https://apps.apple.com/us/app/id6851685817'
    },
    version: '1.0',
    price: { ko: '무료', en: 'Free' },
    badge: null
  },

  /* ───────────────────────── 출시 예정 ───────────────────────── */
  {
    id: 'huegate',
    slug: 'huegate',
    status: 'soon',
    cat: 'arcade',
    name: { ko: '휴게이트', en: 'HueGate' },
    sub: { ko: 'HueGate', en: '휴게이트' },
    tagline: {
      ko: '색이 맞아야 문이 열린다 — 블록을 같은 색 게이트로 밀어내는 오프라인 색 블록 퍼즐',
      en: 'The gate opens only for its own colour — an offline colour-block escape puzzle'
    },
    genre: { ko: '퍼즐 · 두뇌', en: 'Puzzle · Brain' },
    accent: '#7C6CFF',
    accent2: '#FF6B5E',
    icon: 'assets/icons/huegate.png',
    feature: 'assets/feature/huegate.jpg',
    shots: ['assets/screens/huegate-1.jpg', 'assets/screens/huegate-2.jpg', 'assets/screens/huegate-3.jpg', 'assets/screens/huegate-4.jpg'],
    desc: {
      ko: '휴게이트는 블록을 끌어 같은 색 게이트까지 밀어 넣는 색 블록 탈출 퍼즐입니다. 색 변환 스위치를 밟으면 블록의 색이 바뀌고, 생성기가 내놓은 블록까지 모두 같은 색 게이트로 보내야 한 판이 끝납니다. 접착·워프 포털 같은 기믹을 풀어 가며, 이동 수 제한도 타이머 압박도 없이 즐기세요.',
      en: 'HueGate is a colour-block escape puzzle: drag blocks into the gate of the same colour to send them through. Step on a colour switch to change a block colour, and send every block a generator releases through its matching gate to clear the board. Work through sticky and warp portal gimmicks — with no move limits and no timer pressure.'
    },
    bullets: {
      ko: [
        '같은 색 게이트로 블록을 밀어내는 색 블록 탈출 퍼즐',
        '색 변환 스위치·생성기·접착·워프 포털 기믹과 콤보',
        '이동 수 제한·타이머 압박 없는 퍼즐 — 되돌리기·다시·힌트·망치',
        '난이도 구간(어려움·마스터)과 스테이지별 ★ 1~3개',
        '색약 심볼 모드 — 색 위에 ●▲■★◆ 모양을 함께 표시',
        '광고 없음 · 오프라인 플레이 · 선택형 클라우드 저장(Firebase 로그인)',
        '선택형 인앱 결제(코인·망치 팩, 후원자 팩)와 구매 복원, JSON/CSV 백업'
      ],
      en: [
        'A colour-block escape puzzle — drag blocks into the gate of the same colour',
        'Colour switches, generators, sticky blocks and warp portals, plus combos',
        'No move limits or timer pressure — undo, restart, hints and hammer boosters',
        'Difficulty bands including Hard and Master, with 1–3 stars per stage',
        'Colour-blind symbol mode — shapes shown on top of every colour',
        'No ads, offline play and optional cloud save via Firebase sign-in',
        'Optional in-app purchases (coin & hammer packs, Supporter Pack), Restore Purchases and JSON/CSV backup'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  },
  {
    id: 'gwichamrok',
    slug: 'gwichamrok',
    status: 'soon',
    cat: 'game',
    name: { ko: '귀참록', en: 'Gwichamrok' },
    sub: { ko: 'Gwichamrok', en: '귀참록' },
    tagline: {
      ko: '조선의 밤을 떠도는 귀신을 베어라 — 검계·착호군·만신을 바꿔 가며 싸우는 액션 RPG',
      en: 'Cut down the spirits haunting Joseon nights — an action RPG of three interchangeable hunters'
    },
    genre: { ko: '액션 · 롤플레잉', en: 'Action · RPG' },
    accent: '#E5484D',
    accent2: '#F2B63C',
    icon: 'assets/icons/gwichamrok.png',
    feature: 'assets/feature/gwichamrok.jpg',
    shots: ['assets/screens/gwichamrok-1.jpg', 'assets/screens/gwichamrok-2.jpg', 'assets/screens/gwichamrok-3.jpg', 'assets/screens/gwichamrok-4.jpg'],
    desc: {
      ko: '귀참록은 비 내리는 관아, 달 없는 여우고개, 안개 낀 무덤가를 배경으로 귀신과 맞서는 액션 RPG입니다. 큰 칼의 검계, 화승총과 덫의 착호군, 부적과 넋의 만신을 싸우다 말고 바꿔 가며, 장비에 한자를 새겨 글귀의 힘을 깨우세요.',
      en: 'Gwichamrok is an action RPG set in rain-soaked magistrate offices, moonless fox passes and foggy graveyards. Swap mid-fight between the greatsword Geomgye, the musket-and-trap Chakho hunter and the talisman-wielding Mansin shaman, and engrave hanja into your gear to awaken phrase powers.'
    },
    bullets: {
      ko: [
        '검계·착호군·만신 — 싸우다 말고 바꾸는 세 사람, 각자 다른 무기·기술',
        '장비 8칸과 한자를 새긴 글자돌 15가지, 風林火山 글귀 조합',
        '벼리기·홈 뚫기·옵션 다시 새기기로 만드는 나만의 장비',
        '외뿔 야차·구미호·강림차사 — 옛이야기 속 두목들과의 대결',
        '오프라인 플레이, 광고 없음, 피 표현·진동 끄기 지원',
        '선택형 클라우드 저장으로 기기 간 기록 백업'
      ],
      en: [
        'Geomgye, Chakho and Mansin — three hunters you swap between mid-fight, each with distinct weapons and skills',
        '8 gear slots and 15 hanja-engraved letter stones, with phrase combos like Wind-Forest-Fire-Mountain',
        'Forge, socket and re-engrave options to build your own equipment',
        'Bosses from Korean folklore — the one-horned yaksha, the nine-tailed fox and the reaper Gangrim',
        'Offline play, no ads, optional blood effects and haptics',
        'Optional cloud saves to back up your progress across devices'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  },
  {
    id: 'clearsector',
    slug: 'clear-sector',
    status: 'soon',
    cat: 'game',
    name: { ko: '클리어 섹터', en: 'ClearSector' },
    sub: { ko: 'ClearSector', en: '클리어 섹터' },
    tagline: {
      ko: '방의 도면 위에, 완벽한 돌입을 설계하라 — 도면 전술 돌입 시뮬레이션',
      en: 'Design the perfect breach on a tactical floor plan'
    },
    genre: { ko: '전술 시뮬레이션 · 전략', en: 'Tactical Simulation · Strategy' },
    accent: '#FFB020',
    accent2: '#4FD8F0',
    icon: 'assets/icons/clearsector.png',
    feature: 'assets/feature/clearsector.jpg',
    shots: ['assets/screens/clearsector-1.jpg', 'assets/screens/clearsector-2.jpg', 'assets/screens/clearsector-3.jpg', 'assets/screens/clearsector-4.jpg'],
    desc: {
      ko: '클리어 섹터는 방·문·창문·엄폐물·인질·폭탄, 그리고 적의 시야각까지 그려진 도면 위에서 분대의 경로를 설계하는 탑다운 전술 시뮬레이션입니다. ALPHA와 BRAVO 두 분대의 웨이포인트를 찍고, 1/60초 단위로 재생되는 돌입을 리플레이하며 완벽한 S등급을 노리세요.',
      en: 'ClearSector is a top-down tactical simulator played on a blueprint of rooms, doors, windows, cover, hostages, bombs and enemy fields of view. Plot waypoints for the ALPHA and BRAVO teams, replay the 1/60s deterministic breach and chase the perfect S rank.'
    },
    bullets: {
      ko: [
        '6개 작전 캠페인 — 항만 보관 지대 03-01~03-06 (하역장·냉동실·사무동·보안실·보일러실)',
        '방·문·창문·엄폐물·인질·폭탄·적 시야각(FOV) 실시간 레이캐스팅',
        'ALPHA(시안)·BRAVO(앰버) 분대 경로 편집, 웨이포인트 액션(대기·섬광탄·문 폭파·SYNC)',
        '1/60초 결정론적 돌입 시뮬레이션과 타임라인 스크러버(×0.5 슬로우·×2.0 배속·프레임 스텝)',
        '3별 조건 자동 판정과 S~C 등급, 작전 리포트',
        '4인 분대·4병과 무기고(돌격수·방패수·정찰·기술병), 전술 교리 6노드와 분기 시너지',
        '자체 합성 WAV 사운드·햅틱, 로컬 저장과 JSON/CSV 백업, 한국어/영어 전환'
      ],
      en: [
        '6-operation campaign — Harbor Storage Zone 03-01 to 03-06 (loading dock, freezer, office, security room, boiler room)',
        'Real-time raycasting for walls, doors, windows, cover, hostages, bombs and enemy fields of view',
        'Edit ALPHA (cyan) and BRAVO (amber) paths with waypoint actions: wait, flashbang, breach, SYNC',
        '1/60s deterministic breach simulation with a timeline scrubber (0.5× slow-mo, 2× speed, frame step)',
        'Automatic three-star objectives, S–C grading and after-action reports',
        '4 operators, 4 classes (assault, shield, recon, tech), a 6-node doctrine tree and branch synergy',
        'Self-synthesized WAV audio and haptics, local saves with JSON/CSV backup, Korean/English switch'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  },
  {
    id: 'duowarden',
    slug: 'duo-warden',
    status: 'soon',
    cat: 'game',
    name: { ko: '듀오 워든', en: 'DuoWarden' },
    sub: { ko: 'DuoWarden', en: '듀오 워든' },
    tagline: {
      ko: '둘이 지키는 성벽, 하나의 전설 — AI 파트너와 2인 협동 타워 디펜스',
      en: 'Two wardens, one wall — co-op tower defense with an AI partner or a friend'
    },
    genre: { ko: '타워 디펜스 · 협동', en: 'Tower Defense · Co-op' },
    accent: '#F2B63C',
    accent2: '#4FE3F0',
    icon: 'assets/icons/duowarden.png',
    feature: 'assets/feature/duowarden.jpg',
    shots: ['assets/screens/duowarden-1.jpg', 'assets/screens/duowarden-2.jpg', 'assets/screens/duowarden-3.jpg', 'assets/screens/duowarden-4.jpg'],
    desc: {
      ko: '듀오 워든은 고대 룬 성벽을 지키는 협동 타워 디펜스입니다. 솔로로 플레이하면 3종의 AI 파트너가 함께 싸우고, 같은 기기에서 두 명이 교차 레인을 나눠 2인 협동 플레이도 즐길 수 있습니다. 변칙 웨이브와 3페이즈 보스를 뚫고 룬 각성과 시너지로 성벽을 단단히 굳히세요.',
      en: 'DuoWarden is a co-op tower defense game set on an ancient rune wall. Play solo alongside one of three AI partners, or share one device for a two-player cross-lane mode. Beat trick waves and three-phase bosses, awaken runes and stack synergies to hold the wall.'
    },
    bullets: {
      ko: [
        '솔로 AI 파트너 3종(에코 워든·불꽃 수호자·서리 파수꾼)과 같은 기기 2인 교차 레인 협동',
        '일반 30 / 어려움 40 / 지옥 50웨이브, 10웨이브마다 변칙 웨이브',
        '보스 4종(MAULGOR·서리 군주·심연 거신·룬 골렘 왕)의 3페이즈 텔레그래프',
        '신화·전설·희귀 수호자 도감 60종과 6슬롯 편성',
        '화염·서리·심연 3단계 룬 각성, 시너지 3종(뇌빙 폭풍·철벽 축복·야간 사격)',
        '1/60초 고정 타임스텝 엔진, 80ms 히트 스톱·햅틱, 자체 합성 WAV 사운드'
      ],
      en: [
        'Three AI partners for solo play (Echo Warden, Flame Guardian, Frost Sentinel) and same-device 2-player cross-lane co-op',
        'Normal 30 / Hard 40 / Hell 50 waves, with a trick wave every 10 waves',
        '4 bosses (MAULGOR, Frost Lord, Abyssal Colossus, Rune Golem King) with three-phase telegraphs',
        'A 60-warden codex across mythic, legendary and rare tiers, with 6-slot loadouts',
        'Flame, frost and abyss rune awakening in 3 tiers, plus 3 synergies (Thunderfrost Storm, Ironwall Blessing, Night Volley)',
        '1/60s fixed-timestep engine, 80ms hit-stop and haptics, self-synthesized WAV audio'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  },
  {
    id: 'snowbastion',
    slug: 'snow-bastion',
    status: 'soon',
    cat: 'game',
    name: { ko: '스노우 배스천', en: 'SnowBastion' },
    sub: { ko: 'SnowBastion', en: '스노우 배스천' },
    tagline: {
      ko: '영하 38℃의 설원, 용광로를 지켜 살아남는 생존 영지 SLG',
      en: 'Snow, −38°C, and one furnace to keep alive — a survival base-building SLG'
    },
    genre: { ko: '영지 경영 · 생존 SLG', en: 'Base Building · Survival SLG' },
    accent: '#7DD3FC',
    accent2: '#FF8A3D',
    icon: 'assets/icons/snowbastion.png',
    feature: 'assets/feature/snowbastion.jpg',
    shots: ['assets/screens/snowbastion-1.jpg', 'assets/screens/snowbastion-2.jpg', 'assets/screens/snowbastion-3.jpg', 'assets/screens/snowbastion-4.jpg'],
    desc: {
      ko: '스노우 배스천은 혹한의 설원에 터를 잡은 생존자들의 이야기입니다. 대형 용광로의 불을 지키고, 10개 시설을 세우고, 5인 영웅 부대를 이끌어 20개 이상의 스테이지를 원정하세요. 한파가 몰아치는 밤에도 영지는 꺼지지 않아야 합니다.',
      en: 'SnowBastion is the story of survivors holding ground in a frozen wilderness. Keep the great furnace burning, raise 10 facilities and lead a five-hero squad through 20+ expedition stages. Even when cold waves hit, the bastion must not go dark.'
    },
    bullets: {
      ko: [
        '중앙 대형 용광로 — 온도·출력·연료·오버드라이브·Lv.1~15·코어 모듈 3슬롯',
        '10개 시설(벌목소·제련소·의무실·대장간·주방·병영·석탄광·사냥꾼 오두막·창고·망루) 건설·업그레이드',
        '생존자 4직업의 배치·교대, 온도·사기·건강 3지표, 한파 폭풍 경보',
        '20+ 스테이지 설원 원정과 5인 영웅 부대, 5개 액티브 스킬',
        '영지 발전·생존·전투 3트리 헥스 연구와 일일 보급·시즌 보상',
        '오프라인 방치 생산 복원, JSON/CSV 백업, 한국어/영어 전환'
      ],
      en: [
        'A great central furnace with temperature, output, fuel, overdrive, Lv.1–15 and 3 core module slots',
        'Build and upgrade 10 facilities — sawmill, smelter, infirmary, forge, kitchen, barracks, coal mine, hunter’s cabin, warehouse, watchtower',
        'Assign and rotate 4 survivor jobs; manage temperature, morale and health; respond to cold-wave alerts',
        '20+ snowfield expedition stages with a five-hero squad and 5 active skills',
        'A three-tree hex research web (development, survival, combat), daily supply and season rewards',
        'Offline idle production, JSON/CSV backup and a Korean/English switch'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  },
  {
    id: 'mythrilsword',
    slug: 'mythril-sword',
    status: 'soon',
    cat: 'game',
    name: { ko: '미스릴 소드', en: 'MythrilSword' },
    sub: { ko: 'MythrilSword', en: '미스릴 소드' },
    tagline: {
      ko: '청동에서 아르카까지, 거대 검을 진화시키는 방치형 성장 RPG',
      en: 'Forge a giant blade from bronze to arca in this idle growth RPG'
    },
    genre: { ko: '방치형 RPG · 판타지', en: 'Idle RPG · Fantasy' },
    accent: '#F5C451',
    accent2: '#9F7AEA',
    icon: 'assets/icons/mythrilsword.png',
    feature: 'assets/feature/mythrilsword.jpg',
    shots: ['assets/screens/mythrilsword-1.jpg', 'assets/screens/mythrilsword-2.jpg', 'assets/screens/mythrilsword-3.jpg', 'assets/screens/mythrilsword-4.jpg'],
    desc: {
      ko: '미스릴 소드는 거대한 검을 키워 나가는 방치형 성장 RPG입니다. 150개 이상의 스테이지에서 자동 전투와 6개 액티브 스킬로 적을 베고, 대장간에서 강화·재련·초월 각성으로 검을 진화시키세요. 룬 성좌와 전직, 심연 군주 아비도스 레이드, 100층 무한의 탑이 성장을 기다립니다.',
      en: 'MythrilSword is an idle growth RPG built around a single giant blade. Cut through 150+ stages with auto-battle and six active skills, then evolve your sword at the forge through enhancement, reforge and transcendence. A rune constellation, class advancements, the Abydos raid and a 100-floor tower await.'
    },
    bullets: {
      ko: [
        '150+ 스테이지, 자동 사냥 ON/OFF·배속(×1~×3), 6개 액티브 스킬',
        '5단계 검 외형 진화(청동→강철→미스릴→용린→아르카)와 +1~+30 강화',
        '재련 3옵션 확률 롤·잠금, 12별 초월 각성, 진화 전후 DPS 비교',
        '육각 노드 6종·다이아 시너지 4종 룬 성좌와 4단계 클래스 전직',
        '심연 군주 아비도스 레이드, 100+층 무한의 탑, 도감 컬렉션',
        '오프라인 방치 보상, JSON/CSV 백업, 자체 합성 WAV 사운드·햅틱'
      ],
      en: [
        '150+ stages, auto-hunt on/off, ×1–×3 speed and 6 active skills',
        '5 visual sword evolutions (bronze → steel → mythril → dragonscale → arca) and enhancement +1 to +30',
        'Reforge with 3 random option rolls and locking, 12-star transcendence, before/after DPS comparison',
        'A rune constellation with 6 hex nodes and 4 diamond synergies, plus 4 class advancement tiers',
        'The Abyssal Lord Abydos raid, a 100+ floor Tower of Infinity and a collection codex',
        'Offline idle rewards, JSON/CSV backup, self-synthesized WAV audio and haptics'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  },
  {
    id: 'vocachime',
    slug: 'voca-chime',
    status: 'soon',
    cat: 'util',
    name: { ko: '보카차임', en: 'VocaChime' },
    sub: { ko: 'VocaChime', en: '보카차임' },
    tagline: {
      ko: '귀에 새기는 단어, 손이 가는 회독 — FSRS 간격 반복 어휘 학습',
      en: 'Words that stick and reviews that flow — spaced-repetition vocabulary study'
    },
    genre: { ko: '교육 · 학습', en: 'Education · Study' },
    accent: '#D0852A',
    accent2: '#F1E4C8',
    icon: 'assets/icons/vocachime.png',
    feature: 'assets/feature/vocachime.jpg',
    shots: ['assets/screens/vocachime-1.jpg', 'assets/screens/vocachime-2.jpg', 'assets/screens/vocachime-3.jpg', 'assets/screens/vocachime-4.jpg'],
    desc: {
      ko: '보카차임은 FSRS/SM-2 스케줄링으로 복습 시점을 계산하는 간격 반복 어휘 학습 앱입니다. 단어→뜻→예문을 자동 음성으로 반복해 듣는 핸즈프리 다회독 모드, CSV/JSON 가져오기, 12주 기억 히트맵까지 — 종이 단어장처럼 편안한 저널 디자인이 함께합니다.',
      en: 'VocaChime is a spaced-repetition vocabulary app that schedules reviews with FSRS/SM-2. It offers a hands-free repeat mode that reads the word, meaning and example aloud, CSV/JSON import and a 12-week memory heatmap — all in a calm editorial-journal design.'
    },
    bullets: {
      ko: [
        'FSRS·SM-2 로컬 스케줄러 — 다시/어려움/좋음/쉬움 4단계 응답',
        '목표 유지율 설정과 망각 곡선 예측',
        '자동 음성·핸즈프리 다회독(속도 0.8~1.0×, 반복 1~5회, 간격 설정)',
        '기본 내장 덱 4종 — 일본어 N2 어휘·비즈니스 영어·여행 회화·내 단어장',
        'CSV/JSON 일괄 가져오기·내보내기, 태그 필터·검색·카드 편집기',
        '12주 기억 히트맵, 시간대별 복습 차트, 연속 학습 스트릭',
        '자체 합성 WAV 오디오 톤·햅틱, JSON 오프라인 백업'
      ],
      en: [
        'Local FSRS / SM-2 scheduler driven by four answers: Again, Hard, Good, Easy',
        'Target retention setting and forgetting-curve forecasts',
        'Auto voice and hands-free repeat mode (0.8–1.0× speed, 1–5 repeats, interval control)',
        '4 built-in decks: Japanese N2 vocabulary, business English, travel phrases, My Words',
        'Bulk CSV/JSON import and export, tag filters, search and a card editor',
        '12-week memory heatmap, time-of-day review chart and study streak',
        'Self-synthesized WAV audio tones and haptics, JSON offline backup'
      ]
    },
    store: { ko: '', en: '' },
    badge: null
  }
];

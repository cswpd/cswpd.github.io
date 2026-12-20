# ChoiBrad Apps — 공식 앱 포트폴리오 웹사이트 배포 가이드

이 폴더(`app_hub_website/`)는 **외부 CDN 없이** 동작하는 정적 웹사이트입니다. 파일만 올리면 끝나며, 서버·데이터베이스·빌드 과정이 필요 없습니다.

---

## 1. 폴더 구성

```
app_hub_website/
├── index.html              # 메인 (히어로 · 출시 예정 5종 · 전체 앱 14종 · 필터 · 상세 모달 · 한/영)
├── privacy.html            # 공통 개인정보처리방침 (한/영)
├── support.html            # 지원 센터 · FAQ · 버그 제보 체크리스트 (한/영)
├── app-ads.txt             # AdMob app-ads.txt (퍼블리셔 ID pub-7786622630279429 반영)
├── cross_promo_catalog.json # 앱 간 크로스 프로모션 원격 카탈로그 (모듈이 원격 갱신용으로 읽음)
├── robots.txt              # 검색엔진 크롤링 허용 + sitemap 위치
├── sitemap.xml             # 색인용 사이트맵 (배포 후 도메인에 맞게 수정)
├── CNAME                   # GitHub Pages 커스텀 도메인 (azlabsapp.com)
├── DEPLOY_GUIDE.md         # 이 문서
└── assets/
    ├── css/style.css       # 전체 스타일 (반응형 · 다크 테마 · 모달)
    ├── js/apps.js          # ★ 앱 데이터 (이름·소개·스크린샷·스토어 링크·색상)
    ├── js/main.js          # 한/영 전환 · 필터 · 모달 렌더링
    ├── js/legal.js         # privacy/support 페이지 한/영 전환
    ├── fonts/              # Pretendard Variable · JetBrains Mono (로컬 번들)
    ├── icons/              # 앱 아이콘 14종 (256px)
    ├── screens/            # 앱 스크린샷 (출시 앱은 App Store 실물, 신작은 실제 UI)
    ├── feature/            # 피처 그래픽 (출시 예정 5종 + 무소비가계부+)
    └── img/                # favicon.svg · og-cover.jpg (SNS 공유 카드 1200×630)
```

### 로컬에서 미리 보기

- **가장 간단하게**: `index.html`을 크롬·사파리에서 더블클릭(파일 모드). 이때는 브라우저 보안 정책 때문에 번들 폰트 대신 운영체제 기본 글꼴로 표시되며, 레이아웃·기능은 모두 동일합니다.
- **배포와 똑같이 보려면** (권장): 터미널에서 이 폴더로 이동한 뒤

  ```bash
  python3 -m http.server 8080
  # 그 다음 브라우저에서 http://localhost:8080 접속
  ```

---

## 2. 무료 배포 (둘 중 하나만 하면 됩니다)

### 현재 배포 구성 (2026-12-20 기준 · 라이브)

- **저장소**: `cswpd/cswpd.github.io` (`main` 브랜치 루트) → GitHub Pages, 커스텀 도메인 **`https://azlabsapp.com`**
- **`CNAME` 파일**: 저장소 루트에 `azlabsapp.com` 한 줄 (GitHub Pages Settings → Custom domain에도 `azlabsapp.com` 설정)
- **Cloudflare DNS** (`azlabsapp.com` 영역 · 모두 **DNS only / 회색 구름**):
  - `@` A `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `www` CNAME `cswpd.github.io`
- 사이트의 모든 절대 주소(`canonical`, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`, `cross_promo_catalog.json`의 `remote.url` 등)는 `https://azlabsapp.com` 기준입니다.

### 방법 A — GitHub Pages (추천 · 기존 GitHub 계정 `cswpd` 사용)

> **중요**: `app-ads.txt`는 도메인 **루트**(`https://도메인/app-ads.txt`)에서 접근되어야 AdMob가 인식합니다. GitHub Pages에서 루트 주소를 쓰려면 저장소 이름을 `cswpd.github.io`로 만들거나, 커스텀 도메인(`CNAME` + Pages Custom domain)을 연결해야 합니다. 현재는 `https://azlabsapp.com/app-ads.txt` 로 루트에 노출됩니다.

1. GitHub에서 새 저장소 `cswpd.github.io` 를 **Public**으로 만듭니다.
2. 이 폴더(`app_hub_website/`) **안의 파일 전체**를 저장소 루트에 업로드합니다. (폴더째 올리면 `…/app_hub_website/index.html` 이 되어 주소가 어긋납니다.)
3. 저장소 **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. 커스텀 도메인을 쓴다면 **Settings → Pages → Custom domain**에 `azlabsapp.com`을 입력하고(루트의 `CNAME` 파일과 같은 값), DNS에 GitHub Pages 레코드(A 4개 · `www` CNAME `cswpd.github.io`)를 **DNS only**로 설정합니다.
5. 1~2분 뒤 `https://azlabsapp.com/` 에서 확인합니다.

터미널에서 한 번에 올리려면 (git 사용 시):

```bash
cd app_hub_website
git init -b main
git add .
git commit -m "chore: ChoiBrad Apps portfolio site v1.0"
git remote add origin https://github.com/cswpd/cswpd.github.io.git
git push -u origin main
```

- 저장소 이름을 꼭 `cswpd.github.io` 로 쓸 수 없다면(예: `app-hub`), 기본 주소가 `https://cswpd.github.io/app-hub/` 가 됩니다. 이 경우 ① 사이트는 정상 동작하지만 ② `app-ads.txt`는 루트가 아니라 `/app-hub/app-ads.txt`에 놓이므로 **AdMob 인식을 위해 방법 B(Cloudflare Pages) 또는 사용자 도메인(`CNAME` + Pages Custom domain)**을 함께 쓰는 것을 권장합니다.

### 방법 B — Cloudflare Pages (1분 · 루트 도메인 · 대시보드 드래그앤드롭)

1. [dash.cloudflare.com](https://dash.cloudflare.com) 로그인 → **Workers & Pages → Create → Pages → Upload assets**(또는 "Direct Upload").
2. 프로젝트 이름을 `choibrad-apps` 등으로 정하고, **`app_hub_website` 폴더 전체를 드래그**해 올린 다음 **Deploy**.
3. 몇 초 뒤 `https://choibrad-apps.pages.dev` 가 발급됩니다. 이후 파일을 바꾸면 같은 화면에서 새 버전을 다시 올리면 됩니다. (Git 저장소를 연결하면 `git push` 만으로 자동 배포도 가능합니다.)

### 도메인 주소가 바뀌면 수정할 곳

기본값은 `https://azlabsapp.com` 로 적혀 있습니다. 다른 주소로 배포한다면 아래를 **찾아서 바꾸기** 하세요.

| 파일 | 바꿀 내용 |
|---|---|
| `index.html` | `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD 안의 URL 전부 |
| `privacy.html`, `support.html` | `canonical`, `og:url`, `og:image` |
| `robots.txt` | `Sitemap:` 줄 |
| `sitemap.xml` | `<loc>` 3곳 |

```bash
# 예: Cloudflare Pages 주소로 일괄 변경 (macOS/Linux)
grep -rl "https://azlabsapp.com" . | xargs sed -i '' 's#https://azlabsapp.com#https://choibrad-apps.pages.dev#g'   # macOS
# Linux는 sed -i '' 대신 sed -i 를 사용하세요.
```

- **사용자 도메인**(현재: `azlabsapp.com`)을 연결하면 위 주소를 그 도메인으로 바꾸고, GitHub Pages라면 저장소 루트에 `CNAME` 파일(도메인 한 줄), Cloudflare라면 **Custom domains** 에서 연결하면 됩니다.

---

## 3. `app-ads.txt` 설정 (AdMob 광고 수익 보호)

현재 파일에는 실제 AdMob 퍼블리셔 ID `pub-7786622630279429`(계정 `cswpd81@gmail.com`, `무소비가계부+` 앱 ID `ca-app-pub-7786622630279429~2020598915`의 퍼블리셔 부분)가 반영되어 있습니다.

1. 퍼블리셔 ID가 바뀌었다면 [AdMob](https://admob.google.com) 로그인 → 왼쪽 **앱** → **app-ads.txt**(또는 **설정 → 계정 → app-ads.txt**)에서 **퍼블리셔 ID 복사**(`pub-` + 16자리 숫자)로 확인합니다.
2. `app-ads.txt`의 마지막 줄을 수정합니다.

   ```text
   google.com, pub-7786622630279429, DIRECT, f08c47fec0942fa0
   ```

   (`f08c47fec0942fa0` 은 Google AdMob의 고정 인증 기관 ID이므로 그대로 둡니다. 퍼블리셔 ID가 여러 개면 같은 형식으로 줄을 추가합니다.)
3. 파일을 배포합니다. 브라우저에서 `https://<내 도메인>/app-ads.txt` 가 **그대로 보이면** 성공입니다(404·HTML 페이지가 나오면 저장소 루트가 아님).
4. AdMob에서 광고를 붙인 앱의 **스토어 등록 정보 → 웹사이트**가 위 도메인으로 되어 있어야 크롤러가 파일을 찾습니다(아래 4번). AdMob **앱 → app-ads.txt → 확인**에서 반영까지 보통 **24~48시간**이 걸립니다.

---

## 4. App Store Connect · Google Play Console에 웹사이트 연결

배포한 주소를 기준으로 아래 표에 적었습니다(예: `https://azlabsapp.com`).

### App Store Connect (앱별)

| 위치 | 입력할 값 | 비고 |
|---|---|---|
| 앱 정보 → **지원 URL** (필수) | `…/support.html` | 문의·FAQ 페이지 |
| 앱 정보 → **마케팅 URL** (선택) | `https://azlabsapp.com/` | 앱 소개·스토어 링크가 모인 공식 사이트. AdMob 크롤러가 참고하는 "개발자 웹사이트" 역할도 합니다 |
| 앱 정보 → **개인정보처리방침 URL** | `…/privacy.html` | 앱 내·App Store 데이터 사용 표시와 함께 사용. 기존에 블로그(nonowned.blogspot.com) 주소를 쓰던 앱은 다음 버전 제출 전에 이 주소로 바꾸면 일관됩니다 |
| 버전 정보 → 설명 하단 (선택) | `개인정보처리방침: https://…/privacy.html` | 구독(EULA) 링크는 그대로 Apple 표준 EULA 유지 |

대상 앱: `좀비특공대`(6847444009), `로그아처`(6839607430), `소울로그`(6842487609), `무소비가계부+`(6841354800), `무소비가계부 (광고제거)`(1670071216), `락노트`(6847136381), `MintSwipe`(6840821284), `엣지 LED`(1606739964), `엣지 LED (광고제거)`(1670372035).

> **AdMob를 쓰는 앱**(예: `무소비가계부+`)은 App Store Connect의 **마케팅 URL** 또는 Google Play Console의 **웹사이트**를 반드시 이 사이트 주소로 넣어야 `app-ads.txt` 크롤링이 돌아갑니다.

### Google Play Console (앱별)

| 위치 | 입력할 값 |
|---|---|
| 스토어 등록정보 → **웹사이트** | `https://azlabsapp.com/` |
| 스토어 등록정보 → **개인정보처리방침** | `https://azlabsapp.com/privacy.html` |
| 앱 콘텐츠 → **개인정보처리방침** | `https://azlabsapp.com/privacy.html` |
| 스토어 등록정보 → **지원 이메일** | `cswpd80@gmail.com` |

---

## 5. 앱이 늘어나거나 출시 예정 앱이 출시될 때

모든 앱 정보는 **`assets/js/apps.js` 배열 하나**에 있습니다. 파일만 수정하면 카드·필터·상세 모달·아이콘 선반까지 자동으로 반영됩니다.

### 출시 예정 앱을 출시로 바꾸기 (예: 클리어 섹터)

```js
// assets/js/apps.js 안에서 해당 앱 객체를 찾아서
status: 'live',
store: {
  ko: 'https://apps.apple.com/kr/app/id0000000000',
  en: 'https://apps.apple.com/us/app/id0000000000'
},
```

- `store` 링크가 있으면 카드·모달에 **App Store에서 보기** 버튼이 생깁니다.
- `FEATURED_ORDER`(main.js 상단)는 "곧 만나요" 섹션에 노출할 앱 순서입니다. 출시한 앱은 이 목록에서 빼면 전체 앱 그리드에만 표시됩니다.
- 홈의 숫자(14 / 9 / 5)와 필터 개수 배지는 `index.html`의 `.hero-stats` 숫자만 직접 고치면 되고, 필터 개수는 자동 계산됩니다.
- `status: 'soon'` 인 앱은 카드에 `출시 예정` 배지가 붙고 스토어 링크 대신 **출시 소식 문의하기** 메일 링크가 표시됩니다.

### 새 앱 추가하기

`apps.js` 배열 끝에 아래 형식으로 객체를 하나 추가하고, 아이콘(`assets/icons/<id>.png`)과 스크린샷(`assets/screens/<id>-1.jpg …`)을 넣습니다.

```js
{
  id: 'newapp',                       // 영문 소문자, 파일 이름과 동일하게
  status: 'soon',                     // 'live' | 'soon'
  cat: 'game',                        // 'game' | 'arcade' | 'util'
  name: { ko: '새 앱', en: 'New App' },
  sub:  { ko: 'New App', en: '새 앱' },
  tagline: { ko: '한 줄 소개', en: 'One-line pitch' },
  genre: { ko: '장르 · 카테고리', en: 'Genre · Category' },
  accent: '#6ee7f2', accent2: '#ffb454',
  icon: 'assets/icons/newapp.png',
  feature: null,                      // 또는 'assets/feature/newapp.jpg' (1024×500 권장)
  shots: ['assets/screens/newapp-1.jpg', 'assets/screens/newapp-2.jpg'],
  desc: { ko: '소개 문단', en: 'Description paragraph' },
  bullets: { ko: ['기능 1', '기능 2'], en: ['Feature 1', 'Feature 2'] },
  store: { ko: '', en: '' },          // 출시 후 App Store 링크
  badge: null                         // 예: '★ 4.7'
}
```

- 아이콘은 256×256 PNG, 스크린샷은 폭 640px 내외 JPG면 충분합니다(현재 파일들이 이 규격).
- `sitemap.xml`의 `lastmod`를 수정 날짜로 바꿔 주세요.

### 딥링크 · 공유 · 구조화 데이터 (2026-12-20 업그레이드)

- **앱 딥링크:** `https://azlabsapp.com/?app=<id>` — `<id>`는 `apps.js`의 `id` 값(예: `?app=zombie`, `?app=locknote`, `?app=clearsector`). 페이지를 열면 해당 앱의 상세 모달이 자동으로 열리고, 모달을 열고 닫을 때 주소창이 `?app=<id>` ↔ `/`로 자동 동기화됩니다.
  - 보조 매칭: `#app=<id>`, 영문 슬러그(`?app=zombie-commando`, `?app=clear-sector`), 영문·한글 앱 이름(`?app=Zombie Commando`)도 같은 앱으로 열리며, 주소는 항상 정식 `?app=<id>`로 정리됩니다. 없는 id는 무시되고 홈이 그대로 보입니다.
- **공유 버튼:** 히어로 · 푸터 · 앱 상세 모달에 `링크 복사` · `X` · `Threads` · (모바일에서 `navigator.share` 지원 시) 시스템 공유 버튼이 있습니다. 앱 모달의 공유 링크는 그 앱의 딥링크(`?app=<id>`)이고, 링크 복사 시 하단에 “링크가 복사되었어요” 토스트가 뜹니다.
- **JSON-LD:** `index.html` `<head>`에 Organization(ChoiBrad Apps) · WebSite · CollectionPage · ItemList(14개 앱 `SoftwareApplication`) 구조화 데이터가 들어 있습니다. 앱을 추가·변경하면 이 JSON-LD의 `ItemList`(이름·설명·카테고리·주소·이미지)도 함께 맞춰 주세요.

---

## 6. SEO · 배포 후 체크리스트

- [ ] `https://<도메인>/` 접속 시 한국어 히어로와 앱 아이콘 선반이 정상 표시되는지
- [ ] `https://<도메인>/?app=zombie` 접속 시 좀비특공대 상세 모달이 바로 열리고, 닫으면 주소에서 `?app=`이 사라지는지
- [ ] 히어로·푸터·모달의 공유 버튼(링크 복사 토스트·X·Threads)이 동작하고, 페이지 소스에 JSON-LD(`application/ld+json`)가 있는지
- [ ] `https://<도메인>/privacy.html`, `/support.html`, `/app-ads.txt`, `/robots.txt`, `/sitemap.xml` 모두 200 OK 인지
- [ ] `KO / EN` 토글 후 새로고침해도 선택 언어가 유지되는지(브라우저 localStorage)
- [ ] Google Search Console에 도메인 등록 → `sitemap.xml` 제출(색인까지 며칠 소요)
- [ ] AdMob → **앱 → app-ads.txt → 확인** (반영 24~48시간)
- [ ] 카카오톡·X·라인에 링크를 붙였을 때 `og-cover.jpg` 카드가 보이는지
- [ ] App Store Connect·Play Console의 URL 칸에 새 주소 반영

---

## 7. 자주 겪는 문제

| 증상 | 원인 · 해결 |
|---|---|
| `app-ads.txt`가 404 | 저장소 루트가 아님. GitHub Pages는 저장소 이름이 `cswpd.github.io` 여야 루트가 됨(아니면 Cloudflare Pages 사용) |
| 파일을 열었더니 글꼴이 살짝 다름 | `file://` 직접 열기에서는 브라우저가 로컬 웹폰트를 막아 OS 기본 글꼴로 대체됨(정상). 배포 주소에서는 Pretendard로 표시됨 |
| 사이트는 뜨는데 앱 카드가 비어 있음 | `assets/js/apps.js`가 `assets/js/main.js`보다 먼저 로드되는지, 파일 경로 대소문자가 정확한지 확인 |
| 새로 올렸는데 예전 화면 | 브라우저 캐시. 강력 새로고침(⌘⇧R / Ctrl⇧R) 또는 GitHub Pages 반영에 1~2분 대기 |
| 앱 아이콘·스크린샷이 깨져 보임 | 출시 앱 이미지는 App Store 실물 자료를 내려받아 로컬에 저장해 둔 것이라 외부 서비스와 무관하게 표시됩니다. 출시 후 스토어 스크린샷을 바꿨다면 같은 파일 이름으로 교체 |
| 공유 카드가 안 보임 | `og:image`는 절대 주소여야 함. 도메인 변경 시 `index.html` 상단 메타 3곳 수정 |

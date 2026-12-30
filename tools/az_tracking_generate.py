#!/usr/bin/env python3
"""AzLabs /go/ 추적 리다이렉트 페이지 생성기.

Cloudflare Web Analytics 는 쿼리스트링을 기록하지 않고 고유 Path 만 집계하므로,
채널(그리고 채널×앱)마다 정적 브리지 페이지 `/go/<channel>/` 와
`/go/<channel>/<appId>/` 를 생성한다. 페이지는 Cloudflare 비콘을 싣고,
load + 약 400ms 뒤 대상 URL 로 location.replace() 한다.

단일 원본(single source of truth):
  - assets/js/tracking.js  → providerToken (숫자, 비어 있으면 미설정)
  - assets/js/apps.js      → 앱별 App Store URL (store.ko)

사용법:
  python3 tools/az_tracking_generate.py                 # 저장소 루트 기준 재생성
  python3 tools/az_tracking_generate.py --dry-run       # 파일 쓰지 않고 요약만
  python3 tools/az_tracking_generate.py --provider-token 123456789 --root /tmp/x
"""
from __future__ import annotations

import argparse
import html
import re
import shutil
import sys
from pathlib import Path

SITE_URL = "https://azlabsapp.com"
CF_TOKEN = "8dab5b59abce4a3faa662ab0fb6bf832"
CF_BEACON = (
    "<!-- Cloudflare Web Analytics -->"
    "<script type='module' src='https://static.cloudflareinsights.com/beacon.min.js' "
    "data-cf-beacon='{\"token\": \"" + CF_TOKEN + "\"}'></script>"
    "<!-- End Cloudflare Web Analytics -->"
)

# ── 경로 정의 ────────────────────────────────────────────────────────────
# 허브 이동(사이트 유입): /go/<channel>/ → https://azlabsapp.com/?utm_source=<channel>
HUB_CHANNELS = [
    ("threads", "Threads"),
    ("ppomppu", "뽐뿌"),
    ("ruliweb", "루리웹"),
    ("blog", "네이버 블로그"),
    ("dreamboat", "드림보트"),
    ("x", "X (Twitter)"),
    ("instagram", "Instagram Reels"),
    ("facebook", "Facebook Reels"),
    ("youtube", "YouTube Shorts"),
    ("web", "웹 (챌린지 페이지)"),
]

# 채널 × 주력 앱 직행(App Store 이동 + ct 캠페인 토큰): /go/<channel>/<appId>/
APP_ROUTES = {
    "threads": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "ppomppu": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "ruliweb": ["zombie", "savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "chiugae", "edgeled", "mintswipe"],
    "blog": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "dreamboat": ["locknote", "savingmoney", "savingmoney-free", "savingmoney-pro", "chiugae", "edgeled", "mintswipe"],
    "x": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "instagram": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "facebook": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "youtube": ["savingmoney", "savingmoney-free", "savingmoney-pro", "locknote", "zombie", "chiugae", "edgeled", "mintswipe"],
    "web": ["savingmoney", "savingmoney-free", "savingmoney-pro", "chiugae", "edgeled", "mintswipe"],
}

# 라우트 키 → 캠페인 ct 접미사 (생략 시 라우트 키 그대로).
# 무소비가계부 3종은 ct 토큰이 30자 제한에 여유 있게 짧은 별칭을 쓴다.
CT_SUFFIX = {
    "savingmoney-free": "smfree",  # 무소비가계부 - 초심플 가계부! (1473729094)
    "savingmoney-pro": "smpro",    # 무소비가계부 (광고제거) (1670071216)
}

# 브리프에서 확정된 앱 ID (apps.js 파싱 결과와 대조)
# chiugae 는 apps.js 의 ssakjeongri 항목(aliases: ['chiugae'])을 가리킨다.
# savingmoney-free / savingmoney-pro 는 apps.js 항목의 trackId 를 라우트 키로 읽는다.
EXPECTED_APP_IDS = {
    "savingmoney": "6841354800",
    "savingmoney-free": "1473729094",
    "savingmoney-pro": "1670071216",
    "locknote": "6847136381",
    "zombie": "6847444009",
    "chiugae": "6851685817",
    "edgeled": "1606739964",
    "mintswipe": "6840821284",
}

CT_RE = re.compile(r"^[a-z0-9_-]{1,30}$")


def sanitize_ct(value: str) -> str:
    """Apple ct 규칙: 소문자/숫자/_/- 만, 최대 30자."""
    s = str(value or "").lower()
    s = re.sub(r"[^a-z0-9_-]+", "_", s)
    s = re.sub(r"_+", "_", s)
    s = s.strip("_-")
    if len(s) > 30:
        s = s[:30].rstrip("_-")
    return s


def load_provider_token(tracking_js: Path) -> str:
    text = tracking_js.read_text(encoding="utf-8")
    m = re.search(r"providerToken\s*:\s*'([^']*)'", text)
    if not m:
        raise SystemExit(f"providerToken 을 {tracking_js} 에서 찾지 못했습니다.")
    token = m.group(1).strip()
    if token and not re.fullmatch(r"[0-9]+", token):
        raise SystemExit(f"providerToken 은 숫자여야 합니다: {token!r}")
    return token


def load_apps(apps_js: Path) -> dict[str, dict]:
    text = apps_js.read_text(encoding="utf-8")
    blocks = re.split(r"\n  \{\n", text)[1:]
    apps: dict[str, dict] = {}
    for block in blocks:
        idm = re.search(r"^\s*id:\s*'([^']+)'", block, re.M)
        sm = re.search(r"store:\s*\{\s*ko:\s*'([^']*)'\s*,\s*en:\s*'([^']*)'\s*\}", block)
        nm = re.search(r"name:\s*\{\s*ko:\s*'([^']*)'\s*,\s*en:\s*'([^']*)'\s*\}", block)
        st = re.search(r"^\s*status:\s*'([^']+)'", block, re.M)
        am = re.search(r"^\s*aliases:\s*\[([^\]]*)\]", block, re.M)
        tm = re.search(r"^\s*trackId:\s*'([^']+)'", block, re.M)
        if not idm:
            continue
        entry = {
            "id": idm.group(1),
            "status": st.group(1) if st else "",
            "name_ko": nm.group(1) if nm else idm.group(1),
            "name_en": nm.group(2) if nm else idm.group(1),
            "store_ko": sm.group(1) if sm else "",
            "store_en": sm.group(2) if sm else "",
        }
        apps[entry["id"]] = entry
        # aliases (예: ssakjeongri → chiugae) 는 /go/ 라우트 키로도 쓸 수 있게 별칭 등록
        if am:
            for alias in re.findall(r"'([^']+)'", am.group(1)):
                apps.setdefault(alias, dict(entry, id=alias))
        # trackId (예: savingmoney_free → savingmoney-free) 도 /go/ 라우트 키로 등록
        if tm:
            apps.setdefault(tm.group(1), dict(entry, id=tm.group(1)))
    return apps


def build_store_url(base: str, pt: str, ct: str, mt: str = "8") -> str:
    """Apple App Store Campaign Link. pt 가 없으면 기본 URL 그대로."""
    if not pt:
        return base
    if not re.fullmatch(r"[0-9]+", pt):
        raise ValueError(f"providerToken must be numeric: {pt!r}")
    if not CT_RE.fullmatch(ct):
        raise ValueError(f"invalid ct token: {ct!r}")
    sep = "&" if "?" in base else "?"
    return f"{base}{sep}pt={pt}&ct={ct}&mt={mt}"


BRIDGE_CSS = """
@font-face{font-family:'Pretendard Variable';font-weight:45 920;font-style:normal;font-display:swap;
  src:url('__PREFIX__assets/fonts/PretendardVariable.woff2') format('woff2-variations'),
      url('__PREFIX__assets/fonts/PretendardVariable.woff2') format('woff2')}
:root{color-scheme:dark}
*{box-sizing:border-box}
html,body{height:100%}
body{margin:0;background:radial-gradient(1100px 560px at 50% -12%,#17223c 0%,#080a10 62%);color:#e8ecf5;
  font-family:'Pretendard Variable',Pretendard,-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",Segoe UI,sans-serif;
  display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;-webkit-font-smoothing:antialiased}
.bridge{width:100%;max-width:420px;text-align:center}
.mark{width:64px;height:64px;margin:0 auto 22px;border-radius:18px;display:flex;align-items:center;justify-content:center;
  font-weight:800;letter-spacing:-.04em;font-size:24px;background:linear-gradient(135deg,#ffb020,#ff5a3c);color:#0b0d12;
  box-shadow:0 14px 44px rgba(255,150,40,.28)}
.eyebrow{font-size:11px;letter-spacing:.28em;color:#8b93a7;margin:0 0 10px;font-weight:600}
h1{font-size:22px;line-height:1.3;margin:0 0 10px;letter-spacing:-.02em;font-weight:800}
.sub{color:#9aa3b8;font-size:14px;line-height:1.65;margin:0 0 24px;word-break:keep-all}
.sub b{color:#e8ecf5;font-weight:700}
.bar{height:4px;border-radius:99px;background:#1a2236;overflow:hidden;margin:0 auto 26px;max-width:220px}
.bar i{display:block;height:100%;width:40%;border-radius:99px;background:linear-gradient(90deg,#ffb020,#ff5a3c);animation:slide 1.1s ease-in-out infinite}
@keyframes slide{0%{transform:translateX(-110%)}100%{transform:translateX(360%)}}
@media (prefers-reduced-motion:reduce){.bar i{animation:none;width:100%}}
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;background:#fff;color:#0b0d12;
  font-weight:700;font-size:14px;text-decoration:none;transition:transform .12s ease}
.btn:active{transform:scale(.97)}
.note{margin:16px 0 0;font-size:12px;color:#6b7389;line-height:1.5}
"""

BRIDGE_SCRIPT = """
(function () {
  var body = document.body;
  var target = body.getAttribute('data-go-target') || '';
  try {
    if (window.AZ_TRACKING && body.getAttribute('data-go-kind') === 'app') {
      target = window.AZ_TRACKING.buildStoreUrl(
        body.getAttribute('data-go-base'),
        body.getAttribute('data-go-app'),
        body.getAttribute('data-go-ct')
      );
    }
  } catch (e) { /* keep baked target */ }
  var link = document.getElementById('goNow');
  if (link && target) link.setAttribute('href', target);

  var fired = false;
  function go() {
    if (fired || !target) return;
    fired = true;
    window.location.replace(target);
  }
  function schedule() { window.setTimeout(go, 400); }

  /* load(비콘 스크립트 포함) 완료 후 400ms 대기 → 비콘 전송 시간 확보 */
  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule);

  /* 탭이 숨겨지면(비콘이 visibilitychange 로 flush 되는 시점) 대기 없이 바로 이동 */
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') go();
  });
})();
"""


def _bridge_page(*, kind: str, title: str, heading: str, sub_html: str, eyebrow: str,
                 target: str, prefix: str, base: str = "", app_id: str = "", ct: str = "") -> str:
    e = html.escape
    attrs = [f'data-go-kind="{e(kind)}"', f'data-go-target="{e(target)}"']
    if kind == "app":
        attrs += [f'data-go-base="{e(base)}"', f'data-go-app="{e(app_id)}"', f'data-go-ct="{e(ct)}"']
    attrs = " ".join(attrs)
    noscript_url = html.escape(target, quote=True)
    css = BRIDGE_CSS.replace("__PREFIX__", prefix)
    return f"""<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#080a10">
<meta name="referrer" content="no-referrer-when-downgrade">
<title>{e(title)}</title>
<link rel="icon" type="image/svg+xml" href="{prefix}assets/img/favicon.svg">
<noscript><meta http-equiv="refresh" content="1;url={noscript_url}"></noscript>
<style>{css}</style>
</head>
<body {attrs}>
<main class="bridge">
  <div class="mark" aria-hidden="true">AZ</div>
  <p class="eyebrow">{e(eyebrow)}</p>
  <h1>{e(heading)}</h1>
  <p class="sub">{sub_html}</p>
  <div class="bar" aria-hidden="true"><i></i></div>
  <a class="btn" id="goNow" href="{e(target)}">바로 열기 <span aria-hidden="true">→</span></a>
  <p class="note">자동으로 이동하지 않으면 위 버튼을 눌러 주세요.</p>
  <noscript><p class="note">JavaScript가 꺼져 있어 1초 뒤 자동으로 이동합니다.</p></noscript>
</main>
<script src="{prefix}assets/js/tracking.js"></script>
<script>{BRIDGE_SCRIPT}</script>
{CF_BEACON}
</body>
</html>
"""


def main() -> int:
    ap = argparse.ArgumentParser(description="Generate AzLabs /go/ tracking bridge pages")
    ap.add_argument("--root", default=None, help="site root (default: repo root next to tools/)")
    ap.add_argument("--provider-token", default=None, help="override providerToken for a test run (not written to tracking.js)")
    ap.add_argument("--dry-run", action="store_true", help="validate only, do not write files")
    args = ap.parse_args()

    root = Path(args.root).resolve() if args.root else Path(__file__).resolve().parent.parent
    tracking_js = root / "assets" / "js" / "tracking.js"
    apps_js = root / "assets" / "js" / "apps.js"
    if not tracking_js.exists() or not apps_js.exists():
        raise SystemExit(f"site root 가 올바르지 않습니다: {root}")

    pt = load_provider_token(tracking_js)
    if args.provider_token is not None:
        pt = args.provider_token.strip()
        if pt and not re.fullmatch(r"[0-9]+", pt):
            raise SystemExit(f"--provider-token 은 숫자여야 합니다: {pt!r}")

    apps = load_apps(apps_js)
    for app_id, expected_num in EXPECTED_APP_IDS.items():
        a = apps.get(app_id)
        if not a:
            raise SystemExit(f"apps.js 에서 앱을 찾지 못했습니다: {app_id}")
        m = re.search(r"/id(\d+)", a["store_ko"])
        if not m or m.group(1) != expected_num:
            raise SystemExit(f"{app_id} App Store URL 불일치: {a['store_ko']} (기대 id{expected_num})")
        if a["status"] != "live":
            raise SystemExit(f"{app_id} 가 live 상태가 아닙니다: {a['status']}")

    go_dir = root / "go"
    routes: list[dict] = []

    # 1) 허브 이동 페이지: /go/<channel>/
    for channel, label in HUB_CHANNELS:
        target = f"{SITE_URL}/?utm_source={channel}"
        routes.append({
            "kind": "hub",
            "path": f"go/{channel}/index.html",
            "url": f"{SITE_URL}/go/{channel}/",
            "channel": channel,
            "target": target,
            "title": "AzLabs — 이동 중…",
            "heading": "AzLabs로 이동 중…",
            "sub_html": f"잠시 후 <b>AzLabs</b> 앱 컬렉션 페이지가 열립니다.",
            "eyebrow": "AZLABS · APP COLLECTION",
            "prefix": "../../",
            "label": label,
        })

    # 2) 채널 × 주력 앱 직행: /go/<channel>/<appId>/
    for channel, app_ids in APP_ROUTES.items():
        for app_id in app_ids:
            app = apps[app_id]
            ct_suffix = CT_SUFFIX.get(app_id, app_id)
            ct = sanitize_ct(f"{channel}_{ct_suffix}")
            if not CT_RE.fullmatch(ct):
                raise SystemExit(f"ct 토큰 부적합: {channel}_{ct_suffix} → {ct!r}")
            base = app["store_ko"]
            target = build_store_url(base, pt, ct)
            routes.append({
                "kind": "app",
                "path": f"go/{channel}/{app_id}/index.html",
                "url": f"{SITE_URL}/go/{channel}/{app_id}/",
                "channel": channel,
                "app": app_id,
                "app_name": app["name_ko"],
                "ct": ct,
                "base": base,
                "target": target,
                "title": f"{app['name_ko']} — App Store로 이동 중…",
                "heading": "App Store로 이동 중…",
                "sub_html": f"잠시 후 <b>{html.escape(app['name_ko'])}</b> App Store 페이지가 열립니다.",
                "eyebrow": "AZLABS · APP STORE",
                "prefix": "../../../",
            })

    # 렌더
    outputs: list[tuple[str, str]] = []
    for r in routes:
        page = _bridge_page(
            kind=r["kind"], title=r["title"], heading=r["heading"], sub_html=r["sub_html"],
            eyebrow=r["eyebrow"], target=r["target"], prefix=r["prefix"],
            base=r.get("base", ""), app_id=r.get("app", ""), ct=r.get("ct", ""),
        )
        outputs.append((r["path"], page))

    # 검증 요약
    ct_rows = [r for r in routes if r["kind"] == "app"]
    for r in ct_rows:
        assert len(r["ct"]) <= 30 and CT_RE.fullmatch(r["ct"]), r["ct"]
    print(f"site root        : {root}")
    print(f"providerToken    : {'(미설정 — 기본 App Store URL 사용)' if not pt else pt[:3] + '…' + pt[-2:] + f' ({len(pt)}자리)'}")
    print(f"routes           : total {len(routes)} (hub {sum(1 for r in routes if r['kind']=='hub')} + app {len(ct_rows)})")
    for r in routes:
        rel = r["path"].replace("index.html", "")
        if r["kind"] == "hub":
            print(f"  /{rel:<28} → {r['target']}")
        else:
            print(f"  /{rel:<28} → ct={r['ct']:<21} ({len(r['ct']):>2}자) → {r['target']}")

    if args.dry_run:
        print("dry-run: 파일을 쓰지 않았습니다.")
        return 0

    if go_dir.exists():
        shutil.rmtree(go_dir)
    for rel_path, page in outputs:
        out = root / rel_path
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(page, encoding="utf-8", newline="\n")

    # robots.txt: /go/ 크롤링 차단 (sitemap.xml 에는 추가하지 않음)
    robots = root / "robots.txt"
    if robots.exists():
        txt = robots.read_text(encoding="utf-8")
        if "Disallow: /go/" not in txt:
            txt = re.sub(r"(User-agent:[ \t]*\*[ \t]*\n(?:Allow:[ \t]*/[ \t]*\n)?)", r"\1Disallow: /go/\n", txt, count=1)
            if "Disallow: /go/" not in txt:
                txt = txt.rstrip("\n") + "\nDisallow: /go/\n"
            robots.write_text(txt, encoding="utf-8", newline="\n")
            print("robots.txt       : Disallow: /go/ 추가")
        else:
            print("robots.txt       : Disallow: /go/ 이미 있음")

    print(f"written          : {len(outputs)} files under {go_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main())

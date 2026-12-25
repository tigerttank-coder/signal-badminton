/* 시그널(signal) 인천여성 배드민턴 모임 — 게임 매칭 보드 · 오프라인 실행용 서비스 워커 (v20.4)
   ------------------------------------------------------------------
   v20.4에서 바뀐 점
   · 📊 오늘 현황 5칸 글씨 확대(자동 운영 화면 · body.qwide 전용) — 라벨 24→38 · 큰 숫자 72→90 · 단위 34→42 · 보조 19→21 ·
     25 | 21 알약 22→22(높이 38→42). 1280×800 에서는 비율대로 라벨 ≈25 · 숫자 ≈59 · 단위 ≈28 · 보조 ≈14.
   · 한게임점수 타일: 위 줄은 '한게임점수' 라벨만 다른 4칸과 똑같이, 25 | 21 알약은 아래 값 줄('25점' 오른쪽)로 내렸습니다
     (타일 전체 클릭 25↔21 전환은 그대로).
   · 타일 간격 10→8 · 타일 좌우 여백 10→6 · 위아래 여백 10→8 (타일 바깥 크기 · #lowerBox 높이·Y좌표 · 코트·대기열·수동 화면·status.html 무변경).
   · fitTodayTiles() — 기기 글꼴 폭이 달라도 넘칠 때만 라벨(5칸 같은 크기)·값·보조를 한 단계씩 줄여 말줄임·겹침 0.
   ------------------------------------------------------------------
   v20.3에서 바뀐 점
   · 1~2코트 꽉 채운 카드의 이름 자동 축소를 엄격 판정(fitTextOverStrict)으로 — 기기 글꼴에서 3자 이름이 딱 1px 넘쳐
     '김…' 말줄임으로 잘리던 문제를 고쳤습니다(scrollWidth > clientWidth 면 한 단계씩 줄임 · 1~2면에만 적용).
     3~6면 코트·대기열·수동 화면·status.html 은 그대로입니다.
   ------------------------------------------------------------------
   v20.2에서 바뀐 점
   · 1~2코트일 때만 코트 카드 2장이 박스 1(높이 652px 고정)을 위아래 꽉 채우고 커집니다 — 2열 × 카드 약 624×632px(@1920).
     헤더(코트 pill 42 · ⇄이동 30 · 타이머 56) · 이름 76px급(잘리면 자동 축소) · VS 61px · [종료] 높이 120 · 글씨 52 · 빈 코트 [대기열에서 투입 →] 도 같은 비율.
     → 3~4면(2×2 · 카드 310px)과 5~6면(3×2)은 v20.1 크기 그대로 · 박스 2·오늘 현황·대기열·수동 화면·status.html 무변경.
   · [종료] 확인 창(경기 종료 확인)을 크게 — 폭 min(680px, 92vw) · 제목 34px · 본문 30/22/21px ·
     하단 [취소] | [경기 종료] 가로 반반(50:50) · 높이 96px · 글씨 34px(600px 이하 폰은 높이 68px · 글씨 24px). 다른 작은 확인 창·수동 화면은 그대로.
   ------------------------------------------------------------------
   v20.1에서 바뀐 점
   · 📊 오늘 현황 타일 보조 문구를 19px·자간 -.3px 로 살짝 낮추고 타일 좌우 여백을 14→10 으로 줄였습니다 —
     라이브(기기 글꼴)에서 '경기당 15분 · 누르면 전환' · '남은 22경기 ÷ 4면 × 15분' 이 말줄임(…)으로 잘리지 않게.
     (v20 의 3박스·큰 버튼·글자 크기·Y좌표 고정은 그대로)
   ------------------------------------------------------------------
   v20에서 바뀐 점 (자동 운영 화면 · body.qwide 전용 — 수동 화면·status.html 무변경)
   · 3박스 화면 — 왼쪽 위 ① 코트 박스 · 왼쪽 아래 ② 지각·휴식·조퇴 + 오늘 현황을 하나로 합친 큰 박스 · 오른쪽 ③ 매칭 대기열 1열.
     ① 코트 박스는 2×2 틀 고정(1~4면, 5~6면 3×2) · 옅은 패널 톤 배경 · 2px 테두리 · 모서리 20 · 안쪽 여백 8, 코트 행 높이 363→310.
     ② 큰 박스(높이 437)는 지각·휴식·조퇴 줄(154)과 오늘 현황 타일 줄(245)을 간격 10px 로 위아래 배치(외곽 테두리·그림자·모서리 하나).
   · ⏰ 지각·😴 휴식·🏃 조퇴 = 큰 액션 버튼 — 상단 제목 줄(⏰ 지각 · 😴 휴식 · 🏃 조퇴)과 이름 칩 줄, 오른쪽 안내 글씨를 숨기고(기능·핸들러는 유지)
     카드 3장이 패널 높이를 꽉 채워 위아래 가운데 정렬 · 이모지 44px · 제목 50px · 명수 배지 30px(오른쪽 정렬) · 설명 27px
     (‘앞 경기부터 대타’ / ‘체크한 경기만’ / ‘남은 경기 전부’). 카드를 누르면 그 유형이 미리 선택된 대타 처리 창이 열립니다.
   · 📊 오늘 현황 — 상단 제목 줄(📊 오늘 현황)도 숨기고 타일 5개가 남는 높이(245)를 꽉 채워 세로 가운데 정렬.
     라벨 24px · 큰 숫자 72px(1280×800에서는 비율대로 ≈47px) · 단위 34px · 보조 20px · 25 | 21 알약 22px(높이 38).
     타일 5개 구성과 25↔21점 토글·예상종료 계산은 그대로입니다.
   · 설계 높이 계산(updateQwideScale)은 v19.1과 같음(전체 1127) — 1920×1200에서 --qu=1, 1280×800에서 --qu≈0.656.
     그래서 1~6면 어느 코트 수에서도 큰 박스 2·오늘 현황의 Y좌표가 변하지 않습니다.
   ------------------------------------------------------------------
   v19.1에서 바뀐 점
   · 🏟️ 자동 운영 화면의 코트 틀을 2×2(4코트) 기본으로 고정했습니다 — 코트가 1~4면이어도 항상 2열×2행
     (2면이면 윗줄 코트 1·2, 아랫줄 두 칸은 조용한 빈 공간) · 5~6면은 3열×2행 그대로.
     → 1~6면 어느 코트 수에서도 ⏰ 지각·😴 휴식·🏃 조퇴 패널과 📊 오늘 현황 패널의 Y좌표가 변하지 않습니다.
   · [종료] 버튼 글씨를 32px(굵게 800 · 높이 78)로 키워 내멋대로78 v79.8과 같은 가시성으로 맞췄습니다
     (옛 태블릿 규칙의 17px이 우선하던 문제를 선택자 우선순위로 수정 · 1280×800에서는 비율대로 ≈21px).
   · 코트 머리의 ⚡이벤트 배지를 숨겼습니다 — 이벤트 경기가 올라가면 타이머(00:21·105:27)가 잘리던 자리를 비웁니다.
     이벤트 기능·대기열 배지·이벤트 코트의 은은한 배경과 번호색은 그대로입니다.
   · 📊 오늘 현황 '한게임점수' 타일을 내멋대로78 v79.8과 같이 25 | 21 알약 토글 배지와
     '경기당 15분 · 누르면 전환' / '경기당 12분 · 누르면 전환' 보조 문구로 맞췄습니다(시그널 색 #0D5C3A · 기능 변화 없음).
   ------------------------------------------------------------------
   v19에서 바뀐 점
   · 🏟️ 자동 운영 화면([🗂️ 대기열 넓게], 901px 이상)을 새 레이아웃으로 바꿨습니다.
     왼쪽은 코트 4면 2×2(카드 634×363) · 5~6면은 3×2(419×363) — 코트 카드 v2(코트 번호 pill · ⇄ 이동 · 타이머 /
     좌 2명 위아래 | 큰 VS | 우 2명 위아래 / 아래 가로 꽉 찬 큰 [종료], 빈 코트는 점선 2×2 + [대기열에서 투입 →]).
     오른쪽은 매칭 대기열 1열(600×128, 이름 36px+, 다음 입장 배지, 대타 3색 칩, 내부 스크롤 + '▼ 나머지 N장은 스크롤').
     종목 문구·종목색 없이 시그널 중립 톤(#EDF5F1·#FFFFFF·#D5E7DF·#0D5C3A·#E6F8F1·#9FE3C8·#10B981·#0B8A60·#B4402F)만 씁니다.
   · ⏰ 지각 · 😴 휴식 · 🏃 조퇴 패널 — 카드를 누르면 대타 처리 창이 그 유형이 미리 선택된 채 열리고,
     이름 칩을 누르면 그 대상까지 미리 골라집니다. 대타 확정 시 자리별 원래 대상자(subFrom)를 함께 저장합니다.
   · 📊 오늘 현황 5타일 — 참여인원 · 종료경기(5분 미만 취소·게임수 제외 빼고) · 남은경기 · 한게임점수(25점↔21점 토글) · 예상종료.
     한게임점수 25점 = 경기당 15분 · 21점 = 경기당 12분, 예상종료 = 지금 + ceil(남은 경기 ÷ 코트 수) × 그 분(30초마다 다시 계산).
     한게임점수(gamePoint)와 subFrom 은 새로고침·기기 이어받기·현황 스냅샷에도 함께 저장됩니다.
   · 수동 화면·실시간 현황(status.html)·기존 시그널 기능(고정 명단 32명 · 게스트 G · 띵동 음성 · v18 [대타 이름 ▾] 직접 선택 · 🎲 다시 뽑기)은 그대로입니다.
   ------------------------------------------------------------------
   v18에서 바뀐 점
   · 🔄 대타 처리를 '참석자 중에서 직접 고르기'로 바꿨습니다.
     경기마다 자동 추천을 먼저 넣어 두고, 경기 오른쪽 [대상 → 대타 ▾] 배지를 누르면
     오늘 입장한 참석자(활성 회원) 목록이 큰 글씨 그리드(폰 2열 · 태블릿 3열)로 펼쳐집니다.
     같은 경기에 이미 들어 있는 선수(대상 본인 포함)는 맨 뒤에 '이 경기 출전'으로 구분해 보여주고,
     다른 경기 대타로 이미 뽑힌 사람은 'N번 대타' 태그를 붙입니다.
     직접 고른 대타는 체크·모드 전환에도 유지되고, [🎲 다시 뽑기]로 자동 추천으로 되돌릴 수 있습니다.
   · 대타 모달의 대상 선수 목록·참석자 목록·대타 배지 글씨를 태블릿 21px · 폰 20px로 키웠습니다
     (행 최소 높이 62~68px, 글자가 바스 밖으로 넘치지 않게 줄바꿈).
   ------------------------------------------------------------------
   v17에서 바뀐 점
   · 고정 명단에서 '전혜정' 님을 뺐습니다 — 기본 명단은 32명이 되고, 이미 저장해 둔 기기의
     고정 멤버에서도 보드를 열 때 한 번만 빠집니다(fmDelJeon1 기억, 직접 다시 추가하면 또 지우지 않음).
     입장 표시는 이제 0/32 로 시작합니다.
   ------------------------------------------------------------------
   v16에서 바뀐 점
   · 대기열 대타 칩(지각 주황·휴식 보라·조퇴 파랑)의 글자를 박스 정중앙에 앉혔습니다.
     옆 일반 이름과 글자 밑선을 맞추고(vertical-align:baseline), 위/아래 여백은 기기 글꼴을 재서 정합니다.
   · 대타 표시(subs)를 현황 스냅샷에 실어 보내고 서버 현황에서도 이어받습니다 — 기기를 바꿔도 그대로,
     회원용 현황 페이지(status.html)에도 같은 3색과 범례가 보입니다.
   ------------------------------------------------------------------
   v15에서 바뀐 점
   · 대기열 카드(.qcard)에서 대타로 들어간 선수 이름만 3색으로 구분 표시합니다.
     ⏰ 지각 = 주황(#d97706) · 😴 휴식 = 보라(#7c3aed) · 🏃 조퇴 = 파랑(#2563eb)(은은한 배경 칩).
     일반 선수는 그대로 검정(var(--ink)), 코트 카드는 손대지 않습니다.
     표시는 대기열 경기마다 subs=[{id,type}]로 저장되어 새로고침·기기 이어받기에도 유지됩니다.
   ------------------------------------------------------------------
   v14에서 바뀐 점
   · 🔄 대타 투입 — 상단 버튼(또는 선수 카드 ⋯ → 🔄 대타 처리)으로 지각·휴식·조퇴를 처리하고,
     빈 대진 자리는 대타를 알아서 골라 '대상 → 대타'로 보여 준 뒤 [✅ 대타 확정]으로 바꿉니다.
     후보는 활성 회원 중 '빡겜' 우선, 없으면 활성 회원 전체(후보 0명이 되지 않게).
   · ☕ 전체 휴식 — 상단 [▶ 진행중] → [⏸ 바로 휴식] / [🏁 이번 타임 완료 후 휴식].
     예약·휴식 중에는 빨간 ⏸ 버튼, 코트가 비면 가운데 ☕ 잠시 휴식 중 창 + [▶ 진행 재개].
   · 🏸 준비 완료 & 순차 코트 투입 — 🚀 대진표대로 대기열 등록 직후 코트를 비워 둔 채
     [🏸 준비 완료!] 창을 띄우고, [▶ 경기 시작하기]를 누르면 1코트씩 차례로 투입합니다
     (띵동 + 호명이 끝난 뒤 700ms · 음성 OFF 1200ms · 안전 6500ms).
   ------------------------------------------------------------------
   v13에서 바뀐 점
   · 🧪 테스트 인원이 가상 이름(테스트00 · 김민준 …)을 만들지 않고 '고정 멤버 33명'에서 채워집니다.
     아직 입장하지 않은 고정 멤버를 명단 순서대로 먼저 넣고, 목표 인원(코트×10명)에 모자라는 만큼만
     게스트(테스트01G · 테스트02G …)로 채웁니다.
   ------------------------------------------------------------------
   · 이 보드는 내멋대로78·일반용 세트와 저장소·데이터가 완전히 분리된 세 번째 세트입니다.
   · 캐시 이름은 signal-badminton-v20.4 하나만 씁니다(다른 보드의 캐시와 섞이지 않습니다).
   · 화면(index.html·status.html)은 항상 네트워크에서 새로 받고, 성공하면 캐시를 갈아 끼우며,
     오프라인일 때만 캐시본을 씁니다. 설치 즉시 skipWaiting, 활성화 때 예전 캐시 정리 + clients.claim().
*/

const VERSION = 'v20.4';
const CACHE = 'signal-badminton-v20.4';

const PAGES = ['./index.html', './status.html'];
const ASSETS = [
  './',
  './index.html',
  './status.html',
  './manifest.webmanifest',
  './icon.svg',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png'
];

/* 주소에서 쿼리·해시를 떼어 낸 캐시 열쇠 */
function canon(href) {
  try {
    const u = new URL(href, self.location.href);
    return u.origin + u.pathname;
  } catch (e) { return href; }
}

/* 화면(HTML) 요청인지 — 홈 화면에 추가한 앱의 시작 주소('./')도 포함 */
function isPage(url) {
  const p = url.pathname;
  return p.endsWith('/') || p.endsWith('/index.html') || p.endsWith('/status.html') ||
         p.endsWith('/status');
}

/* 응답을 캐시에 넣을 수 있는지 */
function cacheable(res) {
  return !!res && res.status === 200 && (res.type === 'basic' || res.type === 'default');
}

/* ------------------------------ install ------------------------------ */
self.addEventListener('install', function (e) {
  e.waitUntil((async function () {
    const c = await caches.open(CACHE);
    /* 한 개가 실패해도 나머지는 담도록 하나씩 받습니다. 받을 때도 캐시를 건너뜁니다. */
    await Promise.all(ASSETS.map(async function (u) {
      try {
        const res = await fetch(new Request(u, { cache: 'reload' }));
        if (cacheable(res)) await c.put(canon(u), res.clone());
      } catch (err) { /* 오프라인이면 다음 방문 때 채워집니다 */ }
    }));
    await self.skipWaiting();
  })());
});

/* ------------------------------ activate ------------------------------ */
self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    const keys = await caches.keys();
    await Promise.all(keys.filter(function (k) { return k !== CACHE; })
                          .map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
    /* 열려 있는 화면이 있으면 새 워커가 맡았다고 알려 줍니다 */
    const list = await self.clients.matchAll({ type: 'window' });
    list.forEach(function (cl) { try { cl.postMessage({ type: 'sw-activated', version: VERSION }); } catch (err) {} });
  })());
});

/* ------------------------------ fetch ------------------------------ */
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;   // 외부(구글 시트·Apps Script)는 그대로

  const key = canon(url.href);

  /* 1) 화면(HTML) — 네트워크 먼저, 실패할 때만 캐시 */
  if (isPage(url) || req.mode === 'navigate') {
    e.respondWith((async function () {
      try {
        const res = await fetch(req, { cache: 'no-store' });
        if (cacheable(res)) {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) {
            c.put(key, copy).catch(function () {});
          }).catch(function () {});
        }
        return res;
      } catch (err) {
        let hit = await caches.match(key);
        if (!hit) hit = await caches.match(req);
        if (hit) return hit;
        const p = url.pathname;
        if (p.endsWith('/status.html') || p.endsWith('/status')) hit = await caches.match(canon('./status.html'));
        if (!hit) hit = await caches.match(canon('./index.html'));
        if (hit) return hit;
        return new Response(
          '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
          '<body style="font-family:system-ui;padding:28px 20px;line-height:1.7;color:#0d1a2b">' +
          '<b>오프라인이라 화면을 열지 못했어요.</b><br>와이파이(또는 데이터)를 켠 뒤 새로고침해 주세요.</body>',
          { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }
    })());
    return;
  }

  /* 2) 아이콘·매니페스트 같은 고정 파일 — 캐시 먼저(빠름), 뒤에서 최신본으로 갱신 */
  e.respondWith((async function () {
    const hit = await caches.match(key);
    const net = fetch(req, { cache: 'no-store' }).then(function (res) {
      if (cacheable(res)) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(key, copy).catch(function () {}); }).catch(function () {});
      }
      return res;
    }).catch(function () { return null; });
    if (hit) { net.catch(function () {}); return hit; }
    const res = await net;
    if (res) return res;
    return new Response('', { status: 504 });
  })());
});

/* 새 워커로 바뀌면 화면에 알림(선택) */
self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'skip-waiting') self.skipWaiting();
});

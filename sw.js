const CACHE = 'takken-gym-v27'; // 2026-12-29 oc.js にアフィ導線の表示計測(aff_cta_view)を追加。// 2026-12-28 J1843 oc.js に演習計測(quiz_start/quiz_10_done/home_to_quiz)を追加。// 2026-12-14 J1484 いま得な情報の鮮度(プライシングジャパン東京①・オンライン宅建学校1/17の締切を過去形)。// 2026-12-13 J1563 利用者視点監査(takken面11-20): ichimon-daily.js に分野別ページの回答後スクロール、カード表示表の1列目折り返し、千葉県の手数料(電子申請は電子納付のみ・証紙は12月末まで)ほか。 // 2026-12-13 J1560 ichimon-daily.js に回答後スクロール（判定・解説を画面内へ）を追加。 // 2026-12-11 J1343 blog/takken-jitsumu-koushu-hikaku の日本宅建学院18,000円・12月11日までを終了の過去形＋現在値18,500円・12月25日までへ更新。 // 2026-12-05 J1281 blog/takken-jitsumu-koushu-hikaku の期限切れ特典文言を現在値へ更新。 // 2026-12-04 CTA基盤（cta.css・cta-tokens.css・cta.js）を追加。これらを編集したら版数を上げる。 // 2026-12-02 J1173 /ja-phrase.js（日本語改行）を追加。ja-phrase.js を編集したらこの版数を上げる。 // 2026-11-30 J937 ichimon-progress.js に保存トースト・legal.v2.css 追加。 // 2026-09-14 ichimon-daily.js 新設・ichimon-progress.js の見出し探索を直下に限定。 // 2026-09-14 oc.js を全社共通版に統一＋達成度を /ichimon-progress.js に分離。oc.js / jikan.js / ichimon-progress.js を編集したら必ずこの版数を上げる（fetchはキャッシュ優先のため古い版が残る）
// URLは必ず200を返す正規形（.html なし）で並べる。.html を書くと308リダイレクトを踏む。
const ASSETS = ['/', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png', '/icon-180.png', '/legal.css', '/legal.v2.css', '/jikan.js', '/ja-phrase.js', '/about', '/privacy', '/disclaimer', '/contact', '/og.png', '/courses/', '/ichimon/', '/ichimon/gyoho', '/ichimon/kenri', '/ichimon/horei', '/ichimon/zei', '/blog/takken-dokugaku-benkyohou', '/blog/takken-benkyo-jikan'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;
  // ページ本体はネット優先（更新を確実に反映）→ オフライン時はキャッシュ
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put('/', cp)); return r; })
        .catch(() => caches.match('/'))
    );
    return;
  }
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(r => {
      const cp = r.clone(); caches.open(CACHE).then(c => c.put(req, cp)); return r;
    }).catch(() => hit))
  );
});

// SMMM Sınavı çevrimdışı çalışma (servis çalışanı). Flutter'ın kendi servis çalışanı kullanılmaz (bkz. flutter_bootstrap.js).
//  - Önce ağ: her dosya sunucuyla doğrulanır (cache: 'no-cache' → değişmemişse 304, az veri). Böylece yeni sürüm yayımlanınca
//    eski ve yeni dosyalar karışmaz ve güncelleme hemen gelir.
//  - Ağ yoksa ya da yanıt GECİKME ms içinde gelmezse son indirilen kopya açılır (zayıf mobil bağlantıda boş ekranda kalınmaz).
//  - Kurulumda uygulamanın bütün dosyaları önbelleğe alınır: ilk açılıştan sonra internetsiz de çalışır.
// Önbelleğe giren içerik dosyaları şifrelidir; çözme anahtarı sitede bulunmaz (etkinleştirme kodundan gelir).
// 20261211-1712-59784352 ve __SMMM_DOSYALAR__ değerlerini web_yayinla.ps1 yazar.
const SURUM = '20261211-1712-59784352';
const ONBELLEK = 'smmm-v3';
const DOSYALAR = (() => {
  try {
    return JSON.parse("[\"\", \"apple-touch-icon-precomposed.png\", \"apple-touch-icon.png\", \"assets/AssetManifest.bin\", \"assets/AssetManifest.bin.json\", \"assets/assets/fonts/Nunito-Bold.ttf\", \"assets/assets/fonts/Nunito-ExtraBold.ttf\", \"assets/assets/fonts/Nunito-Regular.ttf\", \"assets/assets/fonts/Nunito-SemiBold.ttf\", \"assets/assets/icerik/DEN_B01.json\", \"assets/assets/icerik/DEN_B02.json\", \"assets/assets/icerik/DEN_B03.json\", \"assets/assets/icerik/DEN_B04.json\", \"assets/assets/icerik/DEN_B05.json\", \"assets/assets/icerik/DEN_B06.json\", \"assets/assets/icerik/DEN_B07.json\", \"assets/assets/icerik/DEN_B08.json\", \"assets/assets/icerik/DEN_D1.json\", \"assets/assets/icerik/DEN_D2.json\", \"assets/assets/icerik/DEN_D3.json\", \"assets/assets/icerik/DEN_D4.json\", \"assets/assets/icerik/DEN_D5.json\", \"assets/assets/icerik/DEN_T2026_1.json\", \"assets/assets/icerik/DEN_T2026_2.json\", \"assets/assets/icerik/DEN_T2026_3.json\", \"assets/assets/icerik/FM_B01.json\", \"assets/assets/icerik/FM_B01_EK.json\", \"assets/assets/icerik/FM_B02.json\", \"assets/assets/icerik/FM_B03.json\", \"assets/assets/icerik/FM_B04.json\", \"assets/assets/icerik/FM_B05.json\", \"assets/assets/icerik/FM_B06.json\", \"assets/assets/icerik/FM_B07.json\", \"assets/assets/icerik/FM_B08.json\", \"assets/assets/icerik/FM_D1.json\", \"assets/assets/icerik/FM_D2.json\", \"assets/assets/icerik/FM_D3.json\", \"assets/assets/icerik/FM_D4.json\", \"assets/assets/icerik/FM_D5.json\", \"assets/assets/icerik/FM_T2026_1.json\", \"assets/assets/icerik/FM_T2026_2.json\", \"assets/assets/icerik/FM_T2026_3.json\", \"assets/assets/icerik/FTA_B01.json\", \"assets/assets/icerik/FTA_B02.json\", \"assets/assets/icerik/FTA_B03.json\", \"assets/assets/icerik/FTA_B04.json\", \"assets/assets/icerik/FTA_B05.json\", \"assets/assets/icerik/FTA_B06.json\", \"assets/assets/icerik/FTA_B07.json\", \"assets/assets/icerik/FTA_B08.json\", \"assets/assets/icerik/FTA_D1.json\", \"assets/assets/icerik/FTA_D2.json\", \"assets/assets/icerik/FTA_D3.json\", \"assets/assets/icerik/FTA_D4.json\", \"assets/assets/icerik/FTA_D5.json\", \"assets/assets/icerik/FTA_T2026_1.json\", \"assets/assets/icerik/FTA_T2026_2.json\", \"assets/assets/icerik/FTA_T2026_3.json\", \"assets/assets/icerik/HUK_B01.json\", \"assets/assets/icerik/HUK_B02.json\", \"assets/assets/icerik/HUK_B03.json\", \"assets/assets/icerik/HUK_B04.json\", \"assets/assets/icerik/HUK_B05.json\", \"assets/assets/icerik/HUK_B06.json\", \"assets/assets/icerik/HUK_B07.json\", \"assets/assets/icerik/HUK_B08.json\", \"assets/assets/icerik/HUK_B09.json\", \"assets/assets/icerik/HUK_D1.json\", \"assets/assets/icerik/HUK_D2.json\", \"assets/assets/icerik/HUK_D3.json\", \"assets/assets/icerik/HUK_D4.json\", \"assets/assets/icerik/HUK_D5.json\", \"assets/assets/icerik/HUK_T2026_1.json\", \"assets/assets/icerik/HUK_T2026_2.json\", \"assets/assets/icerik/HUK_T2026_3.json\", \"assets/assets/icerik/kaynaklar.json\", \"assets/assets/icerik/MAL_B01.json\", \"assets/assets/icerik/MAL_B02.json\", \"assets/assets/icerik/MAL_B03.json\", \"assets/assets/icerik/MAL_B04.json\", \"assets/assets/icerik/MAL_B05.json\", \"assets/assets/icerik/MAL_B06.json\", \"assets/assets/icerik/MAL_B07.json\", \"assets/assets/icerik/MAL_B08.json\", \"assets/assets/icerik/MAL_B09.json\", \"assets/assets/icerik/MAL_B10.json\", \"assets/assets/icerik/MAL_D1.json\", \"assets/assets/icerik/MAL_D2.json\", \"assets/assets/icerik/MAL_D3.json\", \"assets/assets/icerik/MAL_D4.json\", \"assets/assets/icerik/MAL_D5.json\", \"assets/assets/icerik/MAL_T2026_1.json\", \"assets/assets/icerik/MAL_T2026_2.json\", \"assets/assets/icerik/MAL_T2026_3.json\", \"assets/assets/icerik/manifest.json\", \"assets/assets/icerik/MES_B01.json\", \"assets/assets/icerik/MES_B02.json\", \"assets/assets/icerik/MES_B03.json\", \"assets/assets/icerik/MES_B04.json\", \"assets/assets/icerik/MES_D1.json\", \"assets/assets/icerik/MES_D2.json\", \"assets/assets/icerik/MES_D3.json\", \"assets/assets/icerik/MES_D4.json\", \"assets/assets/icerik/MES_D5.json\", \"assets/assets/icerik/MES_T2026_1.json\", \"assets/assets/icerik/MES_T2026_2.json\", \"assets/assets/icerik/MES_T2026_3.json\", \"assets/assets/icerik/REH_00.json\", \"assets/assets/icerik/REH_01.json\", \"assets/assets/icerik/REH_02.json\", \"assets/assets/icerik/REH_03.json\", \"assets/assets/icerik/REH_04.json\", \"assets/assets/icerik/REH_05.json\", \"assets/assets/icerik/REH_06.json\", \"assets/assets/icerik/REH_07.json\", \"assets/assets/icerik/REH_08.json\", \"assets/assets/icerik/REH_09.json\", \"assets/assets/icerik/REH_10.json\", \"assets/assets/icerik/REH_11.json\", \"assets/assets/icerik/SPK_B01.json\", \"assets/assets/icerik/SPK_B01_EK.json\", \"assets/assets/icerik/SPK_B02.json\", \"assets/assets/icerik/SPK_B02_EK.json\", \"assets/assets/icerik/SPK_B03.json\", \"assets/assets/icerik/SPK_B03_EK.json\", \"assets/assets/icerik/SPK_B04.json\", \"assets/assets/icerik/SPK_B04_EK.json\", \"assets/assets/icerik/SPK_B05.json\", \"assets/assets/icerik/SPK_B05_EK.json\", \"assets/assets/icerik/SPK_B06.json\", \"assets/assets/icerik/SPK_B06_EK.json\", \"assets/assets/icerik/SPK_B07.json\", \"assets/assets/icerik/SPK_B07_EK.json\", \"assets/assets/icerik/SPK_B08.json\", \"assets/assets/icerik/SPK_B08_EK.json\", \"assets/assets/icerik/SPK_D1.json\", \"assets/assets/icerik/SPK_D10.json\", \"assets/assets/icerik/SPK_D2.json\", \"assets/assets/icerik/SPK_D3.json\", \"assets/assets/icerik/SPK_D4.json\", \"assets/assets/icerik/SPK_D5.json\", \"assets/assets/icerik/SPK_D6.json\", \"assets/assets/icerik/SPK_D7.json\", \"assets/assets/icerik/SPK_D8.json\", \"assets/assets/icerik/SPK_D9.json\", \"assets/assets/icerik/SPK_T2026_1.json\", \"assets/assets/icerik/SPK_T2026_2.json\", \"assets/assets/icerik/SPK_T2026_3.json\", \"assets/assets/icerik/VER_B01.json\", \"assets/assets/icerik/VER_B01_EK.json\", \"assets/assets/icerik/VER_B02.json\", \"assets/assets/icerik/VER_B02_EK.json\", \"assets/assets/icerik/VER_B03.json\", \"assets/assets/icerik/VER_B03_EK.json\", \"assets/assets/icerik/VER_B04.json\", \"assets/assets/icerik/VER_B04_EK.json\", \"assets/assets/icerik/VER_B05.json\", \"assets/assets/icerik/VER_B05_EK.json\", \"assets/assets/icerik/VER_B06.json\", \"assets/assets/icerik/VER_B06_EK.json\", \"assets/assets/icerik/VER_B07.json\", \"assets/assets/icerik/VER_B07_EK.json\", \"assets/assets/icerik/VER_B08.json\", \"assets/assets/icerik/VER_B08_EK.json\", \"assets/assets/icerik/VER_B09.json\", \"assets/assets/icerik/VER_D1.json\", \"assets/assets/icerik/VER_D2.json\", \"assets/assets/icerik/VER_D3.json\", \"assets/assets/icerik/VER_D4.json\", \"assets/assets/icerik/VER_D5.json\", \"assets/assets/icerik/VER_T2026_1.json\", \"assets/assets/icerik/VER_T2026_2.json\", \"assets/assets/icerik/VER_T2026_3.json\", \"assets/assets/simge/abacus.png\", \"assets/assets/simge/balance_scale.png\", \"assets/assets/simge/bank.png\", \"assets/assets/simge/bar_chart.png\", \"assets/assets/simge/bookmark.png\", \"assets/assets/simge/books.png\", \"assets/assets/simge/briefcase.png\", \"assets/assets/simge/bullseye.png\", \"assets/assets/simge/card_index_dividers.png\", \"assets/assets/simge/chart_increasing.png\", \"assets/assets/simge/gear.png\", \"assets/assets/simge/graduation_cap.png\", \"assets/assets/simge/high_voltage.png\", \"assets/assets/simge/joker.png\", \"assets/assets/simge/light_bulb.png\", \"assets/assets/simge/locked_with_key.png\", \"assets/assets/simge/magnifying_glass_tilted_left.png\", \"assets/assets/simge/memo.png\", \"assets/assets/simge/newspaper.png\", \"assets/assets/simge/open_book.png\", \"assets/assets/simge/party_popper.png\", \"assets/assets/simge/puzzle_piece.png\", \"assets/assets/simge/seedling.png\", \"assets/assets/simge/smmm_logo.png\", \"assets/assets/simge/speaker_high_volume.png\", \"assets/assets/simge/stopwatch.png\", \"assets/assets/simge/trophy.png\", \"assets/assets/simge/umbrella.png\", \"assets/FontManifest.json\", \"assets/fonts/fallback/Roboto-Regular.ttf\", \"assets/fonts/MaterialIcons-Regular.otf\", \"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf\", \"assets/packages/material_ui/shaders/ink_sparkle.frag\", \"assets/shaders/ink_sparkle.frag\", \"assets/shaders/stretch_effect.frag\", \"canvaskit/canvaskit.js\", \"canvaskit/canvaskit.wasm\", \"favicon.png\", \"flutter.js\", \"flutter_bootstrap.js\", \"icons/apple-touch-icon-120.png\", \"icons/apple-touch-icon-152.png\", \"icons/apple-touch-icon-167.png\", \"icons/apple-touch-icon-180.png\", \"icons/apple-touch-icon.png\", \"icons/Icon-192.png\", \"icons/Icon-512.png\", \"icons/Icon-maskable-192.png\", \"icons/Icon-maskable-512.png\", \"main.dart.js\", \"manifest.json\"]");
  } catch (_) {
    return [];
  }
})();
const GECIKME = 5000;
const KAPSAM = new URL('./', self.location).pathname; // /smmm/
// Önbelleğe alınmayan, her zaman ağdan okunan dosyalar.
const AGDAN = new Set(['surum.txt', 'sw.js']);

const adres = (yol) => new URL(yol, self.registration.scope).href;

// Chrome/Edge (Chromium) CanvasKit'in kendi sürümünü (canvaskit/chromium/) kullanır; Safari ve diğerleri canvaskit/'in kendisini.
// Ön yüklemede yalnızca bu tarayıcının kullanacağı sürüm indirilir (iPhone'da gereksiz 3 MB inmez).
const chromium = (() => {
  try {
    const m = self.navigator.userAgentData;
    return !!(m && m.brands && m.brands.some((b) => b.brand === 'Chromium'));
  } catch (_) {
    return false;
  }
})();
const onYuklenecek = () =>
  DOSYALAR.map((yol) => (chromium && yol.startsWith('canvaskit/canvaskit.') ? yol.replace('canvaskit/', 'canvaskit/chromium/') : yol));

self.addEventListener('install', (e) => {
  self.skipWaiting();
  // Ön yükleme 60 sn'yi aşarsa kurulum yine tamamlanır; kalan dosyalar kullanıldıkça önbelleğe girer.
  const yukle = caches.open(ONBELLEK).then((c) =>
    Promise.all(
      onYuklenecek().map((yol) =>
        fetch(adres(yol), { cache: 'no-cache' })
          .then((y) => (y.ok ? c.put(adres(yol), y) : null))
          .catch(() => null)
      )
    )
  );
  e.waitUntil(Promise.race([yukle, new Promise((coz) => setTimeout(coz, 60000))]));
});

self.addEventListener('activate', (e) =>
  e.waitUntil(
    (async () => {
      // Bu uygulamanın eski önbellekleri silinir (eski sürümler içerik anahtarını uygulama dosyasında taşıyordu).
      for (const ad of await caches.keys()) {
        if (ad !== ONBELLEK && (ad.startsWith('smmm-') || ad.startsWith('bd-'))) await caches.delete(ad);
      }
      // Aynı adreste (emekci67.github.io) başka Flutter uygulamaları olabilir: Flutter'ın eski önbelleklerinden yalnızca
      // bu uygulamanın eski adreslerine (/smmm/, /smmm-sinavi/) ait kayıtlar silinir.
      for (const ad of ['flutter-app-cache', 'flutter-temp-cache', 'flutter-app-manifest']) {
        if (!(await caches.has(ad))) continue;
        const c = await caches.open(ad);
        for (const istek of await c.keys()) {
          const yol = new URL(istek.url).pathname;
          if (yol.startsWith(KAPSAM) || yol.startsWith('/smmm-sinavi/')) await c.delete(istek);
        }
      }
      // Yeni sürümde artık bulunmayan dosyalar önbellekten çıkarılır.
      if (DOSYALAR.length) {
        const gecerli = new Set([...DOSYALAR, ...onYuklenecek()].map(adres));
        const c = await caches.open(ONBELLEK);
        for (const istek of await c.keys()) {
          const u = new URL(istek.url);
          if (!gecerli.has(u.origin + u.pathname)) await c.delete(istek);
        }
      }
      await self.clients.claim();
    })()
  )
);

self.addEventListener('fetch', (e) => {
  const istek = e.request;
  if (istek.method !== 'GET' || istek.headers.has('range')) return;
  const u = new URL(istek.url);
  if (u.origin !== self.location.origin || !u.pathname.startsWith(KAPSAM)) return;
  const yol = u.pathname.slice(KAPSAM.length);
  if (AGDAN.has(yol)) return;
  // Sayfa açılışı (navigate) ve ana sayfa tek anahtarda tutulur: /smmm/, /smmm/index.html, /smmm/?... hepsi aynı kopyayı kullanır.
  const anahtar = istek.mode === 'navigate' || yol === '' || yol === 'index.html' ? adres('./') : u.origin + u.pathname;
  e.respondWith(agVeyaOnbellek(anahtar, istek.mode === 'navigate'));
});

async function agVeyaOnbellek(anahtar, sayfa) {
  const c = await caches.open(ONBELLEK);
  const ag = fetch(anahtar, { cache: 'no-cache', credentials: 'same-origin' }).then((y) => {
    if (y.ok && y.type === 'basic') c.put(anahtar, y.clone()).catch(() => {});
    return y;
  });
  const kopya = await c.match(anahtar);
  if (!kopya) {
    // Önbellekte yoksa ağı bekleriz; o da yoksa sayfa için anlaşılır bir mesaj döner.
    return ag.catch(() => (sayfa ? cevrimdisiSayfa() : Response.error()));
  }
  // Önbellekte varsa: ağ GECIKME içinde (ve başarılı) yanıt verirse yeni dosya, vermezse kayıtlı kopya.
  return Promise.race([
    ag.then((y) => (y.ok ? y : kopya)).catch(() => kopya),
    new Promise((coz) => setTimeout(() => coz(kopya), GECIKME)),
  ]);
}

function cevrimdisiSayfa() {
  const html =
    '<!DOCTYPE html><html lang="tr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="background:#0E1322;color:#E8EAF6;font:16px/1.5 -apple-system,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100vh;margin:0;text-align:center;padding:24px;box-sizing:border-box">' +
    '<div><h2>İnternet bağlantısı yok</h2><p>SMMM Sınavı ilk açılışta internetten indirilir. Bağlanınca yeniden deneyin; sonraki açılışlarda internetsiz de çalışır.</p>' +
    '<button onclick="location.reload()" style="border:0;border-radius:14px;padding:12px 18px;font-size:16px;background:#8C9EFF;color:#0E1322">Yeniden dene</button></div></body></html>';
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}

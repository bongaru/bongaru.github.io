/* 윤슬톡 서비스 워커: 오프라인 캐시 + 만조·간조 푸시 알림 수신 */
const CACHE = 'mulgyeol-v3';
const PRECACHE = [
  '/mulgyeol/',
  '/mulgyeol/manifest.webmanifest',
  '/mulgyeol/icon-192.png',
  '/mulgyeol/favicon.svg',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(PRECACHE).catch(() => {}))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('mulgyeol-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const { request } = e;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // 외부(광고·통계 등)는 그대로 통과

  // 페이지 이동: 네트워크 우선, 오프라인이면 캐시된 윤슬톡 메인
  if (['/mulgyeol/invite.html','/mulgyeol/shout-admin.html'].includes(url.pathname)) return;
  if (request.mode === 'navigate') {
    e.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(request).then((r) => r || caches.match('/mulgyeol/')))
    );
    return;
  }

  // 물때·날씨·숙소 데이터: 항상 최신 우선 (실패 시 마지막 캐시)
  if (/\/mulgyeol\/(data\/|weather\.json|nol\.json|trip\.json)/.test(url.pathname)) {
    e.respondWith(
      fetch(request)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 정적 자산(app.js·style.css·폰트·이미지): 캐시 우선, 뒤에서 갱신
  e.respondWith(
    caches.match(request).then((hit) => {
      const net = fetch(request)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => hit);
      return hit || net;
    })
  );
});

/* ---- 푸시 알림 ---- */
self.addEventListener('push', (e) => {
  let data = {};
  try { data = e.data ? e.data.json() : {}; } catch (_) {
    data = { title: '윤슬톡', body: e.data ? e.data.text() : '' };
  }
  const title = data.title || '윤슬톡 물때 알림';
  const options = {
    body: data.body || '',
    icon: '/mulgyeol/icon-192.png',
    tag: data.tag || 'mulgyeol-tide',
    renotify: true,
    timestamp: data.timestamp || Date.now(),
    data: { url: data.url || '/mulgyeol/' },
  };
  e.waitUntil(self.registration.showNotification(title, options));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || '/mulgyeol/', self.location.origin).href;
  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      for (const client of list) {
        if (client.url.startsWith(self.location.origin) && 'focus' in client) {
          if ('navigate' in client) client.navigate(target).catch(() => {});
          return client.focus();
        }
      }
      return self.clients.openWindow(target);
    })
  );
});

/* 구독이 만료·교체되면 같은 옵션으로 재구독하고 페이지에 알린다 (서버 재등록은 페이지가 수행) */
self.addEventListener('pushsubscriptionchange', (e) => {
  const opts = e.oldSubscription && e.oldSubscription.options;
  if (!opts) return;
  e.waitUntil(
    self.registration.pushManager.subscribe(opts)
      .then((sub) => self.clients.matchAll({ type: 'window' }).then((list) => {
        list.forEach((c) => c.postMessage({ type: 'mg-push-resubscribed', subscription: sub.toJSON() }));
      }))
      .catch(() => {})
  );
});

// فهد القناعي: يخلي البرنامج يشتغل بدون نت، ويجيب آخر تحديث أول ما يكون فيه نت
const C = 'fahad-v16';
const CORE = ['./', './index.html', './quran.json', './manifest.json', './icon-180.png', './icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === location.origin;
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (!same && !font) return;
  if (same && url.pathname.endsWith('.ics')) return;
  if (same && url.pathname.includes('/app/shift/')) return; // تطبيق «دوامي» مستقل
  // الصفحة نفسها: من النت أول (آخر نسخة دايماً)، وإذا ما فيه نت خلال 4 ثواني نفتحها من الذاكرة
  if (req.mode === 'navigate') {
    e.respondWith(caches.open(C).then(async c => {
      const net = fetch(req, { cache: 'no-store' }).then(r => { if (r && r.ok) c.put('./index.html', r.clone()); return r; });
      const timeout = new Promise(res => setTimeout(res, 4000));
      try { const r = await Promise.race([net, timeout]); if (r) return r; } catch (_) {}
      return (await c.match('./index.html')) || net;
    }));
    return;
  }
  // الباقي (القرآن والخطوط والأيقونات): يفتح من الذاكرة على طول ويتحدّث بالخلفية
  e.respondWith(caches.open(C).then(async c => {
    const hit = await c.match(req, { ignoreSearch: same });
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  }));
});

// 인터넷이 되면 항상 새 내용을 받고, 끊기면 전에 연 페이지를 보여 준다.
const CACHE = 'guide';
const START = ['./', 'index.html', 'year.html', 'year-code.html', '404.html', 'style.css', 'site.js', 'data.js'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(START)));
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

async function store(request, response) {
  const cache = await caches.open(CACHE);
  // 주소 뒤의 버전만 다른 옛 파일은 지운다
  await cache.delete(request, { ignoreSearch: true });
  await cache.put(request, response);
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then((response) => {
    if (response.ok) e.waitUntil(store(e.request, response.clone()));
    return response;
  }).catch(async () => {
    const saved = await caches.match(e.request, { ignoreSearch: true });
    if (saved) return saved;
    if (e.request.mode !== 'navigate') return Response.error();
    const text = await (await caches.match('404.html')).text();
    return new Response(text.replace('없는 페이지입니다', '인터넷에 연결되어 있지 않습니다').replace(/주소가 바뀌었거나[^<]*/, '전에 열어 본 페이지만 볼 수 있습니다. 연결된 뒤 다시 여세요.'), { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});

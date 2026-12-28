// 前のアドレスに残った、オフライン用の古い画面を片付けて、引っ越しの案内を出す。
// 同じ kiosq911.github.io のほかのページの保存には触らない（このアプリの分だけ消す）。
// Created: 2026-12-28
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.includes(self.registration.scope)) await caches.delete(name);
    }
    const pages = await self.clients.matchAll({ type: 'window' });
    await self.registration.unregister();
    for (const page of pages) page.navigate(page.url).catch(() => undefined);
  })());
});

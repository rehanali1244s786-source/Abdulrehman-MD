// sw.js — intercepts notifications
self.addEventListener('notificationclick', e => e.notification.close());
self.addEventListener('push', e => {
  if (e.data) {
    const text = e.data.text();
    e.waitUntil(
      clients.matchAll().then(cs => {
        cs.forEach(c => c.postMessage({ type: 'notification', title: 'Push', body: text }));
      })
    );
  }
});

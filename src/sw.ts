/// <reference lib="webworker" />
import { precacheAndRoute } from 'workbox-precaching';

declare let self: ServiceWorkerGlobalScope;

// Workbox precaching -- vite-plugin-pwa injects manifest here
precacheAndRoute(self.__WB_MANIFEST);

// Track openDailyOnTap preference for notification click routing
let openDailyOnTap = false;

// Handle notification click (D-22)
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = openDailyOnTap ? '/checkin' : '/?prompt=true';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      // Focus existing window and navigate
      for (const client of clients) {
        if ('focus' in client) {
          client.focus();
          client.navigate(url);
          return;
        }
      }
      // No existing window -- open new one
      return self.clients.openWindow(url);
    })
  );
});

// Track pending notification timeout for cancellation
let pendingTimeout: ReturnType<typeof setTimeout> | null = null;

// Listen for messages from main thread to schedule notifications
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SCHEDULE_NOTIFICATION') {
    const { delayMs, title, body } = event.data;
    openDailyOnTap = event.data.openDailyOnTap ?? false;
    if (pendingTimeout) clearTimeout(pendingTimeout);
    pendingTimeout = setTimeout(() => {
      self.registration.showNotification(title, {
        body,
        icon: '/icons/icon-192.png',
        badge: '/icons/icon-192.png',
        tag: 'daily-checkin', // Prevents duplicate notifications
      });
      pendingTimeout = null;
    }, delayMs);
  }

  if (event.data?.type === 'CANCEL_NOTIFICATION') {
    if (pendingTimeout) {
      clearTimeout(pendingTimeout);
      pendingTimeout = null;
    }
    // Also close any existing notifications with this tag
    self.registration.getNotifications({ tag: 'daily-checkin' }).then((notifications) => {
      notifications.forEach((n) => n.close());
    });
  }
});

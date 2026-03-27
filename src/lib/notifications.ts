export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) return 'denied';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  return Notification.requestPermission();
}

export function getNotificationPermission(): NotificationPermission {
  if (!('Notification' in window)) return 'denied';
  return Notification.permission;
}

export const NOTIFICATION_BODIES: Record<string, string> = {
  gentle: 'A moment of calm is waiting for you',
  practical: 'Time for your daily check-in',
  warm: 'Your daily reset is here -- take a moment for yourself',
  minimal: 'Check-in reminder',
};

export function scheduleDaily(reminderTime: string, tone?: string, openDailyOnTap?: boolean) {
  if (!('Notification' in globalThis) || Notification.permission !== 'granted') return;
  if (!navigator.serviceWorker?.controller) return;

  const [hours, minutes] = reminderTime.split(':').map(Number);
  const now = new Date();
  const target = new Date();
  target.setHours(hours, minutes, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  const delayMs = target.getTime() - now.getTime();

  navigator.serviceWorker.controller.postMessage({
    type: 'SCHEDULE_NOTIFICATION',
    delayMs,
    title: 'Time for your check-in',
    body: NOTIFICATION_BODIES[tone ?? 'gentle'] ?? NOTIFICATION_BODIES.gentle,
    openDailyOnTap: openDailyOnTap ?? false,
  });
}

export function cancelNotification() {
  if (!navigator.serviceWorker?.controller) return;
  navigator.serviceWorker.controller.postMessage({
    type: 'CANCEL_NOTIFICATION',
  });
}

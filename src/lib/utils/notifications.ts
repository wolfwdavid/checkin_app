import { isNative } from './platform';

export const NOTIFICATION_BODIES: Record<string, string> = {
  gentle: 'A moment of calm is waiting for you',
  practical: 'Time for your daily check-in',
  warm: 'Your daily reset is here -- take a moment for yourself',
  minimal: 'Check-in reminder',
};

export async function requestNotificationPermission(): Promise<'granted' | 'denied'> {
  if (isNative()) {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    const result = await LocalNotifications.requestPermissions();
    return result.display === 'granted' ? 'granted' : 'denied';
  }

  if (!('Notification' in window)) return 'denied';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  const perm = await Notification.requestPermission();
  return perm === 'granted' ? 'granted' : 'denied';
}

export function getNotificationPermission(): 'granted' | 'denied' | 'default' {
  if (isNative()) return 'granted';
  if (!('Notification' in window)) return 'denied';
  return Notification.permission as 'granted' | 'denied' | 'default';
}

export async function scheduleDaily(reminderTime: string, tone?: string, _openDailyOnTap?: boolean) {
  const [hours, minutes] = reminderTime.split(':').map(Number);
  const now = new Date();
  const target = new Date();
  target.setHours(hours, minutes, 0, 0);

  if (target <= now) {
    target.setDate(target.getDate() + 1);
  }

  const body = NOTIFICATION_BODIES[tone ?? 'gentle'] ?? NOTIFICATION_BODIES.gentle;

  if (isNative()) {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
    await LocalNotifications.schedule({
      notifications: [
        {
          id: 1,
          title: 'Time for your check-in',
          body,
          schedule: {
            on: { hour: hours, minute: minutes },
            repeats: true,
          },
          channelId: 'daily-checkin',
        },
      ],
    });
    return;
  }

  // Web fallback: service worker
  if (!('Notification' in globalThis) || Notification.permission !== 'granted') return;
  if (!navigator.serviceWorker?.controller) return;

  const delayMs = target.getTime() - now.getTime();
  navigator.serviceWorker.controller.postMessage({
    type: 'SCHEDULE_NOTIFICATION',
    delayMs,
    title: 'Time for your check-in',
    body,
    openDailyOnTap: _openDailyOnTap ?? false,
  });
}

export async function cancelNotification() {
  if (isNative()) {
    const { LocalNotifications } = await import('@capacitor/local-notifications');
    await LocalNotifications.cancel({ notifications: [{ id: 1 }] });
    return;
  }

  if (!navigator.serviceWorker?.controller) return;
  navigator.serviceWorker.controller.postMessage({
    type: 'CANCEL_NOTIFICATION',
  });
}

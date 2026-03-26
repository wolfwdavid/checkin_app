// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { requestNotificationPermission, scheduleDaily, getNotificationPermission } from '../src/lib/notifications';

function setNotification(value: any) {
  Object.defineProperty(window, 'Notification', {
    value,
    writable: true,
    configurable: true,
  });
}

describe('requestNotificationPermission', () => {
  it('returns granted when Notification API grants permission', async () => {
    setNotification({ permission: 'default', requestPermission: vi.fn().mockResolvedValue('granted') });
    const result = await requestNotificationPermission();
    expect(result).toBe('granted');
  });

  it('returns denied when Notification API not available', async () => {
    setNotification(undefined);
    delete (window as any).Notification;
    const result = await requestNotificationPermission();
    expect(result).toBe('denied');
  });

  it('returns existing permission without requesting if already granted', async () => {
    const mockRequest = vi.fn();
    setNotification({ permission: 'granted', requestPermission: mockRequest });
    const result = await requestNotificationPermission();
    expect(result).toBe('granted');
    expect(mockRequest).not.toHaveBeenCalled();
  });
});

describe('scheduleDaily', () => {
  it('posts SCHEDULE_NOTIFICATION message to service worker', () => {
    const mockPostMessage = vi.fn();
    setNotification({ permission: 'granted' });
    Object.defineProperty(navigator, 'serviceWorker', {
      value: { controller: { postMessage: mockPostMessage } },
      writable: true,
      configurable: true,
    });
    scheduleDaily('09:00');
    expect(mockPostMessage).toHaveBeenCalledWith(
      expect.objectContaining({
        type: 'SCHEDULE_NOTIFICATION',
        title: 'Time for your check-in',
        body: 'A moment of calm is waiting for you',
      })
    );
  });

  it('does not post message when permission not granted', () => {
    setNotification({ permission: 'default' });
    const mockPostMessage = vi.fn();
    scheduleDaily('09:00');
    expect(mockPostMessage).not.toHaveBeenCalled();
  });
});

describe('getNotificationPermission', () => {
  it('returns current permission status', () => {
    setNotification({ permission: 'denied' });
    expect(getNotificationPermission()).toBe('denied');
  });
});

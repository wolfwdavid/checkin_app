// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { requestNotificationPermission, scheduleDaily, getNotificationPermission, NOTIFICATION_BODIES } from '../src/lib/notifications';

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

describe('NOTIFICATION_BODIES', () => {
  it('has all 4 tone keys', () => {
    expect(Object.keys(NOTIFICATION_BODIES)).toEqual(
      expect.arrayContaining(['gentle', 'practical', 'warm', 'minimal'])
    );
    expect(Object.keys(NOTIFICATION_BODIES)).toHaveLength(4);
  });

  it('gentle tone has correct body', () => {
    expect(NOTIFICATION_BODIES.gentle).toBe('A moment of calm is waiting for you');
  });

  it('practical tone has correct body', () => {
    expect(NOTIFICATION_BODIES.practical).toBe('Time for your daily check-in');
  });

  it('warm tone has correct body', () => {
    expect(NOTIFICATION_BODIES.warm).toBe('Your daily reset is here -- take a moment for yourself');
  });

  it('minimal tone has correct body', () => {
    expect(NOTIFICATION_BODIES.minimal).toBe('Check-in reminder');
  });
});

describe('scheduleDaily tone and openDailyOnTap', () => {
  function setupSW() {
    const mockPostMessage = vi.fn();
    setNotification({ permission: 'granted' });
    Object.defineProperty(navigator, 'serviceWorker', {
      value: { controller: { postMessage: mockPostMessage } },
      writable: true,
      configurable: true,
    });
    return mockPostMessage;
  }

  it('sends practical tone body', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'practical');
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ body: 'Time for your daily check-in' })
    );
  });

  it('sends warm tone body', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'warm');
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ body: 'Your daily reset is here -- take a moment for yourself' })
    );
  });

  it('sends minimal tone body', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'minimal');
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ body: 'Check-in reminder' })
    );
  });

  it('sends gentle tone body', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'gentle');
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ body: 'A moment of calm is waiting for you' })
    );
  });

  it('defaults to gentle body when tone omitted', () => {
    const mock = setupSW();
    scheduleDaily('09:00');
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ body: 'A moment of calm is waiting for you' })
    );
  });

  it('sends openDailyOnTap true in message', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'gentle', true);
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ openDailyOnTap: true })
    );
  });

  it('sends openDailyOnTap false in message', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'gentle', false);
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ openDailyOnTap: false })
    );
  });

  it('defaults openDailyOnTap to false when omitted', () => {
    const mock = setupSW();
    scheduleDaily('09:00', 'gentle');
    expect(mock).toHaveBeenCalledWith(
      expect.objectContaining({ openDailyOnTap: false })
    );
  });
});

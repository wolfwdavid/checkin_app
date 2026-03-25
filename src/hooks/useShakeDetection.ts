import { useEffect, useRef } from 'react';

const SHAKE_THRESHOLD = 15; // m/s^2
const DEBOUNCE_MS = 1000;

/**
 * Request DeviceMotion permission on iOS 13+.
 * Must be called from a user gesture handler (button tap).
 * Returns true if permission granted, false otherwise.
 */
export async function requestShakePermission(): Promise<boolean> {
  const DME = globalThis.DeviceMotionEvent as typeof DeviceMotionEvent & {
    requestPermission?: () => Promise<'granted' | 'denied'>;
  };
  if (DME?.requestPermission) {
    try {
      const result = await DME.requestPermission();
      return result === 'granted';
    } catch {
      return false;
    }
  }
  // Non-iOS or older browsers -- permission not required
  return true;
}

/**
 * Detects device shake and calls onShake callback.
 * Gracefully does nothing if DeviceMotion is unavailable or permission denied.
 */
export function useShakeDetection(onShake: () => void, enabled = true): void {
  const lastShakeRef = useRef(0);
  const onShakeRef = useRef(onShake);
  onShakeRef.current = onShake;

  useEffect(() => {
    if (!enabled || typeof window === 'undefined' || !('DeviceMotionEvent' in window)) {
      return;
    }

    const handler = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc) return;

      const { x, y, z } = acc;
      if (x === null || y === null || z === null) return;

      const magnitude = Math.sqrt(x * x + y * y + z * z);
      const now = Date.now();

      if (magnitude > SHAKE_THRESHOLD && now - lastShakeRef.current > DEBOUNCE_MS) {
        lastShakeRef.current = now;
        onShakeRef.current();
      }
    };

    window.addEventListener('devicemotion', handler);
    return () => window.removeEventListener('devicemotion', handler);
  }, [enabled]);
}

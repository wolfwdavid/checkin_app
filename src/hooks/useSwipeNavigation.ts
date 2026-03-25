import { type PanInfo } from 'motion/react';

const SWIPE_THRESHOLD = 50;
const VELOCITY_THRESHOLD = 0.3;

interface SwipeHandlers {
  onPanEnd: (event: PointerEvent, info: PanInfo) => void;
  onTapAdvance: (e: React.PointerEvent) => void;
}

/**
 * Swipe gesture handler for step navigation.
 * D-05: Swipe right (finger drags rightward, positive offset.x) = forward (next).
 * Swipe left (finger drags leftward, negative offset.x) = back.
 * Touch on non-interactive areas advances to next step.
 */
export function useSwipeNavigation(
  onNext: () => void,
  onBack: () => void,
): SwipeHandlers {
  const onPanEnd = (_: PointerEvent, info: PanInfo) => {
    const { offset, velocity } = info;
    // Only handle horizontal swipes (ignore vertical scroll)
    if (Math.abs(offset.x) < Math.abs(offset.y)) return;

    if (offset.x > SWIPE_THRESHOLD && velocity.x > VELOCITY_THRESHOLD) {
      // Finger dragged right = forward
      onNext();
    } else if (offset.x < -SWIPE_THRESHOLD && velocity.x < -VELOCITY_THRESHOLD) {
      // Finger dragged left = back
      onBack();
    }
  };

  const onTapAdvance = (e: React.PointerEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, input, textarea, [role="option"], [data-interactive]')) return;
    onNext();
  };

  return { onPanEnd, onTapAdvance };
}

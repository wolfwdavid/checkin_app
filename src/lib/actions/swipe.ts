export function swipeable(
  node: HTMLElement,
  params: { onNext: () => void; onBack: () => void },
) {
  let onNext = params.onNext;
  let onBack = params.onBack;
  let startX = 0;
  let startY = 0;
  let startTime = 0;

  function handlePointerDown(e: PointerEvent) {
    startX = e.clientX;
    startY = e.clientY;
    startTime = Date.now();
  }

  function handlePointerUp(e: PointerEvent) {
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    const dt = Date.now() - startTime;

    if (Math.abs(dx) < Math.abs(dy)) return;
    if (Math.abs(dx) < 50) return;

    const velocity = Math.abs(dx) / dt;
    if (velocity < 0.3) return;

    if (dx > 0) onNext();
    else onBack();
  }

  function handleTap(e: PointerEvent) {
    const target = e.target as HTMLElement;
    if (
      target.closest('button') ||
      target.closest('a') ||
      target.closest('input') ||
      target.closest('textarea') ||
      target.closest('select')
    ) {
      return;
    }
    const dx = Math.abs(e.clientX - startX);
    const dy = Math.abs(e.clientY - startY);
    if (dx < 10 && dy < 10 && Date.now() - startTime < 300) {
      onNext();
    }
  }

  node.addEventListener('pointerdown', handlePointerDown);
  node.addEventListener('pointerup', handlePointerUp);
  node.addEventListener('pointerup', handleTap);

  return {
    update(newParams: { onNext: () => void; onBack: () => void }) {
      onNext = newParams.onNext;
      onBack = newParams.onBack;
    },
    destroy() {
      node.removeEventListener('pointerdown', handlePointerDown);
      node.removeEventListener('pointerup', handlePointerUp);
      node.removeEventListener('pointerup', handleTap);
    },
  };
}

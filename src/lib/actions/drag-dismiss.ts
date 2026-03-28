export function dragDismiss(node: HTMLElement, onDismiss: () => void) {
  let startY = 0;
  let currentY = 0;
  let isDragging = false;

  function handleTouchStart(e: TouchEvent) {
    startY = e.touches[0].clientY;
    isDragging = true;
  }

  function handleTouchMove(e: TouchEvent) {
    if (!isDragging) return;
    currentY = e.touches[0].clientY;
    const offset = currentY - startY;
    if (offset > 0) {
      node.style.transform = `translateY(${offset}px)`;
      node.style.transition = 'none';
    }
  }

  function handleTouchEnd() {
    if (!isDragging) return;
    isDragging = false;
    const offset = currentY - startY;
    node.style.transition = 'transform 0.2s ease';
    if (offset > 150) {
      node.style.transform = `translateY(100%)`;
      setTimeout(onDismiss, 200);
    } else {
      node.style.transform = '';
    }
  }

  node.addEventListener('touchstart', handleTouchStart, { passive: true });
  node.addEventListener('touchmove', handleTouchMove, { passive: true });
  node.addEventListener('touchend', handleTouchEnd);

  return {
    update(newOnDismiss: () => void) {
      onDismiss = newOnDismiss;
    },
    destroy() {
      node.removeEventListener('touchstart', handleTouchStart);
      node.removeEventListener('touchmove', handleTouchMove);
      node.removeEventListener('touchend', handleTouchEnd);
    },
  };
}

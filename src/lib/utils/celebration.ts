import confetti from 'canvas-confetti';

export function fireBalloons() {
  const balloon = confetti.shapeFromText({ text: '\ud83c\udf88', scalar: 2 });
  confetti({
    shapes: [balloon],
    scalar: 2,
    particleCount: 30,
    spread: 160,
    startVelocity: 30,
    gravity: 0.7,
    origin: { y: 0.7 },
    ticks: 200,
    disableForReducedMotion: true,
  });
}

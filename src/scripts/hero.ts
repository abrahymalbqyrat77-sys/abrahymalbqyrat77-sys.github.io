/**
 * Turns the hero scene a few degrees towards the pointer.
 * Only `transform` changes, nothing is measured, and the loop stops as soon as the scene settles.
 * Touch screens skip this file's work: their movement comes from scrolling, in CSS.
 */
const hero = document.querySelector<HTMLElement>('[data-hero]');
const scene = document.querySelector<HTMLElement>('[data-scene]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');

const MAX_Y = 9; // degrees, left and right
const MAX_X = 4; // degrees, up and down
const EASE = 170; // milliseconds, higher is softer

if (hero && scene && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let last = 0;
  let frame = 0;

  const draw = (now: number) => {
    const step = 1 - Math.exp(-Math.min(now - last, 50) / EASE);
    last = now;
    x += (targetX - x) * step;
    y += (targetY - y) * step;
    if (Math.abs(targetX - x) + Math.abs(targetY - y) < 0.002) {
      x = targetX;
      y = targetY;
      frame = 0;
    } else {
      frame = requestAnimationFrame(draw);
    }
    scene.style.transform = x || y ? `rotateX(${(-y * MAX_X).toFixed(2)}deg) rotateY(${(x * MAX_Y).toFixed(2)}deg)` : '';
  };
  const aim = (nextX: number, nextY: number) => {
    targetX = nextX;
    targetY = nextY;
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };

  hero.addEventListener(
    'pointermove',
    (event) => {
      if (calm.matches || event.pointerType === 'touch') return;
      aim((event.clientX / innerWidth) * 2 - 1, (event.clientY / innerHeight) * 2 - 1);
    },
    { passive: true },
  );
  hero.addEventListener('pointerleave', () => aim(0, 0));
  calm.addEventListener('change', () => calm.matches && aim(0, 0));
}

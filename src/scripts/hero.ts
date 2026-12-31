/**
 * Turns the hero scene a few degrees.
 * With a mouse it follows the pointer. On a touch screen it follows the finger and the tilt of the
 * phone, a tap turns it once, and it also turns by itself whenever the photo comes into view.
 * With "reduce motion" on, nothing moves by itself: only a finger on the photo turns it.
 * Only `transform` changes, and the loop stops as soon as the scene settles.
 */
const hero = document.querySelector<HTMLElement>('[data-hero]');
const scene = document.querySelector<HTMLElement>('[data-scene]');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const touch = navigator.maxTouchPoints > 0;

const MAX_Y = touch ? 12 : 9; // degrees, left and right
const MAX_X = touch ? 6 : 4; // degrees, up and down
const EASE = 170; // milliseconds, higher is softer
const SHOW = 4600; // milliseconds the opening turn lasts
const TILT = 16; // degrees the phone has to lean for the full turn

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

if (hero && scene) {
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;
  let last = 0;
  let frame = 0;
  let showFrom = 0; // when the opening turn began, 0 when it is not running

  const draw = (now: number) => {
    const step = 1 - Math.exp(-Math.min(now - last, 50) / EASE);
    last = now;
    if (showFrom) {
      const part = (now - showFrom) / SHOW;
      if (part >= 1) {
        showFrom = 0;
        targetX = targetY = 0;
      } else if (part > 0) {
        // Left, right, and back to the middle, softer towards the end.
        targetX = -Math.sin(part * Math.PI * 4) * (1 - part * 0.6);
        targetY = Math.sin(part * Math.PI * 2) * 0.5;
      }
    }
    x += (targetX - x) * step;
    y += (targetY - y) * step;
    if (!showFrom && Math.abs(targetX - x) + Math.abs(targetY - y) < 0.002) {
      x = targetX;
      y = targetY;
      frame = 0;
    } else {
      frame = requestAnimationFrame(draw);
    }
    scene.style.transform = x || y ? `rotateX(${(-y * MAX_X).toFixed(2)}deg) rotateY(${(x * MAX_Y).toFixed(2)}deg)` : '';
  };
  const run = () => {
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  };
  const aim = (nextX: number, nextY: number) => {
    showFrom = 0;
    targetX = clamp(nextX);
    targetY = clamp(nextY);
    run();
  };
  const show = (wait: number) => {
    showFrom = performance.now() + wait;
    run();
  };
  calm.addEventListener('change', () => calm.matches && aim(0, 0));

  hero.addEventListener(
    'pointermove',
    (event) => {
      if (calm.matches || event.pointerType === 'touch') return;
      aim((event.clientX / innerWidth) * 2 - 1, (event.clientY / innerHeight) * 2 - 1);
    },
    { passive: true },
  );
  hero.addEventListener('pointerleave', (event) => event.pointerType !== 'touch' && aim(0, 0));

  if (touch) {
    let visible = false;
    let finger = false;
    let downX = 0;
    let downY = 0;
    let moved = false;

    // Touch events keep arriving while the page scrolls, pointer events do not.
    const follow = (event: TouchEvent) => {
      const point = event.touches[0];
      if (event.type === 'touchstart') {
        downX = point.clientX;
        downY = point.clientY;
        moved = false;
      }
      moved ||= Math.abs(point.clientX - downX) + Math.abs(point.clientY - downY) > 10;
      finger = true;
      aim((point.clientX / innerWidth) * 2 - 1, (point.clientY / innerHeight) * 2 - 1);
    };
    const release = (event: TouchEvent) => {
      finger = false;
      aim(0, 0);
      const onControl = (event.target as Element).closest('a, button');
      if (event.type === 'touchend' && !moved && !onControl) show(0);
    };
    hero.addEventListener('touchstart', follow, { passive: true });
    hero.addEventListener('touchmove', follow, { passive: true });
    hero.addEventListener('touchend', release);
    hero.addEventListener('touchcancel', release);

    new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting === visible) return;
        visible = entry.isIntersecting;
        if (visible && !calm.matches && !finger) {
          show(900);
        } else if (!visible) {
          aim(0, 0);
        }
      },
      { threshold: 0.35 },
    ).observe(scene);

    // However the phone is held counts as the middle, and that middle follows slowly.
    let middleX: number | null = null;
    let middleY = 0;
    addEventListener(
      'deviceorientation',
      ({ beta, gamma }) => {
        if (beta === null || gamma === null || !visible || finger || calm.matches) return;
        const side = Math.abs(screen.orientation?.angle ?? 0) % 180 === 90;
        const nowX = side ? beta : gamma;
        const nowY = side ? gamma : beta;
        // The sensor jumps when the phone passes upright. Start again from there.
        if (middleX === null || Math.abs(nowX - middleX) > 60 || Math.abs(nowY - middleY) > 60) {
          middleX = nowX;
          middleY = nowY;
          return;
        }
        const leanX = nowX - middleX;
        const leanY = nowY - middleY;
        middleX += leanX * 0.01;
        middleY += leanY * 0.01;
        // Small shakes of the hand must not cut the opening turn short.
        if (showFrom && Math.abs(leanX) + Math.abs(leanY) < 6) return;
        aim(leanX / TILT, leanY / TILT);
      },
      { passive: true },
    );
  }
}

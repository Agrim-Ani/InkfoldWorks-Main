import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** The header ring turns slowly and speeds up with the scroll. */
export function badge() {
  const spin = document.querySelector('.spin .b-ring')?.getAnimations()[0];
  if (!spin) return;
  let speed = 1, target = 1, frame = 0;
  const tick = () => {
    target += (1 - target) * 0.06;
    speed += (target - speed) * 0.12;
    spin.playbackRate = speed;
    frame = Math.abs(speed - 1) > 0.02 || target > 1.02 ? requestAnimationFrame(tick) : 0;
  };
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => {
      target = Math.min(16, Math.max(target, 1 + Math.abs(s.getVelocity()) / 180));
      if (!frame) frame = requestAnimationFrame(tick);
    },
  });
}

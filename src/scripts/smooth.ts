import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Lenis eases the wheel; GSAP's clock drives it so both stay in step. */
export function smooth() {
  const lenis = new Lenis({ lerp: 0.11, anchors: { offset: 0 }, stopInertiaOnNavigate: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

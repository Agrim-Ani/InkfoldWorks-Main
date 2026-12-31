import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { hero } from './hero';
import { badge } from './badge';
import { services, process, work, lines } from './sections';

gsap.registerPlugin(ScrollTrigger);
// Phone address bars resize the window as you scroll. Ignore that.
ScrollTrigger.config({ ignoreMobileResize: true });

/** Hand the main thread back between jobs, so taps and scrolls never wait. */
const rest = () => new Promise<void>((r) => setTimeout(r, 0));

export async function start() {
  window.__inkfoldReady = true;
  await document.fonts.ready;
  for (const job of [hero, services, process, work, badge, lines]) {
    await rest();
    job();
  }
  // Mouse and trackpad only. Touch scrolling is already smooth.
  if (matchMedia('(pointer: fine)').matches) {
    await rest();
    import('./smooth').then((m) => m.smooth());
    import('./pointer').then((m) => m.pointer());
  }
}

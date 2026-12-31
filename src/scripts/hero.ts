import { gsap } from 'gsap';

/** Scroll through the arch, then turn the website into an email. */
export function hero() {
  const root = document.querySelector<HTMLElement>('[data-hero]');
  if (!root) return;
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const stage = $('[data-stage]');
  const wall = $('[data-wall]');
  const slot = $('[data-slot]');
  const pos = $('[data-mock-pos]');
  const mock = $('[data-mock]');

  // Everything is measured in functions, so a resize or rotation re-measures it.
  const view = () => ({ w: stage.clientWidth, h: window.innerHeight });
  const box = () => {
    const a = stage.getBoundingClientRect();
    const b = slot.getBoundingClientRect();
    const k = Number(gsap.getProperty(wall, 'scaleX')) || 1;
    // offset* ignore transforms, so use them for size and the CSS position.
    const w = slot.offsetWidth, h = slot.offsetHeight;
    if (k !== 1) return cached!;
    return (cached = { w, h, left: b.left - a.left, top: b.top - a.top });
  };
  let cached: { w: number; h: number; left: number; top: number } | undefined;
  /** The camera flies towards the middle of the straight-sided part of the arch. */
  const focus = () => { const s = box(); return { x: s.left + s.w / 2, y: s.top + s.h * 0.68, w: s.w, h: s.h }; };
  const zoom = () => { const v = view(), f = focus(); return Math.max(v.w / (f.w * 0.94), v.h / (f.h * 0.5)) * 1.08; };

  gsap.set(wall, { transformOrigin: () => `${focus().x}px ${focus().y}px` });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, invalidateOnRefresh: true,
      onRefreshInit: () => { gsap.set(wall, { clearProps: 'transform' }); cached = undefined; const f = focus(); gsap.set(wall, { transformOrigin: `${f.x}px ${f.y}px` }); },
      // Once we are through, the wall no longer needs drawing.
      onUpdate: (st) => { wall.style.visibility = st.progress > 0.47 ? 'hidden' : 'visible'; },
    },
  });

  // 1. Through the arch
  tl.fromTo(wall, { scale: 1, x: 0, y: 0 }, {
    scale: zoom, x: () => view().w / 2 - focus().x, y: () => view().h / 2 - focus().y,
    duration: 0.45, ease: 'power2.in',
  }, 0);
  tl.fromTo($('.copy'), { opacity: 1 }, { opacity: 0, duration: 0.14 }, 0.14);
  const toCentre = (from: number) => () => {
    // Centre the demo in the space between the header and the caption.
    const bar = document.querySelector('header')!.offsetHeight;
    return (bar + view().h - Math.max(72, view().h * 0.11)) / 2 - (box().top + box().h * from);
  };
  tl.fromTo('[data-sun]', { scale: 0.3, x: 0, y: 0 }, {
    scale: 0.95, x: () => view().w / 2 - (box().left + box().w / 2), y: toCentre(0.5), duration: 0.45, ease: 'power1.inOut',
  }, 0);
  tl.fromTo(pos, { scale: () => parseFloat(getComputedStyle(stage).getPropertyValue('--s')), x: 0, y: 0 }, {
    scale: 1,
    x: () => view().w / 2 - (box().left + box().w / 2),
    y: toCentre(0.66),
    duration: 0.45, ease: 'power1.inOut',
  }, 0);
  tl.fromTo('[data-caption-web]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.05 }, 0.45);

  // 2. Website becomes email
  const t = 0.58;
  const place = (el: HTMLElement) => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth });
  mock.querySelectorAll<HTMLElement>('[data-piece]').forEach((el, i) => {
    const target = mock.querySelector<HTMLElement>(`[data-to="${el.dataset.piece}"]`)!;
    tl.fromTo(el, { x: 0, y: 0, scale: 1 }, {
      transformOrigin: '0 0',
      x: () => place(target).x - place(el).x,
      y: () => place(target).y - place(el).y,
      scale: () => place(target).w / place(el).w,
      duration: 0.24, ease: 'power2.inOut',
    }, t + i * 0.012);
  });
  const narrow = () => (window.matchMedia('(min-width: 700px)').matches ? mock.offsetWidth * 0.239 : 0);
  tl.to('[data-half="left"], [data-half-content]', { x: narrow, duration: 0.22, ease: 'power2.inOut' }, t + 0.05);
  tl.to('[data-half="right"]', { x: () => -narrow(), duration: 0.22, ease: 'power2.inOut' }, t + 0.05);
  tl.fromTo('[data-web]', { opacity: 1 }, { opacity: 0, duration: 0.08 }, t);
  tl.fromTo('[data-mail]', { opacity: 0 }, { opacity: 1, duration: 0.09 }, t + 0.17);
  tl.to('[data-caption-web]', { opacity: 0, y: -16, duration: 0.05 }, t + 0.02);
  tl.fromTo('[data-caption-mail]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.06 }, t + 0.18);
  tl.to({}, { duration: 0.1 }, 0.9);
}

import { gsap } from 'gsap';

/** Service cards: the browser rises into its arch, the letter leaves its envelope. */
export function services() {
  document.querySelectorAll<HTMLElement>('[data-service]').forEach((card) => {
    const st = { trigger: card, start: 'top 88%', end: 'top 25%', scrub: 0.6 };
    const rise = card.querySelector('[data-rise]');
    const letter = card.querySelector('[data-letter]');
    if (rise) gsap.fromTo(rise, { y: 210 }, { y: 0, ease: 'power1.out', scrollTrigger: st });
    if (letter) gsap.fromTo(letter, { y: 190 }, { y: 0, ease: 'power1.out', scrollTrigger: st });
  });
}

/** Design, Code, Deliver: one arch, three pictures, wiped by a gold edge. */
export function process() {
  const root = document.querySelector<HTMLElement>('[data-process]');
  if (!root) return;
  const steps = gsap.utils.toArray<HTMLElement>('[data-step]', root);
  const marks = gsap.utils.toArray<HTMLElement>('[data-mark]', root);

  // The sketch draws itself once, as the section arrives.
  const lines = root.querySelectorAll('[data-pencil] path');
  gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.to(lines, {
    strokeDashoffset: 0, duration: 0.55, stagger: 0.09, ease: 'power1.inOut',
    scrollTrigger: { trigger: root, start: 'top 45%', once: true },
  });

  let current = -1;
  const mark = (p: number) => {
    const now = p < 0.36 ? 0 : p < 0.72 ? 1 : 2;
    if (now === current) return;
    current = now;
    marks.forEach((m, i) => m.classList.toggle('on', i <= now));
  };
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: true, onUpdate: (s) => mark(s.progress) },
  });
  mark(0);
  tl.to('[data-tool]', { x: -40, y: 60, rotation: 8, transformOrigin: '0 100%', duration: 0.2 }, 0);
  [0.24, 0.6].forEach((at, i) => {
    const next = steps[i + 1];
    const text = (n: number) => steps[n].querySelector('[data-step-text]');
    tl.fromTo(next.querySelector('[data-sheet]'), { yPercent: 101, y: 0 }, { yPercent: 0, y: 0, duration: 0.22 }, at)
      .fromTo(next.querySelector('[data-sheet-in]'), { yPercent: -101, y: 0 }, { yPercent: 0, y: 0, duration: 0.22 }, at)
      .to(text(i), { autoAlpha: 0, y: -24, duration: 0.07 }, at + 0.03)
      .fromTo(text(i + 1), { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.08 }, at + 0.11);
  });
  tl.to({}, { duration: 0.1 }, 0.9);
}

/** Work windows: each picture slides slowly inside its arch as you scroll. */
export function work() {
  document.querySelectorAll<HTMLElement>('[data-pan]').forEach((el) => {
    gsap.fromTo(el, { yPercent: 0 }, {
      yPercent: -20, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });
}

/**
 * Headings arrive line by line. Each is split only when it comes within a
 * screen of view. SplitText keeps the text readable to screen readers.
 */
export function lines() {
  const seen = new IntersectionObserver((entries) => entries.forEach(async ({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    seen.unobserve(target);
    const { SplitText } = await import('gsap/SplitText');
    gsap.registerPlugin(SplitText);
    SplitText.create(target, {
      type: 'lines', mask: 'lines', autoSplit: true, linesClass: 'line',
      onSplit: (s) => gsap.from(s.lines, {
        yPercent: 105, duration: 0.9, stagger: 0.09, ease: 'power3.out',
        scrollTrigger: { trigger: target, start: 'top 86%', once: true },
      }),
    });
  }), { rootMargin: '0px 0px 80% 0px' });
  document.querySelectorAll('[data-lines]').forEach((el) => seen.observe(el));
}

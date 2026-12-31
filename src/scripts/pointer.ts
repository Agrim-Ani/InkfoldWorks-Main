import { gsap } from 'gsap';

/** Mouse-only touches: gold cursor, magnetic buttons, tilting cards. */
export function pointer() {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  // A gold dot that turns into a diamond over anything you can click.
  const dot = document.createElement('div');
  dot.className = 'cursor';
  dot.innerHTML = '<i></i>';
  dot.setAttribute('aria-hidden', 'true');
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!dot.isConnected) { document.body.append(dot); document.documentElement.classList.add('has-cursor'); }
    dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
    const t = e.target as Element;
    dot.classList.toggle('over', !!t.closest?.('a, button, summary, label, select'));
    // Text boxes, menus and the phone menu keep the normal cursor.
    dot.classList.toggle('off', !!t.closest?.('input:not([type=radio]), textarea, select, dialog'));
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => dot.classList.add('off'));

  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
    const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.15);
      y((e.clientY - r.top - r.height / 2) * 0.22);
    });
    el.addEventListener('pointerleave', () => { x(0); y(0); });
  });

  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    gsap.set(el, { transformPerspective: 1100 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: 0.7, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: 0.7, ease: 'power3' });
    const max = Number(el.dataset.tilt) || 2.5;
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
      rx(((e.clientY - r.top) / r.height - 0.5) * -2 * max);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}

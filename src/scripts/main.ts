/** Starts everything. Each feature lives in its own file. */
import { menu } from './menu';
import { contact } from './contact';

declare global { interface Window { __inkfoldReady?: boolean } }

menu();
// The form is far down the page, so it can wait for a quiet moment.
'requestIdleCallback' in window ? requestIdleCallback(contact, { timeout: 1500 }) : setTimeout(contact, 200);

const html = document.documentElement;
if (html.classList.contains('motion')) {
  // GSAP is only downloaded when motion is welcome.
  import('./motion').then((m) => m.start());
}

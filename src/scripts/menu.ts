/** The phone menu uses <dialog>, so focus trapping and Esc come for free. */
export function menu() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
  if (!dialog) return;
  document.querySelector('[data-menu-open]')?.addEventListener('click', () => dialog.showModal());
  dialog.querySelector('[data-menu-close]')?.addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('nav a').forEach((a) => a.addEventListener('click', () => dialog.close()));
  matchMedia('(min-width: 960px)').addEventListener('change', (e) => { if (e.matches) dialog.close(); });
}

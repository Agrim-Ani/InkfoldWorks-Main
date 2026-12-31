/** Contact form: friendly inline checks, sending, and clear end states. */
export function contact() {
  const form = document.querySelector<HTMLFormElement>('[data-form]');
  if (!form) return;
  const done = document.querySelector<HTMLElement>('[data-done]')!;
  const failed = form.querySelector<HTMLElement>('[data-failed]')!;
  const send = form.querySelector<HTMLButtonElement>('[data-send]')!;
  const budget = form.querySelector<HTMLSelectElement>('[data-budget]')!;
  const groups = [...budget.querySelectorAll<HTMLOptGroupElement>('optgroup')];
  const email = form.dataset.email!;
  form.noValidate = true;

  // Show only the prices that match what the person picked.
  const syncBudget = () => {
    const need = new FormData(form).get('need');
    const picked = budget.value;
    groups.forEach((g) => g.remove());
    const last = budget.lastElementChild!;
    groups.filter((g) => need !== 'website' && need !== 'emails' ? true : g.dataset.for === need).forEach((g) => last.before(g));
    budget.value = picked;
    if (budget.selectedIndex < 0) budget.selectedIndex = 0;
  };
  form.querySelectorAll('input[name=need]').forEach((r) => r.addEventListener('change', syncBudget));
  syncBudget();

  // "Start a website" and "Get email templates" buttons choose the option for you.
  document.querySelectorAll<HTMLElement>('[data-need]').forEach((a) => a.addEventListener('click', () => {
    const radio = form.querySelector<HTMLInputElement>(`input[name=need][value="${a.dataset.need}"]`);
    if (radio) { radio.checked = true; syncBudget(); }
  }));

  const fields = [...form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-message]')];
  const check = (f: HTMLInputElement | HTMLTextAreaElement) => {
    const ok = f.checkValidity() && f.value.trim() !== '';
    const note = document.getElementById(`${f.id}-error`)!;
    note.textContent = ok ? '' : f.dataset.message!;
    if (ok) { f.removeAttribute('aria-invalid'); f.removeAttribute('aria-describedby'); }
    else { f.setAttribute('aria-invalid', 'true'); f.setAttribute('aria-describedby', note.id); }
    return ok;
  };
  // Re-check while typing only after a field has been marked wrong.
  fields.forEach((f) => f.addEventListener('input', () => { if (f.hasAttribute('aria-invalid')) check(f); }));

  const fail = (reason: string) => {
    const link = document.createElement('a');
    link.href = `mailto:${email}?body=${encodeURIComponent(String(new FormData(form).get('message') ?? ''))}`;
    link.textContent = email;
    failed.replaceChildren(`${reason} Your text is still here. You can also write to `, link, '.');
    failed.hidden = false;
  };

  const finish = () => {
    const data = new FormData(form);
    done.querySelector('[data-done-name]')!.textContent = String(data.get('name')).trim();
    done.querySelector('[data-done-email]')!.textContent = String(data.get('email')).trim();
    form.hidden = true; form.style.display = 'none';
    done.hidden = false; done.focus({ preventScroll: true });
    done.scrollIntoView({ block: 'center' });
  };
  done.querySelector('[data-again]')!.addEventListener('click', () => {
    form.reset(); syncBudget(); done.hidden = true; form.hidden = false; form.style.display = ''; fields[0].focus();
  });

  /** What lands in the inbox: plain words, and a subject you can scan. */
  const enquiry = () => {
    const data = new FormData(form);
    const need = form.querySelector('input[name=need]:checked')?.nextElementSibling?.textContent?.trim() ?? '';
    data.set('need', need);
    data.set('subject', `New enquiry from ${String(data.get('name')).trim()}: ${need}`);
    return data;
  };

  let sending = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (sending) return;
    failed.hidden = true;
    const wrong = fields.filter((f) => !check(f));
    if (wrong.length) { wrong[0].focus(); return; }
    // A filled trap means a bot. Pretend it worked, send nothing.
    const trap = form.querySelector<HTMLInputElement>('[data-trap]')!;
    if (trap.type === 'checkbox' ? trap.checked : trap.value) { finish(); return; }
    if (!form.dataset.endpoint) { fail('The form is not connected yet, so your message was not sent.'); return; }

    sending = true;
    send.setAttribute('aria-disabled', 'true');
    send.textContent = 'Sending';
    try {
      const res = await fetch(form.dataset.endpoint, { method: 'POST', body: enquiry(), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok || body.success === false) throw new Error(String(res.status));
      finish();
    } catch {
      fail(navigator.onLine ? 'Your message was not sent. Please try again in a minute.' : 'You seem to be offline, so your message was not sent.');
    } finally {
      sending = false;
      send.removeAttribute('aria-disabled');
      send.textContent = 'Send message';
    }
  });
}

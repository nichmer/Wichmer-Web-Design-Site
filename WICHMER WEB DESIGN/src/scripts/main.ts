// Scroll reveals, sticky mobile CTA, and the (honest) preview form.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Reveals
const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
if (reduce || !('IntersectionObserver' in window)) items.forEach((el) => el.classList.add('is-in'));
else {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
}

// Percentages count up once when they scroll into view. The final value is already in the HTML.
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
if (!reduce && 'IntersectionObserver' in window) {
  const run = (el: HTMLElement) => {
    const end = Number(el.dataset.count);
    const from = Number(el.dataset.from ?? 0);
    const t0 = performance.now(), dur = from ? 2400 : 1600;
    el.textContent = String(from);
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = String(Math.round(from + (end - from) * (1 - Math.pow(1 - p, 4))));
      if (p < 1) requestAnimationFrame(tick);
      else { el.textContent = String(end); el.classList.add('is-done'); }
    };
    requestAnimationFrame(tick);
  };
  const cio = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target as HTMLElement); cio.unobserve(e.target); } }), { threshold: 0.6 });
  counters.forEach((el) => cio.observe(el));
}

// Sticky CTA: shown once the hero button has scrolled above the viewport; hidden while the form is on screen.
const sticky = document.getElementById('sticky-cta');
const heroCta = document.getElementById('hero-cta');
const form = document.getElementById('preview');
if (sticky && heroCta && form && 'IntersectionObserver' in window) {
  let heroGone = false, formVisible = false;
  const apply = () => {
    const on = heroGone && !formVisible;
    sticky.classList.toggle('is-on', on);
    sticky.toggleAttribute('inert', !on);
    sticky.setAttribute('aria-hidden', String(!on));
    document.documentElement.classList.toggle('sticky-on', on);
    document.documentElement.classList.toggle('form-in-view', formVisible);
  };
  new IntersectionObserver(([e]) => { heroGone = !e.isIntersecting && e.boundingClientRect.top < 0; apply(); }).observe(heroCta);
  new IntersectionObserver(([e]) => { formVisible = e.isIntersecting; apply(); }, { threshold: 0.12 }).observe(form);
}

// Move focus to the first field after a CTA jump.
document.querySelectorAll<HTMLAnchorElement>('[data-cta]').forEach((a) =>
  a.addEventListener('click', () => {
    const f = document.getElementById('f-business');
    if (f) setTimeout(() => f.focus({ preventScroll: true }), reduce ? 0 : 700);
  }),
);

// Preview form (Netlify Forms). Success is shown ONLY when Netlify itself accepted the submission.
const formEl = document.getElementById('preview-form') as HTMLFormElement | null;
if (formEl) {
  const status = document.getElementById('form-status')!;
  const success = document.getElementById('form-success')!;
  const submitBtn = formEl.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const label = formEl.querySelector<HTMLElement>('[data-submit-label]')!;
  const idleLabel = label.textContent || '';
  const show = (html: string, kind: 'info' | 'error') => {
    status.hidden = false; status.innerHTML = html;
    status.className = 'mt-4 rounded-lg px-4 py-3 text-[.95rem] font-semibold ' + (kind === 'error' ? 'bg-[#fdecea] text-[#8a1c14]' : 'bg-[#fff8e1] text-[#5c4300]');
  };
  const setErr = (id: string, input: HTMLInputElement, msg: string) => {
    const p = document.getElementById(id)!; p.hidden = !msg; p.textContent = msg; input.setAttribute('aria-invalid', String(!!msg));
  };
  formEl.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const field = (n: string) => formEl.elements.namedItem(n) as HTMLInputElement;
    const biz = field('business'), first = field('firstName'), email = field('email'), phone = field('phone'), services = field('services'), hp = field('bot-field');
    setErr('e-business', biz, biz.value.trim() ? '' : 'Please enter your business name.');
    setErr('e-first', first, first.value.trim() ? '' : 'Please enter your first name.');
    setErr('e-email', email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email address.');
    const digits = phone.value.replace(/\D/g, '').length;
    setErr('e-phone', phone, !phone.value.trim() || (digits >= 10 && digits <= 15) ? '' : 'Please enter a valid phone number, or leave it blank.');
    setErr('e-services', services, services.value.trim() ? '' : 'Please list the services you offer.');
    const bad = formEl.querySelector<HTMLInputElement | HTMLTextAreaElement>('[aria-invalid="true"]');
    if (bad) { bad.focus(); show('Please fix the highlighted fields.', 'error'); return; }
    if (hp.value) return; // bot
    status.hidden = true;
    submitBtn.disabled = true; submitBtn.setAttribute('aria-busy', 'true'); label.textContent = formEl.dataset.sending || 'Sending…';
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(formEl) as unknown as Record<string, string>).toString(),
      });
      // Success needs a 2xx that Netlify itself served (other servers may answer 200 to any POST).
      const fromNetlify = res.headers.has('x-nf-request-id') || /netlify/i.test(res.headers.get('server') || '');
      if (!res.ok || !fromNetlify) throw new Error('Not accepted by Netlify (status ' + res.status + ')');
      formEl.hidden = true; success.hidden = false; success.focus();
    } catch (err) {
      console.error('[preview form]', err);
      const mail = formEl.dataset.fallbackEmail;
      show('Your request could not be sent. Nothing was submitted. Please try again in a moment' + (mail ? ', or email me at <a class="underline" href="mailto:' + mail + '">' + mail + '</a>.' : '.'), 'error');
    } finally {
      submitBtn.disabled = false; submitBtn.removeAttribute('aria-busy'); label.textContent = idleLabel;
    }
  });
}

// Corner pop-up: appears quickly, stays dismissed until the page is reloaded.
const nudge = document.getElementById('nudge');
if (nudge) {
  const dismissed = false;
  const dismiss = () => {
    nudge.classList.remove('is-on');
    setTimeout(() => { nudge.hidden = true; }, 450);
  };
  if (!dismissed) {
    setTimeout(() => { nudge.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => nudge.classList.add('is-on'))); }, 1200);
  }
  nudge.querySelector('[data-nudge-close]')?.addEventListener('click', dismiss);
  nudge.querySelector('[data-nudge-link]')?.addEventListener('click', dismiss);
}

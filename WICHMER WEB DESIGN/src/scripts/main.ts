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
    const biz = field('business'), first = field('firstName'), email = field('email'), phone = field('phone'), hp = field('bot-field');
    setErr('e-business', biz, biz.value.trim() ? '' : 'Please enter your business name.');
    setErr('e-first', first, first.value.trim() ? '' : 'Please enter your first name.');
    setErr('e-email', email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? '' : 'Please enter a valid email address.');
    const digits = phone.value.replace(/\D/g, '').length;
    setErr('e-phone', phone, digits >= 10 && digits <= 15 ? '' : 'Please enter a valid phone number.');
    const group = (name: string, id: string, msg: string) => {
      const boxes = [...formEl.querySelectorAll<HTMLInputElement>(`input[name="${name}"]`)];
      const ok = boxes.some((b) => b.checked);
      const p = document.getElementById(id)!; p.hidden = ok; p.textContent = ok ? '' : msg;
      boxes.forEach((b) => b.setAttribute('aria-invalid', String(!ok)));
    };
    const pick = (name: string, id: string) => {
      const sel = formEl.elements.namedItem(name) as HTMLSelectElement;
      setErr(id, sel as unknown as HTMLInputElement, sel.value ? '' : (formEl.dataset.chooseOne || 'Please choose one.'));
    };
    pick('hasWebsite', 'e-hasWebsite');
    pick('timeline', 'e-timeline');
    group('owner', 'e-owner', formEl.dataset.confirmOwner || 'Please confirm this.');
    const bad = formEl.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('[aria-invalid="true"]');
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
      (window as unknown as { fbq?: (...a: string[]) => void }).fbq?.('track', 'Lead'); // only exists when a Meta Pixel ID is set
    } catch (err) {
      console.error('[preview form]', err);
      const mail = formEl.dataset.fallbackEmail;
      show('Your request could not be sent. Nothing was submitted. Please try again in a moment' + (mail ? ', or email me at <a class="underline" href="mailto:' + mail + '">' + mail + '</a>.' : '.'), 'error');
    } finally {
      submitBtn.disabled = false; submitBtn.removeAttribute('aria-busy'); label.textContent = idleLabel;
    }
  });
}

// Weekly countdown: ends Sunday at midnight (11:59:59 PM) Central Time, then starts over Monday for the next week.
const countdown = document.querySelector<HTMLElement>('[data-countdown]');
if (countdown) {
  const cell = (k: string) => countdown.querySelector<HTMLElement>('[data-cd="' + k + '"]')!;
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', weekday: 'short', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23' });
  const dayIndex: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const secondsLeft = () => {
    const p: Record<string, string> = {};
    fmt.formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
    const intoDay = (+p.hour) * 3600 + (+p.minute) * 60 + (+p.second);
    // Seconds until Monday 00:00 Central, which is the end of Sunday. Past that point, count the next week.
    let left = ((1 - dayIndex[p.weekday] + 7) % 7) * 86400 - intoDay;
    if (left <= 0) left += 7 * 86400;
    return left;
  };
  const pad = (n: number) => String(n).padStart(2, '0');
  const tick = () => {
    const t = secondsLeft();
    cell('d').textContent = pad(Math.floor(t / 86400));
    cell('h').textContent = pad(Math.floor((t % 86400) / 3600));
    cell('m').textContent = pad(Math.floor((t % 3600) / 60));
    cell('s').textContent = pad(t % 60);
  };
  tick();
  setInterval(tick, 1000);
}

// Intro video: an embed only loads (and plays) after the visitor taps it.
document.querySelectorAll<HTMLButtonElement>('[data-embed]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const url = new URL(btn.dataset.embed!, location.href);
    url.searchParams.set('autoplay', '1');
    const frame = document.createElement('iframe');
    frame.src = url.toString();
    frame.title = btn.getAttribute('aria-label') || 'Intro video';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.className = 'hero-video-frame';
    btn.replaceWith(frame);
  });
});

// Work section: the laptop spins into place and opens as you scroll, then plays a short video of each site (about 5 seconds each).
const laptopSec = document.querySelector<HTMLElement>('[data-laptop-scroll]');
if (laptopSec) {
  const slides = [...laptopSec.querySelectorAll<HTMLElement>('.slide')];
  const videos = slides.map((sl) => sl.querySelector<HTMLVideoElement>('video')!);
  const dots = [...laptopSec.querySelectorAll<HTMLButtonElement>('[data-dot]')];
  const nameEl = laptopSec.querySelector<HTMLElement>('[data-work-name]');
  const tagEl = laptopSec.querySelector<HTMLElement>('[data-work-tag]');
  const n = slides.length;
  const SHOW_MS = 5000, SPIN_END = 0.3;
  const saveData = (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData === true;
  const canPlay = !reduce && !saveData;
  let cur = 0, timer: number | undefined, scrollIdx = -1, settled = false, visible = false;

  const play = (v: HTMLVideoElement) => { if (!canPlay) return; v.currentTime = 0; v.play().catch(() => {}); };
  const show = (i: number) => {
    const prev = cur;
    cur = ((i % n) + n) % n;
    slides.forEach((sl, k) => {
      sl.classList.toggle('on', k === cur);
      sl.setAttribute('aria-hidden', String(k !== cur));
      // The site that is leaving keeps playing until it has faded out, then stops.
      if (k !== cur) { if (k === prev) setTimeout(() => { if (cur !== k) videos[k].pause(); }, 900); else videos[k].pause(); }
    });
    play(videos[cur]);
    dots.forEach((d, k) => d.setAttribute('aria-current', String(k === cur)));
    const d = dots[cur];
    if (d && nameEl && tagEl) { nameEl.textContent = d.dataset.name ?? ''; tagEl.textContent = d.dataset.tag ?? ''; }
  };
  const stop = () => { if (timer) { clearInterval(timer); timer = undefined; } };
  const start = () => { stop(); if (canPlay && settled && visible) timer = window.setInterval(() => show(cur + 1), SHOW_MS); };
  dots.forEach((d, k) => d.addEventListener('click', () => { show(k); start(); }));

  // Download the videos only when the section is close to the screen.
  if (canPlay && 'IntersectionObserver' in window) {
    const near = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { videos.forEach((v) => { v.preload = 'auto'; v.load(); }); near.disconnect(); } }, { rootMargin: '120% 0px' });
    near.observe(laptopSec);
  }

  const ease = (x: number) => x * x * (3 - 2 * x);
  const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

  // Two ways to show the laptop:
  //  - Mouse or trackpad (desktop/laptop) on a tall enough screen: the pinned scroll story, scroll drives the spin and the lid.
  //  - Touch screens (phones, tablets) and short screens: no scroll-driven motion at all. The laptop plays a short intro by itself
  //    once it comes into view, then cycles through the sites on its own. Scrolling stays completely normal.
  // On phones the browser bar slides away while you scroll, which changes innerHeight and fires resize. Decide once per screen width,
  // and measure the scroll distance from the pinned panel (a fixed 100svh) instead of innerHeight, so the laptop never jumps or shakes.
  const pin = laptopSec.querySelector<HTMLElement>('.work-pin')!;
  let lastW = innerWidth;
  let tallEnough = innerHeight >= 600;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const pinnedOk = () => !reduce && tallEnough && finePointer;
  let pinned = false;
  // Only touch the CSS variables when a value really changed, so scrolling through the sites does not re-style the laptop every frame.
  let lastVars = '';
  const setVars = (t: number, o: number, on: number) => {
    const key = t.toFixed(3) + '|' + o.toFixed(3) + '|' + on.toFixed(3);
    if (key === lastVars) return;
    lastVars = key;
    laptopSec.style.setProperty('--t', t.toFixed(4)); laptopSec.style.setProperty('--o', o.toFixed(4)); laptopSec.style.setProperty('--on', on.toFixed(4));
  };
  // The self-playing intro for touch screens: spin in closed, open the lid, light the screen (about 2.6 seconds).
  const stageEl = laptopSec.querySelector<HTMLElement>('.laptop-stage')!;
  let intro: 'idle' | 'running' | 'done' = 'done';
  const INTRO_MS = 2600;
  const runIntro = () => {
    intro = 'running';
    const t0 = performance.now();
    const step = (now: number) => {
      const k = clamp01((now - t0) / INTRO_MS);
      const o = ease(clamp01((k - 0.25) / 0.6));
      setVars(1 - Math.pow(1 - clamp01(k / 0.5), 3), o, ease(clamp01((o - 0.55) / 0.45)));
      if (k < 1) { requestAnimationFrame(step); return; }
      setVars(1, 1, 1); intro = 'done'; update();
    };
    requestAnimationFrame(step);
  };
  const update = () => {
    const want = pinnedOk();
    if (want !== pinned) {
      pinned = want; laptopSec.classList.toggle('is-pinned', pinned); scrollIdx = -1;
      if (!pinned) { lastVars = ''; laptopSec.style.removeProperty('--t'); laptopSec.style.removeProperty('--o'); laptopSec.style.removeProperty('--on'); }
    }
    const r = laptopSec.getBoundingClientRect();
    const nowVisible = r.top < innerHeight && r.bottom > 0;
    if (!pinned) {
      if (intro === 'idle') {
        const sr = stageEl.getBoundingClientRect();
        if (sr.top < innerHeight * 0.72 && sr.bottom > innerHeight * 0.28) runIntro();
        return;
      }
      if (intro === 'running') return;
      // After the intro: cycle through the sites while the section is on screen.
      if (!settled || nowVisible !== visible) { settled = true; visible = nowVisible; if (visible) { start(); if (videos[cur].paused) play(videos[cur]); } else { stop(); videos[cur].pause(); } }
      return;
    }
    const total = Math.max(1, r.height - pin.offsetHeight);
    const p = clamp01(-r.top / total);
    const u = clamp01(p / SPIN_END);
    const o = ease(clamp01((u - 0.3) / 0.62));     // lid opens after the spin is underway
    setVars(1 - Math.pow(1 - u, 3), o, ease(clamp01((o - 0.55) / 0.45)));
    const nowSettled = u >= 1;
    if (nowSettled) {
      const idx = Math.min(n - 1, Math.floor(((p - SPIN_END) / (1 - SPIN_END)) * n));
      if (idx !== scrollIdx) { scrollIdx = idx; show(idx); start(); }
    } else if (scrollIdx !== -1) { scrollIdx = -1; videos.forEach((v) => v.pause()); show(0); videos[0].pause(); }
    if (nowSettled !== settled || nowVisible !== visible) {
      settled = nowSettled; visible = nowVisible;
      if (settled && visible) { start(); if (videos[cur].paused) play(videos[cur]); } else { stop(); if (!visible) videos[cur].pause(); }
    }
  };
  let queued = false;
  const onScroll = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; update(); }); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => {
    if (innerWidth !== lastW) { lastW = innerWidth; tallEnough = innerHeight >= 600; } // a real change (rotate, window resize); ignore the phone browser bar
    onScroll();
  });
  if (!pinnedOk() && !reduce) { intro = 'idle'; setVars(0, 0, 0); } // touch screens: start closed, play the intro when it scrolls into view
  update();
}

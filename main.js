// Karl Andraos — portfolio behaviour. Everything here is an enhancement: the page reads fine without it.
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Route map: each stop draws the highlighter route to it and shows what happened there. */
  const map = document.querySelector('[data-map]');
  if (map) {
    const order = ['mansourieh', 'dekwaneh', 'jdeideh', 'next'];
    const buttons = [...document.querySelectorAll('.stop, .legend button')];
    const cards = [...document.querySelectorAll('.stop-card')];
    const legs = [...map.querySelectorAll('.leg')];
    legs.forEach((leg) => {
      const len = leg.getTotalLength();
      leg.style.strokeDasharray = `${len} ${len}`;
      leg.style.strokeDashoffset = String(len);
      leg.dataset.len = String(len);
    });

    const show = (name, animate = true) => {
      const index = order.indexOf(name);
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.stop === name)));
      cards.forEach((c) => c.classList.toggle('is-active', c.dataset.card === name));
      legs.forEach((leg, i) => {
        if (!animate) leg.style.transition = 'none';
        leg.style.strokeDashoffset = i < index ? '0' : leg.dataset.len;
        if (!animate) { leg.getBoundingClientRect(); leg.style.transition = ''; }
      });
    };

    buttons.forEach((b) => b.addEventListener('click', () => show(b.dataset.stop)));
    // Arrow keys move along the route within whichever group (map or list) has focus.
    buttons.forEach((b) => b.addEventListener('keydown', (e) => {
      if (!['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) return;
      e.preventDefault();
      const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
      const nextName = order[(order.indexOf(b.dataset.stop) + step + order.length) % order.length];
      const group = b.closest('.legend') ? '.legend button' : '.stop';
      const target = [...document.querySelectorAll(group)].find((x) => x.dataset.stop === nextName);
      target.focus();
      show(nextName);
    }));

    // Start on the current job; draw the route the first time the map comes into view.
    show('jdeideh', false);
    legs.forEach((leg) => { leg.style.transition = 'none'; leg.style.strokeDashoffset = leg.dataset.len; });
    const drawIn = () => {
      legs.forEach((leg) => { leg.style.transition = ''; });
      if (reduce) { show('jdeideh', false); return; }
      legs.forEach((leg, i) => {
        if (i < 2) setTimeout(() => { leg.style.strokeDashoffset = '0'; }, 250 + i * 650);
      });
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { drawIn(); io.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(map);
    } else {
      show('jdeideh', false);
    }
  }

  /* Live clock: what time it is in Mansourieh right now. */
  const clock = document.querySelector('[data-clock]');
  if (clock && window.Intl) {
    const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: '2-digit', minute: '2-digit' });
    const partsFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Beirut', hour: 'numeric', hourCycle: 'h23', weekday: 'short' });
    const tick = () => {
      const now = new Date();
      const parts = Object.fromEntries(partsFmt.formatToParts(now).map((p) => [p.type, p.value]));
      const h = Number(parts.hour);
      const weekday = !['Sat', 'Sun'].includes(parts.weekday);
      const when = h < 7 || h >= 23 ? 'Probably asleep, but email keeps.'
        : weekday && h >= 8 && h < 17 ? 'Probably at work in Jdeideh, reading email at lunch.'
        : 'A good time to write.';
      clock.innerHTML = `It's <time datetime="${now.toISOString()}">${fmt.format(now)}</time> in Mansourieh. ${when}`;
    };
    tick();
    setInterval(tick, 30000);
  }

  /* Entrances: each section's parts rise in, staggered, once. */
  const groups = document.querySelectorAll('section, article, .hero-portrait');
  groups.forEach((group) => {
    [...group.querySelectorAll(':scope .reveal')].forEach((el, i) => {
      if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', String(i % 8));
    });
  });
  const reveals = document.querySelectorAll('.reveal, .hero-portrait');
  if (!reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* The 1940s panorama drifts slowly as it passes. */
  const pano = document.querySelector('.panorama-frame img');
  if (pano && !reduce) {
    let ticking = false;
    const move = () => {
      const r = pano.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
      pano.style.transform = `translate3d(0, ${(-p * 15).toFixed(2)}%, 0)`;
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }
})();

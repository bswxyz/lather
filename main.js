/* ============================================================
   LATHER — interactions
   Progressive enhancement: the page reads fully without JS.
   Signature: a CSS barber-pole (no JS needed to turn) plus a
   keyboard-accessible "book a chair" board built here. Vanilla,
   zero dependencies.
   ============================================================ */
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const root = document.documentElement;

  /* ---------- theme toggle ---------- */
  const themeBtn = document.getElementById('themeBtn');
  const syncTheme = () => {
    const dark = root.dataset.theme !== 'light';
    themeBtn.setAttribute('aria-pressed', String(dark));
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').setAttribute('content', dark ? '#131010' : '#f0eadb');
  };
  syncTheme();
  themeBtn?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('lather-theme', root.dataset.theme); } catch (e) {}
    syncTheme();
  });

  /* ---------- hero intro ---------- */
  const hero = document.querySelector('.hero');
  requestAnimationFrame(() => { if (hero) hero.classList.add('loaded'); });

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }
  }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  /* ---------- animated counters ---------- */
  const cio = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target, to = parseFloat(el.dataset.to), dec = +(el.dataset.dec || 0);
      cio.unobserve(el);
      if (reduce) { el.textContent = to.toFixed(dec); continue; }
      const dur = 1300, t0 = performance.now();
      const tick = (t) => {
        const p = clamp((t - t0) / dur, 0, 1);
        const eased = 1 - Math.pow(1 - p, 3);          /* cubic-out, a settle */
        el.textContent = (to * eased).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll('.c-num').forEach(el => cio.observe(el));

  /* ============================================================
     Book a chair — a small booking board.
     Columns = barbers, rows = 30-min slots. Some slots are
     pre-booked (disabled). Clicking a free slot selects it (one
     at a time); the summary line + reserve button update. Demo:
     nothing is sent anywhere.
     ============================================================ */
  const grid = document.getElementById('chairGrid');
  const summary = document.getElementById('bookSummary');
  const reserveBtn = document.getElementById('reserveBtn');
  const chipWrap = document.getElementById('svcChips');

  if (grid && summary && reserveBtn && chipWrap) {
    const BARBERS = [
      { name: 'Marcus', spec: 'skin fades' },
      { name: 'Rosa',   spec: 'scissor work' },
      { name: 'Theo',   spec: 'hot-towel' },
      { name: 'Dee',    spec: 'beards' },
    ];
    const TIMES = ['9:00', '9:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
                   '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'];
    const LUNCH_AFTER = '12:30';                        /* lunch banner drops in after this row */
    /* pre-booked chairs — keyed "barberIndex@time" */
    const BOOKED = new Set([
      '0@9:00', '0@10:30', '0@11:00', '0@14:30', '0@16:00', '0@17:00',
      '1@9:00', '1@9:30', '1@11:30', '1@12:00', '1@15:00', '1@15:30', '1@16:30',
      '2@10:00', '2@11:00', '2@12:30', '2@14:00', '2@16:00', '2@16:30', '2@17:30',
      '3@9:30', '3@10:30', '3@12:00', '3@14:30', '3@15:30', '3@17:00',
    ]);

    let service = 'the Skin Fade';                      /* default = first chip */
    let selected = null;                                /* the currently pressed slot button */
    let pick = null;                                    /* { barber, time } */

    /* --- build the header row --- */
    const frag = document.createDocumentFragment();
    const corner = document.createElement('div');
    corner.className = 'gcol-corner';
    corner.setAttribute('aria-hidden', 'true');
    frag.appendChild(corner);
    BARBERS.forEach((b) => {
      const head = document.createElement('div');
      head.className = 'gcol-head';
      head.setAttribute('role', 'columnheader');
      head.innerHTML = '<span class="gh-name">' + b.name + '</span>' +
                       '<span class="gh-spec mono">' + b.spec + '</span>';
      frag.appendChild(head);
    });

    /* --- build each time row --- */
    TIMES.forEach((time) => {
      const label = document.createElement('div');
      label.className = 'grow-time';
      label.textContent = time;
      frag.appendChild(label);

      BARBERS.forEach((b, ci) => {
        const key = ci + '@' + time;
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'slot';
        cell.dataset.barber = b.name;
        cell.dataset.time = time;
        if (BOOKED.has(key)) {
          cell.classList.add('slot--booked');
          cell.disabled = true;
          cell.textContent = '—';
          cell.setAttribute('aria-label', b.name + ' at ' + time + ' Thursday — already booked');
        } else {
          cell.textContent = 'free';
          cell.setAttribute('aria-pressed', 'false');
          cell.setAttribute('aria-label', 'Book ' + b.name + ' at ' + time + ' Thursday');
        }
        frag.appendChild(cell);
      });

      if (time === LUNCH_AFTER) {
        const lunch = document.createElement('div');
        lunch.className = 'grow-lunch';
        lunch.setAttribute('aria-hidden', 'true');
        lunch.textContent = '13:00 — gone for a sandwich';
        frag.appendChild(lunch);
      }
    });

    grid.innerHTML = '';
    grid.appendChild(frag);

    /* --- summary text --- */
    const renderSummary = () => {
      if (!pick) {
        summary.classList.remove('is-set');
        summary.innerHTML = 'Pick a free chair to hold it. <span class="bs-dim">Service: ' + service + '.</span>';
        reserveBtn.disabled = true;
        return;
      }
      summary.classList.add('is-set');
      summary.textContent = pick.barber + ' · Thu ' + pick.time + ' — ' + service;
      reserveBtn.disabled = false;
    };
    renderSummary();

    /* --- slot selection (delegated) --- */
    grid.addEventListener('click', (e) => {
      const cell = e.target.closest('.slot');
      if (!cell || cell.disabled) return;
      if (selected) selected.setAttribute('aria-pressed', 'false');
      if (selected === cell) {                          /* click again = deselect */
        selected = null; pick = null; renderSummary(); return;
      }
      cell.setAttribute('aria-pressed', 'true');
      selected = cell;
      pick = { barber: cell.dataset.barber, time: cell.dataset.time };
      renderSummary();
    });

    /* --- service chips --- */
    chipWrap.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      chipWrap.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', 'false'));
      chip.setAttribute('aria-pressed', 'true');
      service = chip.dataset.svc;
      renderSummary();
    });

    /* --- reserve (demo only — holds on screen, sends nothing) --- */
    reserveBtn.addEventListener('click', () => {
      if (!pick) return;
      const booker = reserveBtn.closest('.booker');
      booker.innerHTML =
        '<div class="booker-done"><strong>Chair held.</strong>' +
        '<span class="mono">' + pick.barber + ' · Thu ' + pick.time + ' — ' + service + '</span>' +
        '<span class="mono">demo only — nothing was sent. a real board would text you to confirm.</span></div>';
    });
  }
})();

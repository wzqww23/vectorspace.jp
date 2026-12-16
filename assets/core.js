/* Vector Space Lab: page behaviour shared by every page.
   Header, progress, chapter rail, motion switch, text effects, covers, footer, and the fallbacks
   that run when the live picture is not available. */
(() => {
  const D = document.documentElement;
  const NS = 'http://www.w3.org/2000/svg';
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const paused = () => D.dataset.motion === 'off';
  const fx = () => D.classList.contains('fx') && !paused() && !still.matches;
  const film = () => D.classList.contains('film');
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const cl01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);

  // ---------- motion switch ----------
  const btn = document.querySelector('.motion');
  const syncBtn = () => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', paused() ? 'true' : 'false');
    btn.querySelector('.lbl').textContent = paused() ? 'Play motion' : 'Pause motion';
  };
  if (btn) {
    btn.hidden = still.matches || !D.classList.contains('fx');
    syncBtn();
    btn.addEventListener('click', () => {
      if (paused()) delete D.dataset.motion;
      else D.dataset.motion = 'off';
      try { localStorage.setItem('vsl-motion', paused() ? 'off' : 'on'); } catch (e) {}
      syncBtn();
      document.dispatchEvent(new Event('vsl-motion'));
      tick();
    });
  }

  // ---------- scroll-linked chrome ----------
  const top = document.querySelector('.top');
  const bar = document.querySelector('.progress');
  const deeps = $$('.deep');
  const fills = $$('.fill:not(.lc), .terms');
  const rail = document.querySelector('.rail');
  const writing = document.getElementById('writing');
  const mainEl = document.getElementById('main');
  const foot = document.querySelector('.foot');
  const frame = document.querySelector('.frame[data-frame=belief]');
  const steps = $$('.step[data-beat]');
  const mini = document.querySelector('.mini');
  const dot = document.querySelector('.foot .dot');
  let dotArmed = true;
  let ticking = false;
  const tick = () => {
    ticking = false;
    const vh = window.innerHeight;
    const y = window.scrollY;
    if (top) {
      top.classList.toggle('scrolled', y > 8);
      const hy = top.offsetHeight / 2;
      const ap = window.__vslAp;
      const dk = film() && typeof ap === 'number' && writing
        ? ap >= 0.55 && writing.getBoundingClientRect().top > hy
        : deeps.some((d) => { const r = d.getBoundingClientRect(); return r.top <= hy && r.bottom >= hy; });
      top.classList.toggle('dark', dk);
    }
    // the rail and the pause button each test what is behind them
    const darkAt = (py) => {
      const ap = window.__vslAp;
      if (film() && typeof ap === 'number' && writing) return ap >= 0.55 && writing.getBoundingClientRect().top > py;
      return deeps.some((d) => { const r = d.getBoundingClientRect(); return r.top <= py && r.bottom >= py; });
    };
    if (rail) rail.classList.toggle('on-dark', darkAt(vh / 2));
    if (btn) btn.classList.toggle('on-dark', darkAt(vh - 38));
    if (top) {
    }
    D.classList.toggle('hswap', y > 0.28 * vh);
    const max = document.documentElement.scrollHeight - vh;
    const prog = max > 0 ? cl01(y / max) : 0;
    if (bar) bar.style.transform = 'scaleX(' + prog.toFixed(4) + ')';
    if (rail) rail.style.setProperty('--sp', prog.toFixed(4));
    // statements fill word by word as they rise
    const on = fx();
    for (const el of fills) {
      if (!on) { el.style.removeProperty('--p'); continue; }
      const r = el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) continue;
      const p = y >= max - 2 ? 1.15 : 1.15 * cl01((0.85 * vh - r.top) / (0.5 * vh));
      el.style.setProperty('--p', p.toFixed(3));
      if (el === mini?.previousElementSibling || (mini && el.id === 'contact-h')) mini.style.setProperty('--p', p.toFixed(3));
    }
    if (mini && !on) mini.style.removeProperty('--p');
    // which picture the belief frame shows when the live picture is off
    if (frame && steps.length) {
      let show = 'rest';
      for (const s of steps) {
        const r = s.getBoundingClientRect();
        if (r.top < vh / 2) show = s.dataset.beat === 'b-uni' ? 'uni' : s.dataset.beat === 'b-hard' ? 'hard' : 'rest';
      }
      if (frame.dataset.show !== show) frame.dataset.show = show;
    }
    // footer curtain
    if (writing && foot) {
      const wr = writing.getBoundingClientRect();
      D.classList.toggle('past-writing', wr.top <= 0);
    }
    if (foot && mainEl) {
      const fh = foot.offsetHeight;
      const mb = mainEl.getBoundingClientRect().bottom;
      const rev = fh ? cl01((vh - mb) / fh) : 1;
      foot.style.setProperty('--f', rev.toFixed(3));
      if (dot) {
        if (rev >= 0.95 && dotArmed && fx()) { dotArmed = false; dot.classList.remove('pulse'); void dot.offsetWidth; dot.classList.add('pulse'); }
        if (rev < 0.3) dotArmed = true;
      }
    }
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (foot) foot.classList.toggle('no-curtain', foot.offsetHeight > 0.6 * window.innerHeight);
    onScroll();
  }, { passive: true });
  if (foot) foot.classList.toggle('no-curtain', foot.offsetHeight > 0.6 * window.innerHeight);
  tick();

  // chapter rail: current chapter
  if (rail) {
    const links = $$('a', rail);
    const secs = links.map((a) => document.querySelector(a.getAttribute('href')));
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        const i = secs.indexOf(e.target);
        if (e.isIntersecting) links.forEach((l, k) => (k === i ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
      });
    }, { rootMargin: '-45% 0px -55% 0px' });
    secs.forEach((s) => s && io.observe(s));
  }

  // ---------- line reveal ----------
  if (D.classList.contains('fx')) D.classList.add('reveal');

  // ---------- decode ----------
  const GL = '/\\|-_=+<>:·';
  const decodeIO = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      decodeIO.unobserve(e.target);
      const el = e.target;
      const txt = el.textContent;
      if (!fx() || !txt.trim()) return;
      const twin = document.createElement('span');
      twin.setAttribute('aria-hidden', 'true');
      const real = document.createElement('span');
      real.className = 'sr';
      real.textContent = txt;
      el.textContent = '';
      el.append(real, twin);
      const t0 = performance.now();
      const step = () => {
        const t = performance.now() - t0;
        let s = '';
        for (let i = 0; i < txt.length; i++) s += txt[i] === ' ' || t > 200 + 40 * i ? txt[i] : GL[(Math.random() * GL.length) | 0];
        twin.textContent = s;
        if (s !== txt && !paused()) requestAnimationFrame(step);
        else el.textContent = txt;
      };
      step();
    });
  }, { threshold: 0.6 });
  $$('[data-decode]').forEach((el) => decodeIO.observe(el));

  // ---------- magnetic links ----------
  if (fine.matches) {
    $$('.go, .mail, .series .uline').forEach((a) => {
      const inner = a.querySelector('.mg, .mi');
      if (!inner) return;
      const cap = a.classList.contains('mail') ? 4 : 6;
      a.addEventListener('pointermove', (e) => {
        if (!fx()) return;
        const r = inner.getBoundingClientRect();
        const dx = Math.max(-cap, Math.min(cap, (e.clientX - (r.left + r.width / 2)) * 0.25));
        const dy = Math.max(-cap, Math.min(cap, (e.clientY - (r.top + r.height / 2)) * 0.25));
        inner.style.transition = 'transform .15s linear';
        inner.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
      });
      a.addEventListener('pointerleave', () => {
        inner.style.transition = 'transform .4s cubic-bezier(.2,.7,.2,1)';
        inner.style.transform = '';
      });
    });
  }

  // ---------- belief figure draw-in ----------
  const uni = document.getElementById('uni');
  if (uni) {
    const io = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) { uni.classList.add('in'); io.disconnect(); }
    }, { threshold: 0.35 });
    io.observe(uni);
  }

  // ---------- method loop fallback (when the live picture is off) ----------
  const comet = document.getElementById('comet');
  if (comet) {
    const T = 22, cx = 500, cy = 300, R = 220;
    const dots = [];
    for (let j = 0; j < T; j++) {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('class', 'comet');
      c.setAttribute('r', (7 * (1 - j / T) + 0.6).toFixed(2));
      c.setAttribute('opacity', (1 - j / T).toFixed(2));
      comet.appendChild(c);
      dots.push(c);
    }
    const sts = $$('.loop .st').map((el) => ({ el, a: parseFloat(el.dataset.st), t: 0 }));
    let phi = -150, last = 0, raf = 0, run = false, inView = false;
    const draw = () => dots.forEach((c, j) => {
      const a = ((phi - j * 1.6) * Math.PI) / 180;
      c.setAttribute('cx', (cx + Math.cos(a) * R).toFixed(1));
      c.setAttribute('cy', (cy + Math.sin(a) * R).toFixed(1));
    });
    const loop = (now) => {
      const dt = last ? Math.min(50, now - last) : 16;
      last = now;
      phi += dt * 0.04;
      if (phi > 210) phi -= 360;
      sts.forEach((s) => {
        const d = Math.abs(((phi - s.a + 540) % 360) - 180);
        if (d < 3 && now - s.t > 1000) { s.t = now; s.el.classList.add('hit'); setTimeout(() => s.el.classList.remove('hit'), 650); }
      });
      draw();
      raf = run ? requestAnimationFrame(loop) : 0;
    };
    const sync = () => {
      const want = inView && fx() && !film();
      if (want && !run) { run = true; last = 0; raf = requestAnimationFrame(loop); }
      else if (!want && run) { run = false; cancelAnimationFrame(raf); }
    };
    draw();
    new IntersectionObserver((es) => { inView = es[0].isIntersecting; sync(); }).observe(comet.closest('figure'));
    still.addEventListener('change', sync);
    document.addEventListener('vsl-motion', sync);
    document.addEventListener('vsl-film', sync);
  }

  // ---------- floating essay cover on the home list ----------
  const list = document.querySelector('.home-list');
  const float = list && list.querySelector('.cover-float');
  if (list && float) {
    const cache = new Map();
    const wide = matchMedia('(min-width: 1100px)');
    let cur = null, ty = 0, yy = 0, raf = 0, pointerY = null;
    const get = (k) => {
      if (!cache.has(k)) cache.set(k, fetch('assets/covers/' + k + '.svg').then((r) => (r.ok ? r.text() : '')).catch(() => ''));
      return cache.get(k);
    };
    const follow = () => {
      raf = 0;
      if (!cur) return;
      const lr = cur.getBoundingClientRect(), ur = list.getBoundingClientRect();
      const rowTop = lr.top - ur.top, rowBot = lr.bottom - ur.top;
      const want = pointerY === null ? rowTop + lr.height / 2 - 94 : pointerY - ur.top - 94;
      ty = Math.max(rowTop - 40, Math.min(rowBot - 148, want));
      yy += (ty - yy) * (paused() ? 1 : 0.15);
      float.style.transform = 'translateY(' + yy.toFixed(1) + 'px)';
      if (Math.abs(ty - yy) > 0.3) raf = requestAnimationFrame(follow);
    };
    const open = (li, viaKey) => {
      if (!wide.matches || !fine.matches || !D.classList.contains('fx')) return;
      const k = li.dataset.cover;
      if (cur !== li) {
        const first = !cur;
        cur = li;
        (li.dataset.img ? Promise.resolve('<img src="' + li.dataset.img + '" alt="">') : get(k)).then((svg) => {
          if (cur !== li) return;
          float.innerHTML = svg;
          float.classList.toggle('flow', !li.classList.contains('soon') && !paused());
          float.classList.add('open');
        });
        if (first) { const lr = li.getBoundingClientRect(), ur = list.getBoundingClientRect(); yy = lr.top - ur.top + lr.height / 2 - 94; }
      }
      if (viaKey) pointerY = null;
      if (!raf) raf = requestAnimationFrame(follow);
    };
    const close = () => { cur = null; float.classList.remove('open', 'flow'); };
    $$('li[data-cover]', list).forEach((li) => {
      li.addEventListener('pointerenter', (e) => { pointerY = e.clientY; open(li); });
      li.addEventListener('pointermove', (e) => { pointerY = e.clientY; if (!raf) raf = requestAnimationFrame(follow); });
      li.addEventListener('focusin', () => open(li, true));
      li.addEventListener('focusout', close);
    });
    list.addEventListener('pointerleave', close);
  }

  // ---------- view transitions follow the motion switch ----------
  const skipVT = (e) => { if (e.viewTransition && (paused() || still.matches)) e.viewTransition.skipTransition(); };
  window.addEventListener('pageswap', skipVT);
  window.addEventListener('pagereveal', (e) => {
    skipVT(e);
    if (e.viewTransition) D.classList.add('vt-in');
  });

  // ---------- the live picture ----------
  if (D.classList.contains('stage')) {
    const load = () => {
      const s = document.createElement('script');
      s.src = 'assets/world.js?v=' + (D.dataset.wv || '');
      document.body.appendChild(s);
    };
    if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 300 });
    else setTimeout(load, 120);
  }
})();

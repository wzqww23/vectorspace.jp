{
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg';

  // Header: glass and hairline once the page scrolls.
  const top = document.querySelector('.top');
  const bar = document.querySelector('.progress');
  const deeps = [...document.querySelectorAll('.deep')];
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    if (top) {
      top.classList.toggle('scrolled', window.scrollY > 8);
      const y = top.offsetHeight / 2;
      top.classList.toggle('dark', deeps.some((d) => {
        const r = d.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      }));
    }
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(4) + ')';
    }
  };
  window.addEventListener('resize', () => requestAnimationFrame(onScroll), { passive: true });
  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  }, { passive: true });
  onScroll();

  // Motion switch: pauses the hero field and the loop pulse; remembered on this device.
  const root = document.documentElement;
  const paused = () => root.dataset.motion === 'off';
  const btn = document.querySelector('.motion');
  const syncBtn = () => {
    if (!btn) return;
    btn.setAttribute('aria-pressed', paused() ? 'true' : 'false');
    btn.querySelector('.lbl').textContent = paused() ? 'Play motion' : 'Pause motion';
  };
  if (btn) {
    if (still.matches) btn.hidden = true;
    syncBtn();
    btn.addEventListener('click', () => {
      if (paused()) delete root.dataset.motion;
      else root.dataset.motion = 'off';
      try {
        localStorage.setItem('vsl-motion', paused() ? 'off' : 'on');
      } catch (e) {}
      syncBtn();
      document.dispatchEvent(new Event('vsl-motion'));
    });
  }

  // Belief figure: one mind beside an institution.
  const uni = document.getElementById('uni');
  if (uni) {
    const N = 38, ux = 382, uy = 158, rx = 150, ry = 118;
    const pts = [];
    for (let i = 0; i < N; i++) {
      const r = Math.sqrt((i + 0.5) / N);
      const a = i * 2.39996;
      const j = Math.sin(i * 12.9898) * 0.06;
      pts.push({ x: ux + Math.cos(a) * (r + j) * rx, y: uy + Math.sin(a) * (r + j) * ry, s: 2.6 + ((i * 7) % 5) * 0.45 });
    }
    const seen = new Set();
    const edges = [];
    pts.forEach((p, i) => {
      pts
        .map((q, k) => ({ k, d: Math.hypot(p.x - q.x, p.y - q.y) }))
        .filter((o) => o.k !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3)
        .forEach((o) => {
          const key = Math.min(i, o.k) + '-' + Math.max(i, o.k);
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([i, o.k, o.d]);
          }
        });
    });
    const delay = (p) => Math.round(Math.hypot(p.x - ux, p.y - uy) * 5);
    const lines = edges
      .map(([a, b, d]) => {
        const p = pts[a], q = pts[b];
        return '<line x1="' + p.x.toFixed(1) + '" y1="' + p.y.toFixed(1) + '" x2="' + q.x.toFixed(1) + '" y2="' + q.y.toFixed(1) +
          '" style="--l:' + d.toFixed(1) + ';--d:' + (300 + Math.min(delay(p), delay(q))) + 'ms"/>';
      })
      .join('');
    const nodes = pts
      .map((p, i) => '<circle class="n' + (i === 0 ? ' one' : '') + '" cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="' +
        (i === 0 ? 5 : p.s).toFixed(1) + '" style="--d:' + delay(p) + 'ms"/>')
      .join('');
    uni.innerHTML =
      '<circle class="halo" cx="78" cy="158" r="22"/><circle class="halo" cx="78" cy="158" r="40" style="opacity:.18"/>' +
      '<circle class="n one" cx="78" cy="158" r="7" style="--d:0ms"/>' +
      '<text x="78" y="322" text-anchor="middle">a PhD</text>' +
      lines + nodes +
      '<text x="' + ux + '" y="322" text-anchor="middle">a university</text>';
    const uniObs = new IntersectionObserver((es) => {
      if (es[0].isIntersecting) {
        uni.classList.add('in');
        uniObs.disconnect();
      }
    }, { threshold: 0.35 });
    uniObs.observe(uni);
  }

  // Method loop: a pulse travels the loop and lights each station it passes.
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
    const sts = [...document.querySelectorAll('.loop .st')].map((el) => ({ el, a: parseFloat(el.dataset.st), t: 0 }));
    let phi = -150, last = 0, raf = 0, on = false, inView = false;
    const sync = () => {
      const want = inView && !still.matches && !paused();
      if (want && !on) {
        on = true;
        last = 0;
        raf = requestAnimationFrame(tick);
      } else if (!want && on) {
        on = false;
        cancelAnimationFrame(raf);
      }
    };
    const draw = () => {
      dots.forEach((c, j) => {
        const a = ((phi - j * 1.6) * Math.PI) / 180;
        c.setAttribute('cx', (cx + Math.cos(a) * R).toFixed(1));
        c.setAttribute('cy', (cy + Math.sin(a) * R).toFixed(1));
      });
    };
    const tick = (now) => {
      const dt = last ? Math.min(50, now - last) : 16;
      last = now;
      phi += dt * 0.04;
      if (phi > 210) phi -= 360;
      sts.forEach((s) => {
        let d = Math.abs(((phi - s.a + 540) % 360) - 180);
        if (d < 3 && now - s.t > 1000) {
          s.t = now;
          s.el.classList.add('hit');
          setTimeout(() => s.el.classList.remove('hit'), 650);
        }
      });
      draw();
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    draw();
    const loopObs = new IntersectionObserver((es) => {
      inView = es[0].isIntersecting;
      sync();
    });
    loopObs.observe(comet.closest('figure'));
    still.addEventListener('change', sync);
    document.addEventListener('vsl-motion', sync);
  }
}

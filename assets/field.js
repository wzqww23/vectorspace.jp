/* Hero flow field: particles drift in from scattered positions and settle
   into one orbit around a single point, the task inside the company. */
{
  const fig = document.querySelector('.hero-fig');
  const cv = document.getElementById('field');
  if (fig && cv && cv.getContext && (document.documentElement.classList.contains('tierc') || !fig.querySelector('.poster'))) {
    const ctx = cv.getContext('2d');
    const still0 = matchMedia('(prefers-reduced-motion: reduce)');
    const noFx = !document.documentElement.classList.contains('fx');
    const still = { get matches() { return noFx || still0.matches; }, addEventListener: (t, f) => still0.addEventListener(t, f) };
    const probe = (v) => {
      const s = document.createElement('span');
      s.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden;color:var(' + v + ')';
      fig.appendChild(s);
      return s;
    };
    const pInk = probe('--ink');
    const pAcc = probe('--accent');
    let inkC = 'rgba(0,0,0,.2)';
    let accC = 'rgba(0,0,0,.5)';
    let accS = '#000';
    const rgba = (c, a) => {
      const m = c.match(/[\d.]+/g) || [0, 0, 0];
      return 'rgba(' + m[0] + ',' + m[1] + ',' + m[2] + ',' + a + ')';
    };
    const colours = () => {
      const i = getComputedStyle(pInk).color;
      const a = getComputedStyle(pAcc).color;
      inkC = rgba(i, 0.16);
      accC = rgba(a, 0.5);
      accS = rgba(a, 1);
    };

    let w = 0, h = 0, cx = 0, cy = 0, R = 0, dpr = 1;
    let parts = [];
    let t = 0;
    let mouse = null;
    let running = false;
    let visible = true;
    let raf = 0;
    let last = 0;
    let pulse = 0;
    let fade = 0;
    const paused = () => document.documentElement.dataset.motion === 'off';

    const spawn = (p, fresh) => {
      // Mostly from the edges and scattered field, some near the orbit.
      const ang = Math.random() * Math.PI * 2;
      const rr = R * (0.9 + Math.random() * 2.6);
      p.x = cx + Math.cos(ang) * rr * (w / Math.max(w, h)) * 1.25;
      p.y = cy + Math.sin(ang) * rr * (h / Math.max(w, h)) * 1.25;
      if (fresh && Math.random() < 0.35) {
        p.x = Math.random() * w;
        p.y = Math.random() * h;
      }
      p.life = 120 + Math.random() * 380;
    };

    const size = () => {
      w = fig.clientWidth;
      h = fig.clientHeight;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx = w * 0.5;
      cy = h * 0.5;
      R = Math.min(w, h) * (w < 600 ? 0.27 : 0.29);
      // shrink the orbit, within limits, so the widest label fits beside it
      let tagW = 0;
      for (const el of fig.querySelectorAll('.tag:not([data-core])')) {
        el.style.whiteSpace = '';
        el.style.maxWidth = '';
        tagW = Math.max(tagW, el.offsetWidth);
      }
      const k = w < 600 ? 1.2 : 1.3;
      R = Math.max(Math.min(w, h) * 0.24, Math.min(R, (w / 2 - tagW - 16) / k));
      const n = Math.round(Math.min(1700, Math.max(500, (w * h) / 240)));
      parts = [];
      for (let i = 0; i < n; i++) {
        const p = { x: 0, y: 0, life: 0 };
        spawn(p, true);
        p.life = Math.random() * 500;
        parts.push(p);
      }
      place();
    };

    const place = () => {
      const tags = fig.querySelectorAll('.tag');
      for (const el of tags) {
        el.style.left = '0';
        el.style.top = '0';
        el.style.whiteSpace = '';
        el.style.maxWidth = '';
        el.style.textAlign = '';
        let tw = el.offsetWidth;
        let th = el.offsetHeight;
        let x, y;
        if (el.hasAttribute('data-core')) {
          x = cx - tw / 2;
          y = cy + 16;
        } else {
          const a = (parseFloat(el.dataset.a) * Math.PI) / 180;
          const c = Math.cos(a);
          const s = Math.sin(a);
          const k = w < 600 ? 1.2 : 1.3;
          const px = cx + c * R * k;
          const py = cy + s * R * k;
          el.classList.toggle('r', c < -0.25);
          if (c < -0.25 && px - tw < 12) {
            el.style.whiteSpace = 'normal';
            el.style.textAlign = 'right';
            el.style.maxWidth = Math.max(64, px - 12) + 'px';
            tw = el.offsetWidth;
            th = el.offsetHeight;
          }
          x = c < -0.25 ? px - tw : Math.abs(c) <= 0.25 ? px - tw / 2 : px;
          y = py - th / 2;
        }
        x = Math.max(12, Math.min(w - tw - 12, x));
        y = Math.max(12, Math.min(h - th - 12, y));
        el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
        el.classList.add('on');
      }
    };

    const step = (k) => {
      t += 0.004 * k;
      fade += k;
      if (fade >= 3) {
        // fade in larger steps so 8-bit alpha rounding cannot leave a haze
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0,0,0,' + (1 - Math.pow(0.925, fade)).toFixed(3) + ')';
        ctx.fillRect(0, 0, w, h);
        ctx.globalCompositeOperation = 'source-over';
        fade = 0;
      }
      const inkPath = new Path2D();
      const accPath = new Path2D();
      const sp = 1.15 * k;
      for (const p of parts) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const r = Math.hypot(dx, dy) || 1;
        const ux = dx / r;
        const uy = dy / r;
        const z = (r - R) / (R * 0.5);
        const order = Math.exp(-z * z);
        const ang =
          Math.sin(p.x * 0.009 + t * 1.3) + Math.cos(p.y * 0.011 - t) + Math.sin((p.x - p.y) * 0.006 + t * 0.7);
        const chaos = 1 - order * 0.85;
        const vr = ((R - r) / R) * (0.55 + 0.9 * order);
        const vt = 0.35 + 1.75 * order;
        let vx = ux * vr - uy * vt + Math.cos(ang * 1.6) * 1.1 * chaos;
        let vy = uy * vr + ux * vt + Math.sin(ang * 1.6) * 1.1 * chaos;
        if (mouse) {
          const mx = p.x - mouse.x;
          const my = p.y - mouse.y;
          const md = Math.hypot(mx, my);
          if (md < 150 && md > 0.1) {
            const f = (1 - md / 150) * 2.4;
            vx += (-my / md) * f + (mx / md) * f * 0.5;
            vy += (mx / md) * f + (my / md) * f * 0.5;
          }
        }
        const nx = p.x + vx * sp;
        const ny = p.y + vy * sp;
        const path = order > 0.45 ? accPath : inkPath;
        path.moveTo(p.x, p.y);
        path.lineTo(nx, ny);
        p.x = nx;
        p.y = ny;
        p.life -= k;
        if (p.life <= 0 || nx < -20 || ny < -20 || nx > w + 20 || ny > h + 20) spawn(p, false);
      }
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = inkC;
      ctx.stroke(inkPath);
      ctx.strokeStyle = accC;
      ctx.stroke(accPath);
      // the task: one solid point and a slow pulse
      pulse = (pulse + 0.006 * k) % 1;
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + pulse * 26, 0, Math.PI * 2);
      ctx.strokeStyle = rgba(accS, (1 - pulse) * 0.35);
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fillStyle = accS;
      ctx.fill();
    };

    const frame = (now) => {
      const k = last ? Math.min(2.5, (now - last) / 16.67) : 1;
      last = now;
      step(k);
      raf = running ? requestAnimationFrame(frame) : 0;
    };

    const drawStill = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < 90; i++) step(1);
    };
    const start = () => {
      if (still.matches) return;
      if (running || !visible || document.hidden || paused()) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const redraw = () => {
      ctx.clearRect(0, 0, w, h);
      if (still.matches) drawStill();
    };
    colours();
    size();
    if (still.matches) drawStill();
    start();

    let firstSize = true;
    const ro = new ResizeObserver(() => {
      if (firstSize) {
        firstSize = false;
        return;
      }
      size();
      redraw();
    });
    ro.observe(fig);
    const io = new IntersectionObserver((es) => {
      visible = es[0].isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(fig);
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    still.addEventListener('change', () => {
      stop();
      redraw();
      start();
    });
    const onTheme = () => {
      colours();
      redraw();
    };
    const themeObs = new MutationObserver(onTheme);
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', onTheme);
    document.addEventListener('vsl-motion', () => (paused() ? stop() : start()));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => {
      size();
      redraw();
    });
    fig.addEventListener('pointermove', (e) => {
      const b = cv.getBoundingClientRect();
      mouse = { x: e.clientX - b.left, y: e.clientY - b.top };
    });
    fig.addEventListener('pointerleave', () => {
      mouse = null;
    });
  }
}

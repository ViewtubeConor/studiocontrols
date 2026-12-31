(() => {
  'use strict';

  const D = [
    ['Dashboard', '#FF5B85', 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],
    ['Studio', '#FF735C', 'M4 5h16v14H4zM10 9l5 3-5 3z'],
    ['Projects', '#FFA451', 'M3 6h7l2 2h9v11H3z'],
    ['AI Brain', '#FFD541', 'M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z'],
    ['Analytics', '#BCE742', 'M5 20v-8M12 20V4M19 20V9'],
    ['Editor', '#3DE364', 'M4 20l1-5L16 4l4 4L9 19zM13 7l4 4'],
    ['Vault', '#33D7FF', 'M5 11h14v9H5zM8 11V8a4 4 0 018 0v3'],
    ['Resources', '#4D8BFF', 'M12 6v14M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z'],
    ['Settings', '#9D5CFF', 'M4 7h16M4 17h16M9 4v6M15 14v6'],
    ['User Guide', '#FF6EC7', 'M9 9a3 3 0 116 0c0 2-3 2-3 5M12 18v.5']
  ];
  const ARROWS = [
    ['M2 2l6 18-6 18'],
    ['M1 6l4 14-4 14M6 6l4 14-4 14'],
    ['M2 1l5 19-5 19', '', '0 0 9 40'],
    ['M2 3l6 17-6 17z', 1],
    ['M1.5 2l6 18-6 18M9 2v36']
  ];

  const SPECIMENS = [
    { id: 'glide', label: 'Glide', skin: '', arrow: -1, mode: 'hard', start: 0, lag: 90, ratio: 0.6 },
    { id: 'magnet', label: 'Soft magnet with double arrows', skin: 'k2', arrow: 1, mode: 'magnet', start: 4, lag: 110, ratio: 0.6 },
    { id: 'spring', label: 'Spring with long thin arrows', skin: 'fc', arrow: 2, mode: 'spring', start: 6, lag: 130, ratio: 0.6 },
    { id: 'momentum', label: 'Momentum with thin triangle arrows', skin: 'k7', arrow: 3, mode: 'momentum', start: 8, lag: 90, ratio: 0.7 },
    { id: 'paged', label: 'Paged with chevron-and-bar arrows', skin: 'k5', arrow: 4, mode: 'paged', start: 0, lag: 120, ratio: 0.5 }
  ];

  const svg = (d) => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>';
  const tint = (i) => '--sc-snap-p:' + D[i][1] + ';--sc-snap-s:' + D[(i + 1) % 10][1];
  const order = (start, n) => [...Array(n)].map((_, j) => (start + j) % 10);
  const tab = (g, j) => '<button type="button" class="sc-snap-tab" data-j="' + j + '" aria-label="' + D[g][0] + '" style="' + tint(g) + '">'
    + '<i class="sc-snap-icon">' + svg(D[g][2]) + '</i>'
    + '<b class="sc-snap-panel"><em class="sc-snap-label">' + D[g][0] + '</em></b></button>';

  // Critically damped position model carried over from the reference design.
  const crit = (x, v, T, w, dt) => {
    const y = x - T, B = v + w * y, e = Math.exp(-w * dt);
    return [T + (y + B * dt) * e, (B - w * (y + B * dt)) * e];
  };

  const build = (host, o) => {
    if (host._snapDispose) host._snapDispose();
    const n = o.n || 10, ix = order(o.start || 0, n), mode = o.mode;
    const hasArrows = o.arrow >= 0;
    const cl = (v) => Math.max(0, Math.min(n - 1, v));
    const T0 = (o.lag || 90) / 1000, RT = o.ratio || 0.6;
    const arrow = (dir) => '<button type="button" class="sc-snap-arrow' + (ARROWS[o.arrow][1] ? ' is-filled' : '') + '" data-dir="' + dir
      + '" aria-label="' + (dir === 'prev' ? 'Previous' : 'Next') + ' section"><u class="sc-snap-arrow-face"><svg viewBox="'
      + (ARROWS[o.arrow][2] || '0 0 10 40') + '" aria-hidden="true"><path d="' + ARROWS[o.arrow][0] + '"/></svg></u></button>';

    host.innerHTML = '<div class="sc-snap-rail"><div class="sc-snap-vp" tabindex="0" role="group" aria-label="Section navigation"><div class="sc-snap-trk">'
      + ix.map(tab).join('') + '</div></div>' + (hasArrows ? arrow('prev') + arrow('next') : '') + '</div>'
      + '<div class="sc-snap-readout" aria-live="polite"></div>';

    const rail = host.querySelector('.sc-snap-rail');
    const vp = host.querySelector('.sc-snap-vp');
    const trk = host.querySelector('.sc-snap-trk');
    const tabs = [...host.querySelectorAll('.sc-snap-tab')];
    const prevBtn = host.querySelector('.sc-snap-arrow[data-dir="prev"]');
    const nextBtn = host.querySelector('.sc-snap-arrow[data-dir="next"]');
    const readout = host.querySelector('.sc-snap-readout');

    let S = 0, bd = 1, inner = 0, Pw = 0, tot = 0;
    let pr = Math.min(o.index || 0, n - 1), vr = 0, pt = pr, sel = -1;
    let drag = 0, follow = 0, drv = null, looping = 0, dead = 0, ds = 0;
    const pi = tabs.map(() => pr), vi = tabs.map(() => 0), Tn = [0];
    for (let k = 1; k < n; k++) Tn.push(Tn[k - 1] + Math.pow(RT, k - 1));
    const tauAt = (i) => { const w = (1 + ds) / 2; return T0 * (w * Tn[i] + (1 - w) * Tn[n - 1 - i]); };
    const stop = () => { drv = null; };
    const mag = (v) => v - 0.45 * Math.sin(2 * Math.PI * v) / (2 * Math.PI);

    const measure = () => {
      S = tabs[0].querySelector('.sc-snap-icon').offsetWidth;
      bd = parseFloat(getComputedStyle(rail).borderLeftWidth) || 1;
      inner = vp.clientWidth;
      const widest = Math.max(...tabs.map((t) => {
        const e = t.querySelector('.sc-snap-label');
        e.style.width = 'auto'; e.style.margin = '0';
        const w = e.offsetWidth;
        e.style.width = ''; e.style.margin = '';
        return w;
      })) + 0.6 * (S + 2 * bd);
      const pc = S + bd;
      const P0 = Math.min(widest, Math.max(2 * S, inner - S - 2 * bd - Math.min(2, n - 1) * pc));
      const fill = inner - n * pc;
      if (fill >= P0) Pw = fill;
      else {
        const u = bd + S / 2, k = Math.floor((inner - P0 - u) / pc);
        Pw = k >= 0 ? inner - k * pc - u : P0;
      }
      tot = n * S + n * bd + Pw;
    };

    const lay = (pv) => {
      pv = cl(pv);
      const L = [];
      let a = 0;
      tabs.forEach((_, i) => {
        const q = Math.max(0, 1 - Math.abs(i - pv)), g = q * q * (3 - 2 * q), last = i === n - 1, r0 = last ? 0 : bd;
        L.push(a);
        a += S + r0 + (bd + Pw + (last ? 0 : bd) - r0) * g;
      });
      return { L, x: Math.max(0, Math.min(Math.max(0, tot - inner), pv * (S + bd))) };
    };

    const render = (Ls, x, s, gs) => {
      tabs.forEach((t, i) => {
        const last = i === n - 1;
        const r = Math.max(last ? 0 : bd, (last ? tot - x : Ls[i + 1]) - Ls[i] - S);
        const panel = t.querySelector('.sc-snap-panel');
        panel.style.width = r + 'px';
        panel.firstChild.classList.toggle('is-hidden', gs[i] < 0.04);
        t.classList.toggle('is-open', i === s);
        t.setAttribute('aria-current', i === s ? 'true' : 'false');
      });
      trk.style.transform = 'translateX(' + Ls[0] + 'px)';
      if (s !== sel) {
        sel = s;
        readout.textContent = 'Open: ' + D[ix[s]][0];
        host.dispatchEvent(new CustomEvent('snapchange', { bubbles: true, detail: { index: s, label: D[ix[s]][0] } }));
      }
      if (hasArrows) {
        prevBtn.classList.toggle('is-visible', s > 0);
        nextBtn.classList.toggle('is-visible', s < n - 1);
      }
    };

    const frame = (dt) => {
      let busy = 0;
      const Ls = [], gs = [];
      ds += (Math.max(-1, Math.min(1, vr / 0.7)) - ds) * (1 - Math.exp(-dt * 10));
      tabs.forEach((_, i) => {
        const tau = T0 ? tauAt(i) : 0;
        let x = pi[i], v = vi[i];
        if (tau < 0.004) { x = pr; v = 0; } else [x, v] = crit(x, v, pr, 2 / tau, dt);
        pi[i] = x; vi[i] = v;
        if (Math.abs(x - pr) > 0.0015 || Math.abs(v) > 0.003) busy = 1;
        const ly = lay(x), q = Math.max(0, 1 - Math.abs(i - cl(x)));
        Ls.push(ly.L[i] - ly.x);
        gs.push(q * q * (3 - 2 * q));
      });
      render(Ls, lay(pr).x, Math.round(cl(pr)), gs);
      return busy;
    };

    const kick = () => {
      if (looping || dead) return;
      looping = 1;
      let last = performance.now();
      requestAnimationFrame(function step(now) {
        if (dead) { looping = 0; return; }
        const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
        last = now;
        if (drv) { if (drv(dt) === false) drv = null; }
        else if (drag || follow) [pr, vr] = crit(pr, vr, cl(mode === 'magnet' ? mag(pt) : pt), 30, dt);
        const busy = frame(dt);
        if (drag || follow || drv || busy) requestAnimationFrame(step); else looping = 0;
      });
    };

    const rest = (T, w, z) => {
      T = cl(T);
      drv = (dt) => {
        if (z >= 1) [pr, vr] = crit(pr, vr, T, w, dt);
        else {
          const m = Math.ceil(dt / 0.008), h = dt / m;
          for (let k = 0; k < m; k++) { vr += (-w * w * (pr - T) - 2 * z * w * vr) * h; pr += vr * h; }
        }
        pr = Math.max(-0.3, Math.min(n - 1 + 0.3, pr));
        if (Math.abs(pr - T) < 5e-4 && Math.abs(vr) < 5e-3) { pr = T; vr = 0; return false; }
      };
      kick();
    };

    const momentum = () => {
      drv = (dt) => {
        const a = Math.abs(vr), w = 1 - Math.min(1, a / 2.2);
        vr *= Math.exp(-dt * 2.4);
        vr += (-60 * w * Math.sin(2 * Math.PI * pr) / (2 * Math.PI) - 12 * w * vr) * dt;
        pr += vr * dt;
        if (pr < 0 || pr > n - 1) { pr = cl(pr); vr = 0; }
        if (a < 0.04 && Math.abs(pr - Math.round(pr)) < 0.003) { pr = Math.round(pr); vr = 0; return false; }
      };
      kick();
    };

    let sx = 0, sp = 0, moved = 0;
    const settle = () => {
      const base = Math.round(sp);
      if (mode === 'paged') {
        const d = pr - base;
        let T = base;
        if (Math.abs(d) > 0.22 || Math.abs(vr) > 0.7) T = base + ((d + vr * 0.3) > 0 ? 1 : -1);
        rest(T, 7, 1);
      } else if (mode === 'momentum') momentum();
      else rest(Math.round(pr + vr * 0.26), mode === 'magnet' ? 7 : mode === 'spring' ? 10 : 8.5, mode === 'spring' ? 0.72 : 1);
    };
    const go = (j) => { j = cl(j); if (Math.abs(pr - j) < 0.002 && !drv) return; stop(); rest(j, 6.2, 1); };

    vp.addEventListener('pointerdown', (e) => { stop(); drag = 1; moved = 0; sx = e.clientX; sp = pr; pt = pr; vp.setPointerCapture(e.pointerId); kick(); });
    vp.addEventListener('pointermove', (e) => { if (!drag) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = 1; pt = sp - dx / (S + bd); });
    vp.addEventListener('pointerup', (e) => {
      if (!drag) return;
      drag = 0;
      if (!moved) {
        const t = document.elementFromPoint(e.clientX, e.clientY)?.closest('.sc-snap-tab');
        if (t) go(tabs.indexOf(t)); else settle();
        return;
      }
      settle();
    });
    vp.addEventListener('pointercancel', () => { drag = 0; settle(); });
    let wheelTimer = 0;
    vp.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault(); stop();
      if (!follow) { pt = pr; sp = pr; }
      follow = 1;
      pt = cl(pt + e.deltaX / (S + bd) / 1.2);
      kick();
      clearTimeout(wheelTimer);
      wheelTimer = setTimeout(() => { follow = 0; settle(); }, 140);
    }, { passive: false });
    vp.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(sel + 1); e.preventDefault(); }
      else if (e.key === 'ArrowLeft') { go(sel - 1); e.preventDefault(); }
    });
    const onClick = (e) => {
      if (e.target.closest('.sc-snap-arrow[data-dir="prev"]')) go(sel - 1);
      else if (e.target.closest('.sc-snap-arrow[data-dir="next"]')) go(sel + 1);
      else {
        const t = e.target.closest('.sc-snap-tab');
        if (t && e.detail === 0) go(tabs.indexOf(t));
      }
    };
    host.addEventListener('click', onClick);
    const ro = new ResizeObserver(() => { measure(); kick(); });
    ro.observe(vp);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); kick(); });
    host._snapDispose = () => { dead = 1; stop(); clearTimeout(wheelTimer); host.removeEventListener('click', onClick); ro.disconnect(); };
    measure();
    frame(0.016);
    return host;
  };

  const create = (spec = SPECIMENS[0]) => {
    const host = document.createElement('div');
    host.className = 'sc-snap-nav';
    host.id = 'studio-snap-accordion-' + spec.id;
    host.dataset.vtStudioControl = 'true';
    host.dataset.vtLibraryComponent = 'StudioSnapAccordionNavigation';
    host.dataset.snapSkin = spec.skin || '';
    host.setAttribute('data-size', 'standard');
    host.dataset.sizeTierScope = 'composition';
    host.dataset.sizeTierBase = 'standard';
    host.dataset.sizeTierPolicy = 'largest';
    host._snapSpec = spec;
    return host;
  };

  const bind = (host) => {
    if (!host || host.dataset.snapBound === 'true') return host;
    host.dataset.snapBound = 'true';
    return build(host, { ...host._snapSpec, n: 10, index: 0 });
  };

  const mount = () => {
    const root = document.querySelector('#direct-primitives');
    if (!root || root.querySelector('[data-primitive="StudioSnapAccordionNavigation"]')) return;
    const section = document.createElement('section');
    section.className = 'sc-section';
    section.dataset.primitive = 'StudioSnapAccordionNavigation';
    section.innerHTML = '<div class="sc-section-head"><h2>Snap accordion navigation</h2><p>SWIPE, FLICK OR TAP \u00B7 OPEN SECTION DOCKS LEFT \u00B7 TIER HEIGHT, STROKE AND RADIUS FROM GLOBAL TOKENS</p></div>';
    const wrap = document.createElement('div');
    wrap.className = 'sc-snap-specimens';
    SPECIMENS.forEach((spec) => {
      const item = document.createElement('div');
      item.className = 'sc-snap-specimen';
      const caption = document.createElement('div');
      caption.className = 'sc-snap-caption';
      caption.textContent = spec.label;
      const host = create(spec);
      item.append(caption, host);
      wrap.append(item);
    });
    section.append(wrap);
    root.append(section);
    wrap.querySelectorAll('.sc-snap-nav').forEach(bind);
  };

  globalThis.StudioSnapAccordionNavigation = Object.freeze({ SPECIMENS, create, bind, build, mount });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();

(() => {
  'use strict';

  const ITEMS = [
    { id: 'overview', label: 'Overview', icon: 'layers' },
    { id: 'schedule', label: 'Schedule', icon: 'calendar' },
    { id: 'insights', label: 'Insights', icon: 'chart' }
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]
  ));
  const iconMarkup = (kind) => globalThis.StudioIcon?.markup?.(kind) || '';

  // Train easing: slow start, fast middle, long drift.
  const easeTrain = (t) => {
    const x = Math.max(0, Math.min(1, t));
    return 1 - Math.pow(1 - Math.pow(x, 1.8), 4);
  };
  const easeTrainInverse = (y) => {
    const target = Math.max(0, Math.min(1, y));
    let low = 0;
    let high = 1;
    for (let i = 0; i < 24; i += 1) {
      const mid = (low + high) / 2;
      if (easeTrain(mid) < target) low = mid;
      else high = mid;
    }
    return (low + high) / 2;
  };
  const openPanelWidth = (inner, count, face, stroke = 0) => {
    if (count <= 0) return 0;
    const dividers = Math.max(0, count - 1) * Math.max(0, stroke);
    return Math.max(face, inner - count * face - dividers);
  };
  const iconPositions = (widths, stroke) => {
    let cursor = 0;
    return widths.map((width) => {
      const x = cursor;
      cursor += width + stroke;
      return x;
    });
  };
  // Compounding departure: the leader leaves first, each follower leaves after the previous has travelled about 2, 1, 1/2... icons.
  const planTrain = (fromWidths, toWidths, face, stroke, durationMs) => {
    const fromX = iconPositions(fromWidths, stroke);
    const toX = iconPositions(toWidths, stroke);
    const delays = fromX.map(() => 0);
    const moving = fromX.map((_, i) => i).filter((i) => Math.abs(toX[i] - fromX[i]) > 0.5);
    const leftward = moving.filter((i) => toX[i] < fromX[i]).sort((a, b) => a - b);
    const rightward = moving.filter((i) => toX[i] > fromX[i]).sort((a, b) => b - a);
    [leftward, rightward].forEach((group) => {
      if (!group.length) return;
      const leadDistance = Math.abs(toX[group[0]] - fromX[group[0]]);
      let cumulative = 0;
      group.forEach((index, order) => {
        if (order > 0) {
          const relativeStep = Math.min(0.95, (2 * face * Math.pow(0.5, order - 1)) / Math.max(1, leadDistance));
          cumulative += easeTrainInverse(relativeStep) * durationMs;
        }
        delays[index] = cumulative;
      });
    });
    return { fromX, toX, delays, totalDuration: Math.max(...delays, 0) + Math.max(1, durationMs) };
  };
  const trainWidthsAt = (plan, elapsed, durationMs, face, stroke, trackWidth) => {
    const duration = Math.max(1, durationMs);
    const x = plan.fromX.map((from, i) => {
      const t = Math.max(0, Math.min(1, (elapsed - plan.delays[i]) / duration));
      return from + (plan.toX[i] - from) * easeTrain(t);
    });
    return x.map((position, i) => {
      const edge = i < x.length - 1 ? x[i + 1] - stroke : trackWidth;
      return Math.max(face, edge - position);
    });
  };

  const initialIndex = (items, requested) => {
    if (requested !== undefined && items[requested] && !items[requested].disabled) return requested;
    for (let index = items.length - 1; index >= 0; index -= 1) {
      if (!items[index].disabled) return index;
    }
    return -1;
  };

  const create = ({
    id = 'studio-split-accordion', items = ITEMS, variant = 'saturated', borderTone = 'black',
    label = 'Split accordion', openOnHover, defaultIndex
  } = {}) => {
    const root = document.createElement('div');
    const hover = openOnHover ?? variant === 'hover';
    const open = initialIndex(items, defaultIndex);
    root.className = 'sc-split-accordion';
    root.id = id;
    root.setAttribute('role', 'tablist');
    root.setAttribute('aria-label', label);
    root.dataset.vtStudioControl = 'true';
    root.dataset.vtLibraryComponent = 'StudioSplitAccordion';
    root.setAttribute('data-size', 'standard');
    root.dataset.sizeTierScope = 'composition';
    root.dataset.sizeTierBase = 'standard';
    root.dataset.sizeTierPolicy = 'largest';
    root.dataset.variant = variant;
    root.dataset.border = borderTone;
    root.dataset.openOn = hover ? 'hover' : 'click';
    root.dataset.activeIndex = String(open);
    root.dataset.sectionCount = String(items.length);
    root.innerHTML = '<div class="sc-split-accordion__viewport"><div class="sc-split-accordion__track">'
      + items.map((item, index) => {
        const on = index === open;
        const panelId = id + '-panel-' + index;
        return '<div class="sc-split-accordion__item" role="presentation" data-active="' + on + '">'
          + '<button type="button" role="tab" class="sc-split-accordion__trigger" aria-selected="' + on + '" aria-expanded="' + on + '" aria-controls="' + panelId + '" aria-label="' + escapeHtml(item.label) + '" tabindex="' + (on ? 0 : -1) + '"' + (item.disabled ? ' disabled' : '') + '>'
          + '<span class="sc-split-accordion__face" aria-hidden="true">' + (item.iconMarkup || iconMarkup(item.icon)) + '</span></button>'
          + '<div id="' + panelId + '" class="sc-split-accordion__content" role="tabpanel" data-active="' + on + '" aria-hidden="' + !on + '">'
          + '<div class="sc-split-accordion__panel"><div class="sc-split-accordion__content-inner">' + escapeHtml(item.label) + '</div></div></div></div>';
      }).join('')
      + '</div></div>';
    return root;
  };

  const bind = (root, { motionDurationMs = 1000, hoverIntentMs = 70 } = {}) => {
    if (!root || root.dataset.accordionBound === 'true') return root;
    const viewport = root.querySelector('.sc-split-accordion__viewport');
    const track = root.querySelector('.sc-split-accordion__track');
    const itemEls = [...root.querySelectorAll('.sc-split-accordion__item')];
    const triggers = itemEls.map((el) => el.querySelector('.sc-split-accordion__trigger'));
    const contents = itemEls.map((el) => el.querySelector('.sc-split-accordion__content'));
    const count = itemEls.length;
    const hoverEnabled = root.dataset.openOn === 'hover';
    const motionQuery = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    let open = Number(root.dataset.activeIndex);
    let raf = null;
    let widths = [];
    let labelSet = new Set();
    let hoverTimer = null;

    const measure = () => {
      const face = triggers[0] ? triggers[0].getBoundingClientRect().width || 38 : 38;
      const stroke = parseFloat(getComputedStyle(root).borderTopWidth) || 0;
      return { face, inner: Math.max(0, root.clientWidth), stroke };
    };
    const applyFrame = (frame) => {
      widths = [...frame.widths];
      itemEls.forEach((el, i) => {
        el.style.width = Math.max(0, frame.widths[i] || 0) + 'px';
        contents[i].dataset.labelVisible = frame.labelVisible[i] ? 'true' : 'false';
      });
      const { stroke } = measure();
      track.style.width = (frame.widths.reduce((sum, width) => sum + width, 0) + Math.max(0, count - 1) * stroke) + 'px';
      viewport.scrollLeft = frame.scrollLeft;
    };
    const layoutForOpen = (index) => {
      const { face, inner, stroke } = measure();
      if (!count) return { widths: [], scrollLeft: 0, labelVisible: [] };
      const panel = openPanelWidth(inner, count, face, stroke);
      const w = itemEls.map((_, i) => face + (i === index ? panel : 0));
      const total = w.reduce((sum, width) => sum + width, 0) + Math.max(0, count - 1) * stroke;
      const center = w.slice(0, Math.max(0, index)).reduce((sum, width) => sum + width, 0) + Math.max(0, index) * stroke + (w[index] || face) / 2;
      const scrollLeft = total <= inner ? 0 : Math.max(0, Math.min(total - inner, center - inner / 2));
      return { widths: w, scrollLeft, labelVisible: itemEls.map((_, i) => i === index) };
    };
    const snap = (index) => {
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      const frame = layoutForOpen(index);
      labelSet = new Set(frame.labelVisible.flatMap((visible, i) => (visible ? [i] : [])));
      applyFrame(frame);
    };
    const animateTo = (previous, next) => {
      if (next < 0 || next >= count) { snap(next); return; }
      if (next === previous) { if (raf === null) snap(next); return; }
      if ((motionQuery && motionQuery.matches) || motionDurationMs <= 0) { snap(next); return; }
      if (raf !== null) cancelAnimationFrame(raf);
      raf = null;
      const { face, inner, stroke } = measure();
      const panel = openPanelWidth(inner, count, face, stroke);
      const canonicalFrom = itemEls.map((_, i) => face + (i === previous ? panel : 0));
      const fromWidths = widths.length === count ? widths.map((width) => Math.max(face, width)) : canonicalFrom;
      const toWidths = itemEls.map((_, i) => face + (i === next ? panel : 0));
      const trackWidth = toWidths.reduce((sum, width) => sum + width, 0) + Math.max(0, count - 1) * stroke;
      const plan = planTrain(fromWidths, toWidths, face, stroke, motionDurationMs);
      const fromScrollLeft = viewport.scrollLeft;
      const targetScrollLeft = layoutForOpen(next).scrollLeft;
      const shown = new Set(labelSet);
      shown.add(previous);
      shown.add(next);
      labelSet = shown;
      const start = performance.now();
      const tick = (now) => {
        const elapsed = now - start;
        const w = trainWidthsAt(plan, elapsed, motionDurationMs, face, stroke, trackWidth);
        const progress = easeTrain(Math.min(1, elapsed / plan.totalDuration));
        const scrollLeft = fromScrollLeft + (targetScrollLeft - fromScrollLeft) * progress;
        const labelVisible = w.map((width, i) => shown.has(i) || width > face + stroke + 0.5);
        applyFrame({ widths: w, scrollLeft, labelVisible });
        if (elapsed < plan.totalDuration) raf = requestAnimationFrame(tick);
        else { raf = null; snap(next); }
      };
      raf = requestAnimationFrame(tick);
    };
    const updateState = (index) => {
      itemEls.forEach((el, i) => {
        const on = i === index;
        el.dataset.active = String(on);
        triggers[i].setAttribute('aria-selected', String(on));
        triggers[i].setAttribute('aria-expanded', String(on));
        triggers[i].tabIndex = on ? 0 : -1;
        contents[i].dataset.active = String(on);
        contents[i].setAttribute('aria-hidden', String(!on));
      });
      root.dataset.activeIndex = String(index);
    };
    const setOpen = (index) => {
      if (index < 0 || index >= count || triggers[index].disabled) return;
      const previous = open;
      updateState(index);
      animateTo(previous, index);
      open = index;
      if (previous !== index) {
        root.dispatchEvent(new CustomEvent('accordionchange', { bubbles: true, detail: { index, previous } }));
      }
    };
    const cancelHover = () => {
      if (hoverTimer !== null) clearTimeout(hoverTimer);
      hoverTimer = null;
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener('click', () => { cancelHover(); setOpen(index); });
      trigger.addEventListener('pointerenter', (event) => {
        if (!hoverEnabled || event.pointerType !== 'mouse' || index === open) return;
        cancelHover();
        hoverTimer = setTimeout(() => { hoverTimer = null; setOpen(index); }, Math.max(0, hoverIntentMs));
      });
      trigger.addEventListener('pointerleave', cancelHover);
    });
    root.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || !count) return;
      const enabled = triggers.map((trigger, index) => ({ trigger, index })).filter((entry) => !entry.trigger.disabled);
      if (!enabled.length) return;
      const position = enabled.findIndex((entry) => entry.index === open);
      let target = position;
      if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (position + 1 + enabled.length) % enabled.length;
      else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (position - 1 + enabled.length) % enabled.length;
      else if (event.key === 'Home') target = 0;
      else if (event.key === 'End') target = enabled.length - 1;
      else return;
      event.preventDefault();
      setOpen(enabled[target].index);
      enabled[target].trigger.focus();
    });
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(() => { if (raf === null) snap(open < 0 ? 0 : open); }).observe(root);
    }

    updateState(open < 0 ? 0 : open);
    snap(open < 0 ? 0 : open);
    root.dataset.accordionBound = 'true';
    return root;
  };

  const mount = () => {
    const host = document.querySelector('#direct-primitives');
    if (!host || host.querySelector('[data-primitive="StudioSplitAccordion"]')) return;
    const section = document.createElement('section');
    section.className = 'sc-section';
    section.dataset.primitive = 'StudioSplitAccordion';
    section.innerHTML = '<div class="sc-section-head"><h2>Split accordion</h2><p>SECONDARY ICON RAILS \u00B7 PRIMARY TEXT PANEL \u00B7 TRAIN MOTION \u00B7 CLICK OR HOVER TO OPEN</p></div>';
    const wrap = document.createElement('div');
    wrap.className = 'sc-split-accordion-specimens';
    wrap.append(
      bind(create({ id: 'studio-split-accordion-default', label: 'Split accordion', variant: 'saturated' })),
      bind(create({ id: 'studio-split-accordion-hover', label: 'Split accordion, hover navigation', variant: 'hover' }))
    );
    section.append(wrap);
    host.append(section);
  };

  globalThis.StudioSplitAccordion = Object.freeze({
    ITEMS, create, bind, mount, easeTrain, easeTrainInverse, openPanelWidth, iconPositions, planTrain, trainWidthsAt
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();

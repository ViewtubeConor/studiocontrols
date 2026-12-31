(() => {
  'use strict';

  const SPEED_PER_HEIGHT = 2.5;
  const MINI_SPEED_MULTIPLIER = 1.75;
  const FALLBACK_COLORS = [
    'var(--sc-primary)',
    'var(--sc-secondary)',
    'color-mix(in srgb, var(--sc-primary) 45%, #fff)',
    'color-mix(in srgb, var(--sc-secondary) 45%, #fff)'
  ];
  const STAR = '<svg class="sc-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m12 2.8 2.85 5.78 6.38.93-4.62 4.5 1.09 6.36L12 17.37l-5.7 3 1.09-6.36-4.62-4.5 6.38-.93z"/></svg>';
  const PAUSE_PATH = 'M8 5v14M16 5v14';
  const PLAY_PATH = 'M7 4v16l13-8z';

  // Palette indexes follow the canonical twelve-colour order (rose ... pink).
  const SCENES = [
    { type: 'text', color: 7, variant: 'contrast', parts: [
      { t: 'Studio Controls scales from Micro to Titanic.' }, { g: '\u2726' },
      { t: 'One system, eight size tiers.' },
      { tag: { label: 'Tier ready', icon: 'check', color: 5 } }, { g: '\u25C6' },
      { t: 'Rails, strokes and radii follow the global size.' }
    ] },
    { type: 'icons', color: 11, variant: 'outline', tiles: [
      { icon: 'heart', fx: 'pop' }, { icon: 'bell', fx: 'ring' }, { icon: 'refresh', fx: 'spin' },
      { icon: 'download', fx: 'drop' }, { icon: 'star', fx: 'twinkle' }, { icon: 'thumbs-up', fx: 'pop' }
    ] },
    { type: 'text', color: 3, variant: 'soft', parts: [
      { t: 'Build with split rails, faces and dividers.' }, { g: '\u2605' },
      { t: 'Reuse before you invent.' },
      { tag: { label: 'Spectrum tag', icon: 'info', color: 9 } }, { g: '\u2756' },
      { t: 'Every part is a building block.' }
    ] },
    { type: 'icons', color: 9, variant: 'reverse', tiles: [
      { icon: 'layers', fx: 'float' }, { icon: 'calendar', fx: 'pop' }, { icon: 'chart', fx: 'twinkle' },
      { icon: 'eyedropper', fx: 'ring' }, { icon: 'settings', fx: 'spin' }, { icon: 'search', fx: 'pop' },
      { icon: 'music', fx: 'float' }
    ] },
    { type: 'text', color: 4, variant: 'glow', parts: [
      { t: 'Pair two colors and the whole library follows.' }, { g: '\u279C' },
      { t: 'Tags, badges and animated icons ride along.' },
      { tag: { label: 'Badge', icon: 'database', color: 2 } }, { g: '\u203B' },
      { tag: { label: 'Always on', icon: 'video', color: 0 } }, { g: '\u263E' },
      { t: 'Hover or press pause to stop the show.' }
    ] },
    { type: 'icons', color: 2, variant: 'contrast', tiles: [
      { icon: 'video', fx: 'pop' }, { icon: 'image', fx: 'float' }, { icon: 'folder', fx: 'pop' },
      { icon: 'database', fx: 'drop' }, { icon: 'list-filter', fx: 'ring' }, { icon: 'shapes', fx: 'spin' },
      { icon: 'sliders-horizontal', fx: 'twinkle' }
    ] }
  ];

  const palette = () => (
    typeof GLOBAL_PALETTE_HEX !== 'undefined' && GLOBAL_PALETTE_HEX && GLOBAL_PALETTE_HEX.length > 0
      ? GLOBAL_PALETTE_HEX
      : null
  );
  const sceneColor = (index) => {
    const colors = palette();
    return colors ? colors[index % colors.length] : FALLBACK_COLORS[index % FALLBACK_COLORS.length];
  };
  const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]
  ));
  const iconMarkup = (kind) => (kind === 'star' ? STAR : (globalThis.StudioIcon?.markup?.(kind) || ''));
  const toggleMarkup = (path) => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';

  const partMarkup = (part) => {
    if (part.t) return '<span class="sc-marquee__line">' + escapeHtml(part.t) + '</span>';
    if (part.g) return '<span class="sc-marquee__glyph" aria-hidden="true">' + part.g + '</span>';
    if (part.tag) {
      return '<span class="vt-studio-split-left-spectrum-tag sc-marquee__tag" style="--vt-spectrum-tag-color:' + sceneColor(part.tag.color) + '">'
        + '<span class="vt-studio-split-left-spectrum-tag__icon" aria-hidden="true">' + iconMarkup(part.tag.icon) + '</span>'
        + '<span class="vt-studio-split-left-spectrum-tag__text">' + escapeHtml(part.tag.label) + '</span></span>';
    }
    return '';
  };

  const sceneMarkup = (scene) => {
    const style = '--sc-marquee-scene:' + sceneColor(scene.color) + ';--sc-marquee-ink:' + sceneColor((scene.color + 1) % 12);
    const variant = scene.variant ? ' sc-marquee__scene--' + scene.variant : '';
    if (scene.type === 'icons') {
      return '<div class="sc-marquee__scene sc-marquee__scene--icons' + variant + '" data-marquee-scene="icons" style="' + style + '">'
        + scene.tiles.map((tile) => '<span class="sc-marquee__icon" data-fx="' + tile.fx + '">' + iconMarkup(tile.icon) + '</span>').join('')
        + '</div>';
    }
    return '<div class="sc-marquee__scene sc-marquee__scene--text' + variant + '" data-marquee-scene="text" style="' + style + '">'
      + scene.parts.map(partMarkup).join('') + '</div>';
  };

  const scenesMarkup = () => SCENES.map(sceneMarkup).join('');
  const readableText = () => SCENES
    .filter((scene) => scene.type === 'text')
    .map((scene) => scene.parts.filter((part) => part.t).map((part) => part.t).join(' '))
    .join(' ');

  const create = ({ id = 'studio-marquee', variant = 'standard' } = {}) => {
    const stacked = variant === 'stacked';
    const root = document.createElement('div');
    root.className = 'sc-marquee' + (stacked ? ' sc-marquee--stacked' : '');
    root.id = id;
    root.setAttribute('role', 'group');
    root.setAttribute('aria-label', 'Marquee');
    root.dataset.vtStudioControl = 'true';
    root.dataset.vtStudioControlFamily = 'module';
    root.dataset.vtLibraryComponent = 'StudioMarquee';
    root.dataset.split = 'right';
    root.setAttribute('data-size', 'standard');
    root.dataset.sizeTierScope = 'composition';
    root.dataset.sizeTierBase = 'standard';
    root.dataset.sizeTierPolicy = 'largest';
    root.innerHTML = '<span class="sc-marquee__sr">' + escapeHtml(readableText()) + '</span>'
      + '<div class="sc-marquee__viewport"><div class="sc-marquee__track" aria-hidden="true"></div></div>'
      + (stacked ? '<div class="sc-marquee__mini-viewport" data-size="mini" aria-hidden="true"><div class="sc-marquee__track sc-marquee__track--mini"></div></div>' : '')
      + '<button class="sc-marquee__toggle" type="button" data-rail="end" aria-label="Pause marquee">' + toggleMarkup(PAUSE_PATH) + '</button>';
    return root;
  };

  const bind = (root) => {
    if (!root || root.dataset.marqueeBound === 'true') return root;
    const viewport = root.querySelector('.sc-marquee__viewport');
    const tracks = [...root.querySelectorAll('.sc-marquee__track')];
    const track = tracks[0];
    const toggle = root.querySelector('.sc-marquee__toggle');
    if (!viewport || !track || !toggle) return root;
    const groupHtml = scenesMarkup();
    const copies = new Map();
    let frame = 0;

    const render = (target, count) => {
      copies.set(target, count);
      target.innerHTML = Array.from({ length: count }, () => '<div class="sc-marquee__group" data-marquee-group>' + groupHtml + '</div>').join('');
    };
    const measure = () => {
      frame = 0;
      tracks.forEach((target, index) => {
        const lane = target.closest('.sc-marquee__viewport, .sc-marquee__mini-viewport') || viewport;
        if (!copies.has(target)) render(target, 2);
        const distance = target.firstElementChild?.getBoundingClientRect().width || 0;
        if (!distance) return;
        const needed = Math.max(2, Math.ceil(lane.clientWidth / distance) + 1);
        if (needed !== copies.get(target)) render(target, needed);
        const multiplier = target.classList.contains('sc-marquee__track--mini') ? MINI_SPEED_MULTIPLIER : 1;
        const speed = Math.max(24, lane.clientHeight * SPEED_PER_HEIGHT * multiplier);
        target.style.setProperty('--sc-marquee-distance', distance + 'px');
        target.style.setProperty('--sc-marquee-duration', Math.max(6, distance / speed) + 's');
        if (index === 0) {
          root.style.setProperty('--sc-marquee-distance', distance + 'px');
          root.style.setProperty('--sc-marquee-duration', Math.max(6, distance / speed) + 's');
        }
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const paused = root.dataset.paused !== 'true';
      root.dataset.paused = String(paused);
      toggle.setAttribute('aria-label', paused ? 'Play marquee' : 'Pause marquee');
      toggle.innerHTML = toggleMarkup(paused ? PLAY_PATH : PAUSE_PATH);
    });

    tracks.forEach((target) => render(target, 2));
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(schedule);
      observer.observe(root);
      tracks.forEach((target) => observer.observe(target));
      const miniViewport = root.querySelector('.sc-marquee__mini-viewport');
      if (miniViewport) observer.observe(miniViewport);
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    root.dataset.marqueeBound = 'true';
    return root;
  };

  const mount = () => {
    const host = document.querySelector('#direct-primitives');
    if (!host || host.querySelector('[data-primitive="StudioMarquee"]')) return;
    const section = document.createElement('section');
    section.className = 'sc-section';
    section.dataset.primitive = 'StudioMarquee';
    section.innerHTML = '<div class="sc-section-head"><h2>Marquee</h2><p>V4 MARQUIS \u00B7 SPLIT RAIL FRAME \u00B7 SCROLLING TEXT AND ICON SCENES</p></div>';
    const marquee = create();
    section.append(marquee);
    const stacked = create({ id: 'studio-marquee-stacked', variant: 'stacked' });
    stacked.setAttribute('aria-label', 'Stacked Standard and Mini marquee');
    section.append(stacked);
    host.append(section);
    bind(marquee);
    bind(stacked);
  };

  globalThis.StudioMarquee = Object.freeze({ SCENES, create, bind, mount });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();

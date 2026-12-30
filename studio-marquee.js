(() => {
  'use strict';

  const SPEED_PER_HEIGHT = 2.5;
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
    { type: 'text', color: 7, parts: [
      { t: 'Studio Controls scales from Micro to Titanic.' }, { g: '\u2726' },
      { t: 'One system, eight size tiers.' },
      { tag: { label: 'Tier ready', icon: 'check', color: 5 } }, { g: '\u25C6' },
      { t: 'Rails, strokes and radii follow the global size.' }
    ] },
    { type: 'icons', color: 11, tiles: [
      { icon: 'heart', fx: 'pop' }, { icon: 'bell', fx: 'ring' }, { icon: 'refresh', fx: 'spin' },
      { icon: 'download', fx: 'drop' }, { icon: 'star', fx: 'twinkle' }, { icon: 'thumbs-up', fx: 'pop' }
    ] },
    { type: 'text', color: 3, parts: [
      { t: 'Build with split rails, faces and dividers.' }, { g: '\u2605' },
      { t: 'Reuse before you invent.' },
      { tag: { label: 'Spectrum tag', icon: 'info', color: 9 } }, { g: '\u2756' },
      { t: 'Every part is a building block.' }
    ] },
    { type: 'icons', color: 9, tiles: [
      { icon: 'layers', fx: 'float' }, { icon: 'calendar', fx: 'pop' }, { icon: 'chart', fx: 'twinkle' },
      { icon: 'eyedropper', fx: 'ring' }, { icon: 'settings', fx: 'spin' }, { icon: 'search', fx: 'pop' },
      { icon: 'music', fx: 'float' }
    ] },
    { type: 'text', color: 4, parts: [
      { t: 'Pair two colors and the whole library follows.' }, { g: '\u279C' },
      { t: 'Tags, badges and animated icons ride along.' },
      { tag: { label: 'Badge', icon: 'database', color: 2 } }, { g: '\u203B' },
      { tag: { label: 'Always on', icon: 'video', color: 0 } }, { g: '\u263E' },
      { t: 'Hover or press pause to stop the show.' }
    ] },
    { type: 'icons', color: 2, tiles: [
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
    const style = '--sc-marquee-scene:' + sceneColor(scene.color);
    if (scene.type === 'icons') {
      return '<div class="sc-marquee__scene sc-marquee__scene--icons" data-marquee-scene="icons" style="' + style + '">'
        + scene.tiles.map((tile) => '<span class="sc-marquee__icon" data-fx="' + tile.fx + '">' + iconMarkup(tile.icon) + '</span>').join('')
        + '</div>';
    }
    return '<div class="sc-marquee__scene sc-marquee__scene--text" data-marquee-scene="text" style="' + style + '">'
      + scene.parts.map(partMarkup).join('') + '</div>';
  };

  const scenesMarkup = () => SCENES.map(sceneMarkup).join('');
  const readableText = () => SCENES
    .filter((scene) => scene.type === 'text')
    .map((scene) => scene.parts.filter((part) => part.t).map((part) => part.t).join(' '))
    .join(' ');

  const create = ({ id = 'studio-marquee' } = {}) => {
    const root = document.createElement('div');
    root.className = 'sc-marquee';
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
      + '<button class="sc-marquee__toggle" type="button" data-rail="end" aria-label="Pause marquee">' + toggleMarkup(PAUSE_PATH) + '</button>';
    return root;
  };

  const bind = (root) => {
    if (!root || root.dataset.marqueeBound === 'true') return root;
    const viewport = root.querySelector('.sc-marquee__viewport');
    const track = root.querySelector('.sc-marquee__track');
    const toggle = root.querySelector('.sc-marquee__toggle');
    if (!viewport || !track || !toggle) return root;
    const groupHtml = scenesMarkup();
    let copies = 0;
    let frame = 0;

    const render = (count) => {
      copies = count;
      track.innerHTML = Array.from({ length: count }, () => '<div class="sc-marquee__group" data-marquee-group>' + groupHtml + '</div>').join('');
    };
    const measure = () => {
      frame = 0;
      if (!copies) render(2);
      const distance = track.firstElementChild.getBoundingClientRect().width;
      if (!distance) return;
      const needed = Math.max(2, Math.ceil(viewport.clientWidth / distance) + 1);
      if (needed !== copies) render(needed);
      const speed = Math.max(24, root.getBoundingClientRect().height * SPEED_PER_HEIGHT);
      root.style.setProperty('--sc-marquee-distance', distance + 'px');
      root.style.setProperty('--sc-marquee-duration', Math.max(6, distance / speed) + 's');
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(measure); };

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const paused = root.dataset.paused !== 'true';
      root.dataset.paused = String(paused);
      toggle.setAttribute('aria-label', paused ? 'Play marquee' : 'Pause marquee');
      toggle.innerHTML = toggleMarkup(paused ? PLAY_PATH : PAUSE_PATH);
    });

    render(2);
    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(schedule);
      observer.observe(root);
      observer.observe(track);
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
    host.append(section);
    bind(marquee);
  };

  globalThis.StudioMarquee = Object.freeze({ SCENES, create, bind, mount });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();

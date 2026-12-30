(() => {
  'use strict';

  const SPECIMENS = [
    { id: 'range', label: 'Range', options: ['Day', 'Week', 'Month'], selected: 1 },
    { id: 'view', label: 'View', options: ['Grid', 'List', 'Board', 'Calendar'], selected: 0 }
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"]/g, (char) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[char]
  ));

  const create = ({ id = 'studio-pressed-group', label = 'Pressed-in button group', options = [], selected = 0 } = {}) => {
    const root = document.createElement('div');
    root.className = 'sc-pressed-group';
    root.id = id;
    root.setAttribute('role', 'radiogroup');
    root.setAttribute('aria-label', label);
    root.dataset.vtStudioControl = 'true';
    root.dataset.vtLibraryComponent = 'StudioPressedButtonGroup';
    root.setAttribute('data-size', 'standard');
    root.dataset.sizeTierScope = 'composition';
    root.dataset.sizeTierBase = 'standard';
    root.dataset.sizeTierPolicy = 'largest';
    root.innerHTML = options.map((option, index) => {
      const on = index === selected;
      return '<button type="button" class="sc-pressed-row" role="radio" aria-checked="' + on + '" tabindex="' + (on ? 0 : -1) + '" data-value="' + escapeHtml(option) + '">'
        + '<span class="sc-pressed-label">' + escapeHtml(option) + '</span></button>';
    }).join('');
    return root;
  };

  const bind = (root) => {
    if (!root || root.dataset.pressedBound === 'true') return root;
    const rows = () => [...root.querySelectorAll('.sc-pressed-row')];
    const select = (row, focus) => {
      const all = rows();
      all.forEach((item) => {
        const on = item === row;
        item.setAttribute('aria-checked', String(on));
        item.tabIndex = on ? 0 : -1;
      });
      if (focus) row.focus();
      root.dispatchEvent(new CustomEvent('pressedchange', {
        bubbles: true,
        detail: { value: row.dataset.value, index: all.indexOf(row) }
      }));
    };
    root.addEventListener('click', (event) => {
      const row = event.target.closest('.sc-pressed-row');
      if (row && root.contains(row)) select(row, false);
    });
    root.addEventListener('keydown', (event) => {
      const row = event.target.closest('.sc-pressed-row');
      if (!row) return;
      const all = rows();
      const index = all.indexOf(row);
      let next = -1;
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % all.length;
      else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + all.length) % all.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = all.length - 1;
      if (next < 0) return;
      event.preventDefault();
      select(all[next], true);
    });
    root.dataset.pressedBound = 'true';
    return root;
  };

  const mount = () => {
    const host = document.querySelector('#direct-primitives');
    if (!host || host.querySelector('[data-primitive="StudioPressedButtonGroup"]')) return;
    const section = document.createElement('section');
    section.className = 'sc-section';
    section.dataset.primitive = 'StudioPressedButtonGroup';
    section.innerHTML = '<div class="sc-section-head"><h2>Pressed-in button group</h2><p>ONE TIER ROW PER OPTION \u00B7 GLOBAL TEXT DEFAULTS \u00B7 RECESSED TOP AND LEFT SHADOW</p></div>';
    const wrap = document.createElement('div');
    wrap.className = 'sc-pressed-specimens';
    SPECIMENS.forEach((spec) => wrap.append(bind(create({
      id: 'studio-pressed-group-' + spec.id,
      label: spec.label,
      options: spec.options,
      selected: spec.selected
    }))));
    section.append(wrap);
    host.append(section);
  };

  globalThis.StudioPressedButtonGroup = Object.freeze({ SPECIMENS, create, bind, mount });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();

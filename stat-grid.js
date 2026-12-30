(() => {
  "use strict";

  const DEFAULT_STATS = Object.freeze([
    Object.freeze({ icon: "layers", value: "11", label: "Total cards", zone: 7 }),
    Object.freeze({ icon: "video", value: "6", label: "In production", zone: 8 }),
    Object.freeze({ icon: "alert", value: "2", label: "Overdue", zone: 0 }),
    Object.freeze({ icon: "badge", value: "1", label: "Published", zone: 5 })
  ]);
  const ICONS = Object.freeze({
    alert: '<svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.7 18-8-14.3a2 2 0 0 0-3.4 0l-8 14.3A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3Z"/><path d="M12 9v4M12 17h.01"/></svg>',
    badge: '<svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>'
  });

  function getPalette() {
    const palette = window.StudioSpectrumTag?.VT_SPECTRUM_PALETTE_06;
    if (!Array.isArray(palette) || palette.length !== 12) {
      throw new Error("C5 requires the canonical Studio spectrum palette.");
    }
    return palette;
  }

  function iconMarkup(name) {
    if (ICONS[name]) return ICONS[name];
    if (name === "layers" || name === "video") return window.StudioIcon.markup(name);
    throw new TypeError("Unsupported C5 stat icon: " + name);
  }

  function createStatCard(stat, palette) {
    if (!Number.isInteger(stat.zone) || stat.zone < 0 || stat.zone >= palette.length) {
      throw new RangeError("C5 stat zone must be an integer from 0 to 11.");
    }
    const value = String(stat.value ?? "").trim();
    const label = String(stat.label ?? "").trim();
    if (!value || !label) throw new TypeError("C5 stats require a value and label.");

    const card = document.createElement("div");
    card.className = "sc-stat-card";
    card.dataset.size = "standard";
    card.dataset.sizeTierOrigin = "standard";
    card.dataset.sizeTierScaling = "follow-base";
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", value + " " + label);
    card.style.setProperty("--sc-primary", palette[stat.zone]);
    card.style.setProperty("--sc-secondary", palette[(stat.zone + 6) % palette.length]);

    const rail = document.createElement("span");
    rail.className = "sc-rail sc-rail-element sc-rail-element--icon sc-stat-rail";
    rail.setAttribute("aria-hidden", "true");
    rail.innerHTML = iconMarkup(stat.icon);

    const face = document.createElement("span");
    face.className = "sc-stat-face";

    const number = document.createElement("span");
    number.className = "sc-stat-value";
    number.dataset.size = "compact";
    number.dataset.sizeTierOrigin = "compact";
    number.dataset.sizeTierScaling = "preserve-ratio";
    number.textContent = value;

    const caption = document.createElement("span");
    caption.className = "sc-stat-label";
    caption.dataset.size = "micro";
    caption.dataset.sizeTierOrigin = "micro";
    caption.dataset.sizeTierScaling = "preserve-ratio";
    caption.textContent = label;

    face.append(number, caption);
    card.append(rail, face);
    return card;
  }

  function create({ stats = DEFAULT_STATS } = {}) {
    if (!Array.isArray(stats) || stats.length !== 4) {
      throw new RangeError("C5 Stat Grid requires exactly four stat cells.");
    }
    const palette = getPalette();
    const composition = document.createElement("section");
    composition.className = "sc-section sc-tier-scope sc-stat-grid-composition";
    composition.dataset.primitive = "StudioStatGrid";
    composition.dataset.size = "standard";
    composition.dataset.sizeTierScope = "composition";
    composition.dataset.sizeTierBase = "standard";
    composition.dataset.sizeTierPolicy = "preserve-ratios";
    composition.dataset.compositionReferenceTier = "standard";
    composition.setAttribute("aria-label", "C5 Stat Grid composition");
    composition.innerHTML =
      '<div class="sc-section-head"><h2>C5 / Stat grid</h2><p>COMPOSITION · STANDARD REFERENCE · PRESERVE-RATIO CHILD SCALING</p></div>' +
      '<div class="sc-stat-grid" role="group" aria-label="Kanban overview statistics"></div>';

    const grid = composition.querySelector(".sc-stat-grid");
    stats.forEach(stat => grid.append(createStatCard(stat, palette)));
    return composition;
  }

  function mount() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioStatGrid"]')) return null;
    const composition = create();
    host.append(composition);
    return composition;
  }

  window.StudioStatGrid = Object.freeze({
    create,
    mount,
    referenceTier: "standard",
    scalingPolicy: "preserve-ratios",
    defaultStats: DEFAULT_STATS
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

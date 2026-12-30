(() => {
  "use strict";
  const DEFAULT_STATS = Object.freeze([
    Object.freeze({ icon:"layers", value:"11", label:"Total cards", zone:7 }),
    Object.freeze({ icon:"video", value:"6", label:"In production", zone:8 }),
    Object.freeze({ icon:"alert", value:"2", label:"Overdue", zone:0 }),
    Object.freeze({ icon:"badge", value:"1", label:"Published", zone:5 })
  ]);
  function paletteSource() {
    const palette = window.StudioSpectrumTag?.VT_SPECTRUM_PALETTE_06;
    if (!Array.isArray(palette) || palette.length !== 12) throw new Error("C5 requires the canonical Studio spectrum palette.");
    return palette;
  }
  function createBadge(stat, palette, selectedTier) {
    if (!Number.isInteger(stat.zone) || stat.zone < 0 || stat.zone >= palette.length) throw new RangeError("C5 badge zone must be 0–11.");
    const value=String(stat.value ?? "").trim(), label=String(stat.label ?? "").trim();
    if (!value || !label) throw new TypeError("C5 badges require a value and label.");
    if (!window.StudioIcon?.rail) throw new Error("C5 requires the canonical Studio icon rail factory.");
    const sizing=window.StudioChecklistSizing;
    if (!sizing?.resolveChildTier) throw new Error("C5 requires the canonical composition sizing resolver.");
    const valueTier=sizing.resolveChildTier("compact",selectedTier);
    const labelTier=sizing.resolveChildTier("micro",selectedTier);
    const badge=document.createElement("div");
    badge.className="sc-control sc-button sc-stat-badge sc-scope";
    badge.dataset.size=selectedTier;
    badge.dataset.sizeTierOrigin="standard";
    badge.dataset.sizeTierScaling="follow-base";
    badge.setAttribute("role","group");
    badge.setAttribute("aria-label",value+" "+label);
    badge.style.setProperty("--sc-primary",palette[stat.zone]);
    badge.style.setProperty("--sc-secondary",palette[(stat.zone+6)%palette.length]);
    const rail=document.createRange().createContextualFragment(window.StudioIcon.rail(stat.icon,"start"));
    const face=document.createElement("span");
    face.className="sc-button-face sc-stat-badge-face";
    const valueNode=document.createElement("span");
    valueNode.className="sc-scope sc-stat-badge-value";
    valueNode.dataset.size=valueTier;
    valueNode.dataset.sizeTierOrigin="compact";
    valueNode.dataset.sizeTierScaling="preserve-ratio";
    valueNode.textContent=value;
    const labelNode=document.createElement("span");
    labelNode.className="sc-scope sc-stat-badge-label";
    labelNode.dataset.size=labelTier;
    labelNode.dataset.sizeTierOrigin="micro";
    labelNode.dataset.sizeTierScaling="preserve-ratio";
    labelNode.textContent=label;
    face.append(valueNode,labelNode);
    badge.append(rail,face);
    return badge;
  }
  function create({stats=DEFAULT_STATS,size="standard"}={}) {
    if (!Array.isArray(stats)||stats.length!==4) throw new RangeError("C5 Stat Grid requires exactly four stat badges.");
    const sizing=window.StudioChecklistSizing;
    if (!sizing?.resolveCompositionTier) throw new Error("C5 requires the canonical composition sizing resolver.");
    const selectedTier=sizing.resolveCompositionTier(size);
    const palette=paletteSource();
    const composition=document.createElement("section");
    composition.className="sc-section sc-tier-scope sc-stat-grid-composition";
    composition.dataset.primitive="StudioStatGrid";
    composition.dataset.size=selectedTier;
    composition.dataset.sizeTierScope="composition";
    composition.dataset.sizeTierBase="standard";
    composition.dataset.sizeTierPolicy="preserve-ratios";
    composition.dataset.compositionReferenceTier="standard";
    composition.setAttribute("aria-label","C5 Stat Grid badge composition");
    composition.innerHTML='<div class="sc-section-head"><h2>C5 / Stat grid</h2><p>BADGE COMPOSITION · STANDARD REFERENCE · GLOBAL TIER DEFAULTS</p></div><div class="sc-stat-grid" role="group" aria-label="Kanban overview statistics"></div>';
    const grid=composition.querySelector(".sc-stat-grid");
    stats.forEach(stat=>grid.append(createBadge(stat,palette,selectedTier)));
    return composition;
  }
  function mount() {
    const host=document.querySelector("#direct-primitives");
    if (!host||host.querySelector('[data-primitive="StudioStatGrid"]')) return null;
    const specimen=create(); host.append(specimen); return specimen;
  }
  window.StudioStatGrid=Object.freeze({create,mount,referenceTier:"standard",scalingPolicy:"preserve-ratios",defaultStats:DEFAULT_STATS});
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",mount,{once:true}); else mount();
})();

(() => {
  "use strict";

  const SPLIT_VARIANTS = Object.freeze(["none", "left", "right", "double"]);
  const DEFAULT_CELL_COUNT = 5;
  const SIZE_TIERS = Object.freeze(["micro","mini","compact","medium","standard","supreme","macro","titanic"]);
  const boundRoots = new WeakSet();
  const escapeAttribute = value => String(value).replace(/[&<>"']/g, character => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  })[character]);

  function createControl({
    split = "none",
    cellCount = DEFAULT_CELL_COUNT,
    value = 2,
    label = "Priority",
    size = "standard",
    sizeTierOrigin = size,
    sizeTierScaling = "follow-base"
  } = {}) {
    if (!SPLIT_VARIANTS.includes(split)) throw new TypeError("Unsupported A10 split variant: " + split);
    if (!SIZE_TIERS.includes(size) || !SIZE_TIERS.includes(sizeTierOrigin)) throw new TypeError("A10 requires canonical Studio size tiers.");
    if (!["follow-base","preserve-ratio"].includes(sizeTierScaling)) throw new TypeError("Unsupported A10 tier scaling policy.");
    if (!Number.isInteger(cellCount) || cellCount < 1 || cellCount > 12) throw new RangeError("A10 cellCount must be an integer from 1 to 12");
    const selectedValue = Math.max(0, Math.min(cellCount, Number(value) || 0));
    const leftRail = split === "left" || split === "double"
      ? window.StudioIcon.rail("sliders-horizontal", "start", 'data-divided-cell-rail="left"')
      : "";
    const rightRail = split === "right" || split === "double"
      ? window.StudioIcon.rail("panel-top", "end", 'data-divided-cell-rail="right"')
      : "";
    const cells = Array.from({ length: cellCount }, (_, index) => {
      const position = index + 1;
      return '<button class="sc-divided-cell" type="button" data-divided-cell="' + position +
        '" data-active="' + String(position <= selectedValue) + '" aria-pressed="' +
        String(position === selectedValue) + '" tabindex="' + String(position === (selectedValue || 1) ? 0 : -1) + '" aria-label="' + escapeAttribute(label) + ' ' + position + ' of ' + cellCount +
        '"></button>';
    }).join("");
    return '<div class="sc-control sc-divided-cell-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-divided-cells="true" data-size="' + size +
      '" data-size-tier-origin="' + sizeTierOrigin + '" data-size-tier-scaling="' + sizeTierScaling + '" data-split="' +
      split + '" data-cell-count="' + cellCount + '" role="group" aria-label="' + escapeAttribute(label) + ', ' + selectedValue +
      ' of ' + cellCount + '">' + leftRail + '<div class="sc-divided-cell-track" data-divided-cell-track>' +
      cells + '</div>' + rightRail + '</div>';
  }

  function bind(root) {
    if (!root || typeof root.addEventListener !== "function") {
      throw new TypeError("A10 bind requires an event-capable root.");
    }
    if (boundRoots.has(root)) return root;
    boundRoots.add(root);

    root.addEventListener("click", event => {
      const cell = event.target.closest?.("[data-divided-cell]");
      if (!cell || !root.contains(cell)) return;
      const control = cell.closest("[data-vt-studio-divided-cells]");
      if (!control || !root.contains(control)) return;
      const value = Number(cell.dataset.dividedCell);
      const cells = [...control.querySelectorAll("[data-divided-cell]")];
      cells.forEach((item, index) => {
        item.dataset.active = String(index < value);
        item.setAttribute("aria-pressed", String(index + 1 === value));
        item.tabIndex = index + 1 === value ? 0 : -1;
      });
      const label = control.getAttribute("aria-label")?.split(",")[0] || "Priority";
      control.setAttribute("aria-label", label + ", " + value + " of " + cells.length);
      control.dataset.value = String(value);
      control.dispatchEvent(new CustomEvent("studio:change", { bubbles: true, detail: { value, max: cells.length } }));
    });

    root.addEventListener("keydown", event => {
      const cell = event.target.closest?.("[data-divided-cell]");
      if (!cell || !root.contains(cell)) return;
      const control = cell.closest("[data-vt-studio-divided-cells]");
      if (!control || !root.contains(control)) return;
      const cells = [...control.querySelectorAll("[data-divided-cell]")];
      const current = cells.indexOf(cell);
      let next = current;
      if (event.key === "ArrowRight") next = Math.min(cells.length - 1, current + 1);
      else if (event.key === "ArrowLeft") next = Math.max(0, current - 1);
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = cells.length - 1;
      else return;
      event.preventDefault();
      cells[next].focus();
      cells[next].click();
    });
    return root;
  }

  function mount() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioDividedCellButtons"]')) return;
    const section = document.createElement("section");
    section.className = "sc-section sc-tier-scope";
    section.dataset.size = "standard";
    section.dataset.sizeTierScope = "specimen";
    section.dataset.sizeTierPolicy = "largest";
    section.dataset.primitive = "StudioDividedCellButtons";
    section.innerHTML = '<div class="sc-section-head"><h2>A10 / Divided cell buttons</h2><p>StudioDividedCellButtons</p></div>' +
      '<div class="sc-family-versions">DEFAULT · FIVE CELLS · NONE / LEFT / RIGHT / DOUBLE SPLIT</div>' +
      '<div class="sc-divided-cell-variants">' +
      SPLIT_VARIANTS.map(split => '<div class="sc-divided-cell-specimen"><div class="sc-specimen-label">' +
        split.toUpperCase() + '</div><div class="sc-stage">' + createControl({ split, label: "Priority" }) +
        '</div></div>').join("") + '</div>';
    host.append(section);
    bind(section);
  }

  window.StudioDividedCellButtons = Object.freeze({
    create: createControl,
    bind,
    mount,
    variants: SPLIT_VARIANTS,
    defaultCellCount: DEFAULT_CELL_COUNT
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

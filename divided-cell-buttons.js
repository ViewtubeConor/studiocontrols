(() => {
  "use strict";

  const SPLIT_VARIANTS = Object.freeze(["none", "left", "right", "double"]);
  const DEFAULT_CELL_COUNT = 5;

  function createControl({ split = "none", cellCount = DEFAULT_CELL_COUNT, value = 2, label = "Priority" } = {}) {
    if (!SPLIT_VARIANTS.includes(split)) throw new TypeError("Unsupported A10 split variant: " + split);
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
        String(position === selectedValue) + '" tabindex="' + String(position === (selectedValue || 1) ? 0 : -1) + '" aria-label="' + label + ' ' + position + ' of ' + cellCount +
        '"></button>';
    }).join("");
    return '<div class="sc-control sc-divided-cell-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-divided-cells="true" data-size="standard" data-split="' +
      split + '" data-cell-count="' + cellCount + '" role="group" aria-label="' + label + ', ' + selectedValue +
      ' of ' + cellCount + '">' + leftRail + '<div class="sc-divided-cell-track" data-divided-cell-track>' +
      cells + '</div>' + rightRail + '</div>';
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

    section.addEventListener("click", event => {
      const cell = event.target.closest("[data-divided-cell]");
      if (!cell || !section.contains(cell)) return;
      const control = cell.closest("[data-vt-studio-divided-cells]");
      const value = Number(cell.dataset.dividedCell);
      const cells = [...control.querySelectorAll("[data-divided-cell]")];
      cells.forEach((item, index) => {
        item.dataset.active = String(index < value);
        item.setAttribute("aria-pressed", String(index + 1 === value));
        item.tabIndex = index + 1 === value ? 0 : -1;
      });
      control.setAttribute("aria-label", "Priority, " + value + " of " + cells.length);
      control.dataset.value = String(value);
      control.dispatchEvent(new CustomEvent("studio:change", { bubbles: true, detail: { value, max: cells.length } }));
    });

    section.addEventListener("keydown", event => {
      const cell = event.target.closest("[data-divided-cell]");
      if (!cell) return;
      const cells = [...cell.closest("[data-vt-studio-divided-cells]").querySelectorAll("[data-divided-cell]")];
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
  }

  window.StudioDividedCellButtons = Object.freeze({
    create: createControl,
    mount,
    variants: SPLIT_VARIANTS,
    defaultCellCount: DEFAULT_CELL_COUNT
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

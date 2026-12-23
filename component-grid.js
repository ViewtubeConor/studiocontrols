(() => {
  "use strict";
  const host = document.querySelector("#component-grid");
  if (!host) return;

  const OPTIONS = [
    { value: "empty", label: "EMPTY" },
    { value: "button", label: "BUTTON", kind: "button", split: "none" },
    { value: "button-left", label: "BUTTON \u00b7 LEFT", kind: "button", split: "left" },
    { value: "button-right", label: "BUTTON \u00b7 RIGHT", kind: "button", split: "right" },
    { value: "button-double", label: "BUTTON \u00b7 DOUBLE", kind: "button", split: "double" },
    { value: "input", label: "INPUT", kind: "input", split: "none" },
    { value: "input-left", label: "INPUT \u00b7 LEFT", kind: "input", split: "left" },
    { value: "dropdown", label: "DROPDOWN", kind: "dropdown", split: "none" },
    { value: "dropdown-left", label: "DROPDOWN \u00b7 LEFT", kind: "dropdown", split: "left" },
  ];
  const CELLS = 4;
  const selection = ["button-left", "dropdown", "input", "button-double"];
  const byValue = (value) => OPTIONS.find((option) => option.value === value) || OPTIONS[0];

  // Cells host the real library primitives, built by app.js.
  const build = {
    button: (split) => StudioSplitButton(split),
    input: (split, id) => inputField(id, "simple", split),
    dropdown: (split, id) => StudioDropdown(split, id),
  };
  const cellMarkup = (value, cell) => {
    const option = byValue(value);
    return option.kind
      ? build[option.kind](option.split, `grid-cell-${cell}-${option.value}`)
      : '<span class="sc-component-grid__empty">EMPTY</span>';
  };

  const picker = (cell) => {
    const id = `grid-picker-${cell}`;
    const current = byValue(selection[cell - 1]);
    const options = OPTIONS.map((option) => `<button class="sc-option" type="button" role="option" aria-selected="${option.value === current.value}" data-value="${option.value}"><span class="sc-option-label">${option.label}</span></button>`).join("");
    return `
      <div class="sc-grid-picker">
        <div class="sc-control-label">CELL ${cell}</div>
        <div class="sc-dropdown sc-scope" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-open="false" data-size="compact" data-fixed-size="compact" data-split="right" data-grid-picker="${cell}">
          <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="right" data-split="right" data-end-rail="true" data-dropdown-trigger aria-label="Primitive for cell ${cell}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
            <span class="sc-split-label sc-face" data-picker-value>${current.label}</span>${rail("chevron", "end", 'data-chevron-rail="true"')}
          </button>
          <div class="sc-menu" id="${id}-menu" role="listbox" aria-label="Primitive for cell ${cell}" data-menu-split="right">${options}</div>
        </div>
      </div>`;
  };

  const syncGlobals = () => {
    const tier = document.querySelector("#size-tier");
    if (tier && typeof applyTier === "function") applyTier(tier.value);
    const format = document.querySelector("#text-format");
    if (format && format.value !== "one-line" && typeof applyTextFormat === "function") applyTextFormat(format.value);
  };

  const render = () => {
    const tier = document.querySelector("#size-tier")?.value || "standard";
    const cells = Array.from({ length: CELLS }, (_, index) => `<div class="sc-component-grid__cell" data-grid-cell="${index + 1}">${cellMarkup(selection[index], index + 1)}</div>`).join("");
    host.innerHTML = `
      <div class="sc-section-head"><h2>COMPONENT GRID</h2><p>StudioComponentGrid \u00b7 2 \u00d7 2</p></div>
      <div class="sc-family-versions">THE GRID OWNS THE FRAME AND DIVIDERS \u00b7 EACH CELL HOLDS A REAL PRIMITIVE \u00b7 CHOOSE A PRIMITIVE FOR EACH CELL BELOW</div>
      <div class="sc-component-grid sc-scope" data-vt-studio-component-grid="true" data-size="${tier}" data-cols="2" data-rows="2" role="group" aria-label="Studio control grid">${cells}</div>
      <div class="sc-grid-pickers">${Array.from({ length: CELLS }, (_, index) => picker(index + 1)).join("")}</div>`;
    syncGlobals();
  };

  const choose = (cell, value) => {
    selection[cell - 1] = value;
    host.querySelector(`[data-grid-cell="${cell}"]`).innerHTML = cellMarkup(value, cell);
    syncGlobals();
  };

  const optionsOf = (dropdown) => [...dropdown.querySelectorAll('[role="option"]')];
  const setActive = (dropdown, index) => {
    const options = optionsOf(dropdown);
    if (!options.length) return;
    const next = Math.max(0, Math.min(options.length - 1, index));
    options.forEach((option, i) => { option.dataset.active = String(i === next); });
    dropdown.dataset.activeIndex = String(next);
  };
  const closeMenu = (dropdown, restoreFocus = false) => {
    dropdown.dataset.open = "false";
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    trigger?.setAttribute("aria-expanded", "false");
    optionsOf(dropdown).forEach((option) => { option.dataset.active = "false"; });
    if (restoreFocus) trigger?.focus();
  };
  const openMenu = (dropdown) => {
    dropdown.dataset.open = "true";
    dropdown.querySelector("[data-dropdown-trigger]")?.setAttribute("aria-expanded", "true");
    const selected = optionsOf(dropdown).findIndex((option) => option.getAttribute("aria-selected") === "true");
    setActive(dropdown, selected >= 0 ? selected : 0);
  };

  const pick = (dropdown, option) => {
    optionsOf(dropdown).forEach((item) => item.setAttribute("aria-selected", String(item === option)));
    if (dropdown.dataset.gridPicker) {
      const label = byValue(option.dataset.value).label;
      dropdown.querySelector("[data-picker-value]").textContent = label;
      choose(Number(dropdown.dataset.gridPicker), option.dataset.value);
    } else {
      const value = dropdown.querySelector("[data-vt-studio-dropdown-value]");
      const label = option.querySelector(".sc-option-label");
      if (value && label) {
        value.dataset.textBase = label.dataset.textBase || label.textContent;
        value.textContent = value.dataset.textBase;
        syncGlobals();
      }
    }
    closeMenu(dropdown, true);
  };

  host.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-dropdown-trigger]");
    if (trigger) {
      const dropdown = trigger.closest(".sc-dropdown");
      dropdown.dataset.open === "true" ? closeMenu(dropdown) : openMenu(dropdown);
      return;
    }
    const option = event.target.closest('[role="option"]');
    const dropdown = option?.closest(".sc-dropdown");
    if (option && dropdown) pick(dropdown, option);
  });

  host.addEventListener("keydown", (event) => {
    const dropdown = event.target.closest(".sc-dropdown");
    if (!dropdown) return;
    const open = dropdown.dataset.open === "true";
    const active = Number(dropdown.dataset.activeIndex ?? -1);
    const options = optionsOf(dropdown);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) openMenu(dropdown);
      else setActive(dropdown, active + (event.key === "ArrowDown" ? 1 : -1));
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActive(dropdown, 0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActive(dropdown, options.length - 1);
    } else if (event.key === "Enter" || event.key === " ") {
      if (!event.target.closest("[data-dropdown-trigger], [role=\"option\"]")) return;
      event.preventDefault();
      if (!open) openMenu(dropdown);
      else if (options[active]) pick(dropdown, options[active]);
    } else if (event.key === "Escape" && open) {
      event.preventDefault();
      closeMenu(dropdown, true);
    }
  });

  document.addEventListener("pointerdown", (event) => {
    host.querySelectorAll('.sc-dropdown[data-open="true"]').forEach((dropdown) => {
      if (!dropdown.contains(event.target)) closeMenu(dropdown);
    });
  });

  render();
})();

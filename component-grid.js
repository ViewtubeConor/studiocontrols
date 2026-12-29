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
    { value: "slider-left", label: "SLIDER \u00b7 LEFT", kind: "slider", variant: "left" },
    { value: "slider-right", label: "SLIDER \u00b7 RIGHT", kind: "slider", variant: "right" },
    { value: "slider-reset", label: "SLIDER \u00b7 LEFT RESET", kind: "slider", variant: "left-reset" },
    { value: "word-left", label: "WORD \u00b7 LEFT SIDE", kind: "word", variant: "left" },
    { value: "word-right", label: "WORD \u00b7 RIGHT SIDE", kind: "word", variant: "right" },
    { value: "word-arrow", label: "WORD \u00b7 ARROW", kind: "word", variant: "arrow" },
    { value: "word-double", label: "WORD \u00b7 DOUBLE SIDE", kind: "word", variant: "double" },
    { value: "word-labeled", label: "WORD \u00b7 LABELED DOUBLE", kind: "word", variant: "labeled" },
    { value: "counter-left", label: "COUNTER \u00b7 LEFT SIDE", kind: "counter", variant: "left" },
    { value: "counter-right", label: "COUNTER \u00b7 RIGHT SIDE", kind: "counter", variant: "right" },
    { value: "counter-arrow", label: "COUNTER \u00b7 ARROW", kind: "counter", variant: "arrow" },
    { value: "counter-double", label: "COUNTER \u00b7 DOUBLE SIDE", kind: "counter", variant: "double" },
    { value: "counter-labeled", label: "COUNTER \u00b7 LABELED DOUBLE", kind: "counter", variant: "labeled" },
    { value: "bar", label: "BAR TOGGLE", kind: "bar" },
  ];
  const ROW_OPTIONS = [{ value: "2", label: "2 ROWS" }, { value: "3", label: "3 ROWS" }];
  const LAYOUT_OPTIONS = [{ value: "half", label: "TWO HALF CELLS" }, { value: "full", label: "ONE FULL CELL" }];
  const MAX_ROWS = 3;

  const state = {
    rows: 2,
    layouts: ["half", "half", "half"],
    cells: [["button-left", "dropdown"], ["input", "button-double"], ["slider-left", "word-labeled"]],
  };
  const byValue = (options, value) => options.find((option) => option.value === value) || options[0];
  const currentTier = () => document.querySelector("#size-tier")?.value || "standard";
  const unavailable = () => '<span class="sc-component-grid__empty">UNAVAILABLE</span>';

  // Cells host the real library primitives. HTML-string primitives come from app.js; the slider,
  // word toggle, counter and bar toggle factories are exported by their own scripts.
  const WORD_FORMATS = ["ALL VIDEOS", "SHORTS ONLY", "LONG FORM ONLY"];
  const WORD_SORTS = ["DATE", "VIEWS", "LENGTH", "TITLE"];
  const build = {
    button: (option) => StudioSplitButton(option.split),
    input: (option, id) => inputField(id, "simple", option.split),
    dropdown: (option, id) => StudioDropdown(option.split, id),
    slider: (option, id) => {
      const api = window.StudioSlider;
      return api ? api.create({ id, label: "Slider value", layout: option.variant, value: 65, min: 0, max: 99, step: 1, precision: 0 }) : unavailable();
    },
    word: (option, id) => {
      const api = window.StudioWordToggles;
      if (!api) return unavailable();
      if (option.variant === "left" || option.variant === "right") return api.createWordControl({ id, label: "Choose value", layout: "side", arrowSide: option.variant });
      if (option.variant === "arrow") return api.createWordControl({ id, label: "Choose value", layout: "arrow", arrowSide: "double" });
      if (option.variant === "double") return api.doubleSideToggle({ id, left: { value: "WORDS" }, right: { value: "CHARACTERS" } });
      return api.labeledDoubleSideToggle({
        id, centerLabel: "SORT BY:", centerSecondaryLabel: ":VIDEOS",
        left: { label: "Video format", options: WORD_FORMATS, value: WORD_FORMATS[0] },
        right: { label: "Sort videos", options: WORD_SORTS, value: WORD_SORTS[0] },
      });
    },
    counter: (option, id) => {
      const api = window.StudioNumberControls;
      if (!api) return unavailable();
      if (option.variant === "left" || option.variant === "right") return api.createNumberControl({ id, label: "Quantity", value: option.variant === "left" ? 12 : 24, min: 0, max: 99, layout: "side", arrowSide: option.variant });
      if (option.variant === "arrow") return api.createNumberControl({ id, label: "Quantity", value: 36, min: 0, max: 99, layout: "arrow", arrowSide: "double" });
      if (option.variant === "double") return api.doubleSideNumberCounter({ id, left: { label: "Minimum quantity", value: 4, min: 0, max: 50 }, right: { label: "Maximum quantity", value: 24, min: 0, max: 100 } });
      return api.labeledDoubleSideNumberCounter({ id, centerLabel: "ITEMS:", centerSecondaryLabel: "SELECTED", left: { label: "Selected items", value: 8, min: 0, max: 99 }, right: { label: "Total items", value: 32, min: 0, max: 99 } });
    },
    bar: (option, id) => {
      const api = window.StudioWordToggles;
      return api ? api.barToggle({ id, value: 62, size: currentTier() }) : unavailable();
    },
  };

  const fillCell = (cell, value, id) => {
    if (cell._control && typeof cell._control.destroy === "function") cell._control.destroy();
    cell._control = null;
    const option = byValue(OPTIONS, value);
    const made = option.kind ? build[option.kind](option, id) : '<span class="sc-component-grid__empty">EMPTY</span>';
    cell.replaceChildren();
    if (typeof made === "string") cell.innerHTML = made;
    else { cell.append(made); cell._control = made; }
  };

  const selectMarkup = ({ key, label, options, value, hidden = false }) => {
    const id = "grid-select-" + key.replace(/[^a-z0-9]+/gi, "-");
    const current = byValue(options, value);
    const items = options.map((option) => `<button class="sc-option" type="button" role="option" aria-selected="${option.value === current.value}" data-value="${option.value}"><span class="sc-option-label">${option.label}</span></button>`).join("");
    return `
      <div class="sc-grid-picker" data-select-wrap="${key}"${hidden ? " hidden" : ""}>
        <div class="sc-control-label">${label}</div>
        <div class="sc-dropdown sc-scope" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-open="false" data-size="compact" data-fixed-size="compact" data-split="right" data-grid-select="${key}">
          <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="right" data-split="right" data-end-rail="true" data-dropdown-trigger aria-label="${label}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
            <span class="sc-split-label sc-face" data-picker-value>${current.label}</span>${rail("chevron", "end", 'data-chevron-rail="true"')}
          </button>
          <div class="sc-menu" id="${id}-menu" role="listbox" aria-label="${label}" data-menu-split="right">${items}</div>
        </div>
      </div>`;
  };

  const syncGlobals = () => {
    const tier = document.querySelector("#size-tier");
    if (tier && typeof applyTier === "function") applyTier(tier.value);
    const format = document.querySelector("#text-format");
    if (format && format.value !== "one-line" && typeof applyTextFormat === "function") applyTextFormat(format.value);
  };

  const gridEl = () => host.querySelector("[data-component-grid]");
  const renderGrid = () => {
    const grid = gridEl();
    grid.style.setProperty("--scg-rows", String(state.rows));
    grid.dataset.rows = String(state.rows);
    grid.querySelectorAll("[data-grid-cell]").forEach((cell) => { if (cell._control && cell._control.destroy) cell._control.destroy(); });
    grid.replaceChildren();
    for (let row = 0; row < state.rows; row++) {
      const full = state.layouts[row] === "full";
      for (let slot = 0; slot < (full ? 1 : 2); slot++) {
        const cell = document.createElement("div");
        cell.className = "sc-component-grid__cell";
        cell.dataset.gridCell = (row + 1) + "-" + (slot + 1);
        cell.dataset.span = full ? "full" : "half";
        grid.append(cell);
        fillCell(cell, state.cells[row][slot], "grid-cell-" + (row + 1) + "-" + (slot + 1) + "-" + state.cells[row][slot]);
      }
    }
    syncGlobals();
  };

  const renderPickers = () => {
    const rows = [];
    for (let row = 0; row < state.rows; row++) {
      const full = state.layouts[row] === "full";
      const slots = full ? [0] : [0, 1];
      rows.push(`<div class="sc-grid-picker-row" data-layout="${full ? "full" : "half"}">${slots.map((slot) => selectMarkup({
        key: "cell:" + row + ":" + slot,
        label: "ROW " + (row + 1) + " \u00b7 " + (full ? "FULL" : slot === 0 ? "LEFT" : "RIGHT"),
        options: OPTIONS,
        value: state.cells[row][slot],
      })).join("")}</div>`);
    }
    const pickerHost = host.querySelector("[data-grid-pickers]");
    pickerHost.querySelectorAll(".sc-menu").forEach((menu) => globalThis.StudioDropdownLayer?.detach(menu));
    pickerHost.innerHTML = rows.join("");
    syncGlobals();
  };

  const renderLayoutControls = () => {
    const layoutHost = host.querySelector("[data-grid-layout]");
    layoutHost.querySelectorAll(".sc-menu").forEach((menu) => globalThis.StudioDropdownLayer?.detach(menu));
    layoutHost.innerHTML =
      selectMarkup({ key: "rows", label: "GRID ROWS", options: ROW_OPTIONS, value: String(state.rows) }) +
      Array.from({ length: MAX_ROWS }, (_, row) => selectMarkup({ key: "layout:" + row, label: "ROW " + (row + 1) + " CELLS", options: LAYOUT_OPTIONS, value: state.layouts[row], hidden: row >= state.rows })).join("");
  };

  const render = () => {
    host.innerHTML = `
      <div class="sc-section-head"><h2>COMPONENT GRID</h2><p>StudioComponentGrid \u00b7 2 \u00d7 2 OR 2 \u00d7 3</p></div>
      <div class="sc-family-versions">THE GRID OWNS THE FRAME AND DIVIDERS \u00b7 EACH CELL HOLDS A REAL PRIMITIVE \u00b7 CHOOSE ROWS, ROW LAYOUT AND PRIMITIVES BELOW</div>
      <div class="sc-component-grid sc-scope" data-component-grid data-vt-studio-component-grid="true" data-size-tier-scope="composition" data-size-tier-policy="dominant" data-size="${currentTier()}" data-cols="2" data-rows="${state.rows}" role="group" aria-label="Studio control grid"></div>
      <div class="sc-grid-controls">
        <div class="sc-grid-layout" data-grid-layout></div>
        <div class="sc-grid-pickers" data-grid-pickers></div>
      </div>`;
    renderLayoutControls();
    renderGrid();
    renderPickers();
  };

  const applySelection = (key, value) => {
    const [kind, a, b] = key.split(":");
    if (kind === "rows") {
      state.rows = Number(value);
      host.querySelectorAll('[data-select-wrap^="layout:"]').forEach((wrap) => { wrap.hidden = Number(wrap.dataset.selectWrap.split(":")[1]) >= state.rows; });
      renderGrid();
      renderPickers();
    } else if (kind === "layout") {
      state.layouts[Number(a)] = value;
      renderGrid();
      renderPickers();
    } else if (kind === "cell") {
      const row = Number(a), slot = Number(b);
      state.cells[row][slot] = value;
      const cell = host.querySelector('[data-grid-cell="' + (row + 1) + "-" + (slot + 1) + '"]');
      if (cell) fillCell(cell, value, "grid-cell-" + (row + 1) + "-" + (slot + 1) + "-" + value);
      syncGlobals();
    }
  };

  const optionsOf = (dropdown) => [...dropdown.querySelectorAll('[role="option"]')];
  const setActive = (dropdown, index) => {
    const options = optionsOf(dropdown);
    if (!options.length) return;
    const next = Math.max(0, Math.min(options.length - 1, index));
    options.forEach((option, i) => { option.dataset.active = String(i === next); });
    dropdown.dataset.activeIndex = String(next);
    options[next].scrollIntoView?.({ block: "nearest" });
  };
  const closeMenu = (dropdown, restoreFocus = false) => {
    dropdown.dataset.open = "false";
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    globalThis.StudioDropdownLayer?.close(dropdown.querySelector(".sc-menu"));
    trigger?.setAttribute("aria-expanded", "false");
    optionsOf(dropdown).forEach((option) => { option.dataset.active = "false"; });
    if (restoreFocus) trigger?.focus();
  };
  const openMenu = (dropdown) => {
    const trigger = dropdown.querySelector("[data-dropdown-trigger]");
    const menu = dropdown.querySelector(".sc-menu");
    globalThis.StudioDropdownLayer?.attach(trigger, menu);
    if (menu && menu.dataset.scDismissSync !== "true") {
      menu.dataset.scDismissSync = "true";
      menu.addEventListener("studio-dropdown-dismiss", () => {
        dropdown.dataset.open = "false";
        trigger?.setAttribute("aria-expanded", "false");
        optionsOf(dropdown).forEach((option) => { option.dataset.active = "false"; });
      });
    }
    dropdown.dataset.open = "true";
    globalThis.StudioDropdownLayer?.open(menu);
    trigger?.setAttribute("aria-expanded", "true");
    const selected = optionsOf(dropdown).findIndex((option) => option.getAttribute("aria-selected") === "true");
    setActive(dropdown, selected >= 0 ? selected : 0);
  };

  const pick = (dropdown, option) => {
    if (dropdown.dataset.gridSelect) {
      const key = dropdown.dataset.gridSelect;
      const rowsChange = key === "rows" || key.startsWith("layout:");
      if (!rowsChange) {
        optionsOf(dropdown).forEach((item) => item.setAttribute("aria-selected", String(item === option)));
        dropdown.querySelector("[data-picker-value]").textContent = option.querySelector(".sc-option-label").textContent;
        closeMenu(dropdown, true);
        applySelection(key, option.dataset.value);
        return;
      }
      closeMenu(dropdown);
      applySelection(key, option.dataset.value);
      const wrap = host.querySelector('[data-select-wrap="' + key + '"]');
      if (wrap) {
        const next = byValue(key === "rows" ? ROW_OPTIONS : LAYOUT_OPTIONS, option.dataset.value);
        wrap.querySelector("[data-picker-value]").textContent = next.label;
        optionsOf(wrap).forEach((item) => item.setAttribute("aria-selected", String(item.dataset.value === next.value)));
        wrap.querySelector("[data-dropdown-trigger]")?.focus();
      }
    } else {
      optionsOf(dropdown).forEach((item) => item.setAttribute("aria-selected", String(item === option)));
      const value = dropdown.querySelector("[data-vt-studio-dropdown-value]");
      const label = option.querySelector(".sc-option-label");
      if (value && label) {
        value.dataset.textBase = label.dataset.textBase || label.textContent;
        value.textContent = value.dataset.textBase;
        syncGlobals();
      }
      closeMenu(dropdown, true);
    }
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

  render();
})();

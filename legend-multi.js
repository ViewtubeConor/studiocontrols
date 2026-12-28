/**
 * StudioLegendMulti — the shared Legend multi-select dropdown runtime.
 *
 * Owns the trigger, menu, selection state, count badge, keyboard handling and
 * ARIA contract. Consumers supply the data and can extend the menu through the
 * menuTop and menuBottom slots (for example playlist creation and search).
 * No network access and no framework dependency.
 */
(() => {
  "use strict";

  const CHEVRON_RAIL = '<span class="sc-rail sc-split-rail" data-vt-studio-split-rail data-vt-split-icon-section data-rail="end" data-rail-element="disclosure" aria-hidden="true" data-chevron-rail="true"><svg class="sc-icon sc-chevron" data-library-icon="chevron" data-icon-source="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></span>';
  // The Legend specimen keeps the source X mark; data consumers may opt into a check mark.
  const MARKS = {
    cross: '<path d="M 10 10 L 40 40"/><path d="M 40 10 L 10 40"/>',
    check: '<path d="M 8 25 L 21 38 L 42 10"/>'
  };
  const NAV_KEYS = ["ArrowDown", "ArrowUp", "Home", "End"];
  let nextId = 1;

  const normalise = (value) => String(value ?? "").trim();
  const escapeHTML = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\x27/g, "&#39;");

  const normaliseItems = (items = []) => (Array.isArray(items) ? items : [])
    .map((item, index) => ({
      value: String(item?.value ?? item?.id ?? `legend-item-${index}`),
      label: normalise(item?.label ?? item?.title ?? item?.name)
    }))
    .filter((item) => item.value && item.label);

  const toSlot = (slot) => {
    if (!slot) return null;
    if (typeof slot === "string") {
      const template = document.createElement("template");
      template.innerHTML = slot;
      return template.content;
    }
    return slot;
  };

  function createLegendMulti({
    id = `legend-multi-${nextId++}`,
    label = "LEGEND",
    items = [],
    options = null,
    selectedValues = [],
    placeholder = "ANY",
    mark = "cross",
    formatSummary = null,
    emptyLabel = null,
    allowClear = true,
    clearLabel = "CLEAR ALL",
    triggerAriaLabel = null,
    menuAriaLabel = null,
    menuTop = null,
    menuBottom = null,
    onSelectionChange = null
  } = {}) {
    const menuId = `${id}-menu`;
    let entries = normaliseItems(options ?? items);
    const selected = new Set(
      (Array.isArray(selectedValues) ? selectedValues : [])
        .map(String)
        .filter((value) => entries.some((entry) => entry.value === value))
    );
    let filter = null;

    const root = document.createElement("div");
    root.className = "sc-dropdown sc-legend-multi";
    root.dataset.split = "none";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtStudioControlFamily = "dropdown";
    root.dataset.size = "standard";
    root.dataset.open = "false";
    root.dataset.selectedValues = [...selected].join(",");
    root.dataset.legendId = id;

    root.innerHTML = `
      <div class="sc-legend-anchor">
        <span class="sc-legend-label">${escapeHTML(label)}</span>
        <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger" type="button" data-split="none" data-end-rail="true" data-legend-trigger aria-label="${escapeHTML(typeof triggerAriaLabel === "string" ? triggerAriaLabel : `${label} filters`)}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${escapeHTML(menuId)}">
          <span class="sc-dropdown-label sc-legend-trigger-text"><span data-legend-label></span></span>
          <span class="sc-legend-count-badge" data-legend-count hidden></span>
          ${CHEVRON_RAIL}
        </button>
      </div>
      <div class="sc-menu sc-legend-menu" popover="manual" id="${escapeHTML(menuId)}" role="listbox" aria-label="${escapeHTML(menuAriaLabel ?? `${label} filters`)}" aria-multiselectable="true" aria-hidden="true">
        <div class="sc-legend-options" data-legend-options></div>
        <div class="sc-legend-empty" data-legend-empty hidden></div>
        ${allowClear ? `<button class="sc-control sc-button sc-legend-clear" type="button" data-legend-clear disabled>${escapeHTML(clearLabel)}</button>` : ""}
      </div>`;

    const trigger = root.querySelector("[data-legend-trigger]");
    const menu = root.querySelector(".sc-legend-menu");
    globalThis.StudioDropdownLayer?.attach(trigger, menu);
    const optionsHost = root.querySelector("[data-legend-options]");
    const empty = root.querySelector("[data-legend-empty]");
    const badge = root.querySelector("[data-legend-count]");
    const summaryNode = root.querySelector("[data-legend-label]");
    const clearButton = root.querySelector("[data-legend-clear]");

    const topSlot = toSlot(menuTop);
    const bottomSlot = toSlot(menuBottom);
    if (topSlot) menu.insertBefore(topSlot, optionsHost);
    if (bottomSlot) menu.append(bottomSlot);

    const selectedEntries = () => entries.filter((entry) => selected.has(entry.value));
    const visibleEntries = () => (filter ? entries.filter((entry) => filter(entry)) : entries.slice());

    function defaultSummary(chosen) {
      const extra = Math.max(0, chosen.length - 1);
      return {
        text: chosen[0] ? chosen[0].label : placeholder,
        badge: extra > 0 ? `+${extra}` : null,
        badgeAria: extra > 0 ? `${extra} more selected` : null
      };
    }

    function renderSummary() {
      const chosen = selectedEntries();
      const summary = (typeof formatSummary === "function" ? formatSummary(chosen, { placeholder }) : defaultSummary(chosen)) || {};
      summaryNode.textContent = summary.text ?? placeholder;
      summaryNode.title = summary.title ?? "";
      const badgeText = summary.badge == null || summary.badge === "" ? null : String(summary.badge);
      badge.textContent = badgeText ?? "";
      badge.hidden = badgeText === null;
      if (badgeText !== null && summary.badgeAria) badge.setAttribute("aria-label", summary.badgeAria);
      else badge.removeAttribute("aria-label");
      const ariaLabel = typeof triggerAriaLabel === "function" ? triggerAriaLabel(chosen) : triggerAriaLabel;
      if (ariaLabel) trigger.setAttribute("aria-label", ariaLabel);
    }

    function syncOptionState() {
      optionsHost.querySelectorAll("[data-legend-option]").forEach((option) => {
        const isSelected = selected.has(option.dataset.value);
        option.dataset.selected = String(isSelected);
        option.setAttribute("aria-selected", String(isSelected));
      });
    }

    function renderOptions() {
      const visible = visibleEntries();
      const fragment = document.createDocumentFragment();
      visible.forEach((entry) => {
        const option = document.createElement("div");
        option.className = "sc-option sc-legend-option";
        option.setAttribute("role", "option");
        option.tabIndex = 0;
        option.setAttribute("aria-selected", String(selected.has(entry.value)));
        option.dataset.selected = String(selected.has(entry.value));
        option.dataset.value = entry.value;
        option.dataset.legendOption = "";
        const checkbox = document.createElement("span");
        checkbox.className = "sc-legend-checkbox";
        checkbox.setAttribute("aria-hidden", "true");
        checkbox.innerHTML = `<svg viewBox="0 0 50 50">${MARKS[mark] || MARKS.cross}</svg>`;
        const text = document.createElement("span");
        text.className = "sc-legend-option-text";
        text.textContent = entry.label;
        option.append(checkbox, text);
        fragment.append(option);
      });
      optionsHost.replaceChildren(fragment);
      syncOptionState();
      if (empty) {
        const message = typeof emptyLabel === "function"
          ? emptyLabel({ total: entries.length, visible: visible.length })
          : emptyLabel;
        empty.hidden = !message || visible.length > 0;
        empty.textContent = message && visible.length === 0 ? String(message) : "";
      }
    }

    // Rebuild the option nodes only when the data or filter changes; selection changes
    // update attributes in place so focus and keyboard navigation survive a toggle.
    function sync({ notify = false, rebuild = false } = {}) {
      root.dataset.selectedValues = [...selected].join(",");
      if (rebuild) renderOptions();
      else syncOptionState();
      renderSummary();
      if (clearButton) clearButton.disabled = selected.size === 0;
      if (notify && typeof onSelectionChange === "function") {
        onSelectionChange([...selected], { items: selectedEntries() });
      }
    }

    function applySelection(next, { notify = true } = {}) {
      const changed = next.size !== selected.size || [...next].some((value) => !selected.has(value));
      selected.clear();
      next.forEach((value) => selected.add(value));
      sync({ notify: notify && changed });
      return changed;
    }

    function setSelected(values, { notify = true } = {}) {
      const next = new Set(
        (Array.isArray(values) ? values : [])
          .map(String)
          .filter((value) => entries.some((entry) => entry.value === value))
      );
      applySelection(next, { notify });
    }

    const getSelected = () => [...selected];
    const getItems = () => entries.map((entry) => ({ ...entry }));
    const getVisibleValues = () => visibleEntries().map((entry) => entry.value);

    function setItems(next) {
      entries = normaliseItems(next);
      for (const value of [...selected]) {
        if (!entries.some((entry) => entry.value === value)) selected.delete(value);
      }
      sync({ notify: typeof onSelectionChange === "function", rebuild: true });
    }

    function addItem(item, { select = false, notify = true } = {}) {
      const [entry] = normaliseItems([item]);
      if (!entry) return null;
      const existing = entries.find((candidate) => candidate.value === entry.value);
      if (existing) existing.label = entry.label;
      else entries.push(entry);
      if (select) selected.add(entry.value);
      sync({ notify, rebuild: true });
      return { ...entry };
    }

    function setFilter(predicate) {
      filter = typeof predicate === "function" ? predicate : null;
      sync({ rebuild: true });
    }

    function openMenu() {
      root.dataset.open = "true";
      trigger.setAttribute("aria-expanded", "true");
      menu.setAttribute("aria-hidden", "false");
      globalThis.StudioDropdownLayer?.open(menu);
    }

    function closeMenu(restoreFocus = false) {
      root.dataset.open = "false";
      trigger.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-hidden", "true");
      globalThis.StudioDropdownLayer?.close(menu);
      if (restoreFocus) trigger.focus({ preventScroll: true });
    }

    function toggle(value) {
      if (selected.has(value)) selected.delete(value);
      else selected.add(value);
      sync({ notify: true });
    }

    trigger.addEventListener("click", () => {
      if (root.dataset.open === "true") closeMenu();
      else openMenu();
    });

    menu.addEventListener("click", (event) => {
      const option = event.target.closest("[data-legend-option]");
      if (!option) return;
      toggle(option.dataset.value);
    });

    clearButton?.addEventListener("click", () => {
      selected.clear();
      sync({ notify: true });
      trigger.focus({ preventScroll: true });
    });

    root.addEventListener("keydown", (event) => {
      const options = [...optionsHost.querySelectorAll("[data-legend-option]")];
      const current = event.target.closest("[data-legend-option]");
      const index = options.indexOf(current);
      if (event.key === "Escape" && root.dataset.open === "true") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if ((event.key === "Enter" || event.key === " ") && current) {
        event.preventDefault();
        toggle(current.dataset.value);
        return;
      }
      if (!NAV_KEYS.includes(event.key)) return;
      event.preventDefault();
      if (root.dataset.open !== "true") openMenu();
      if (!options.length) return;
      let next = index;
      if (event.key === "Home") next = 0;
      else if (event.key === "End") next = options.length - 1;
      else if (index < 0) next = event.key === "ArrowDown" ? 0 : options.length - 1;
      else next = Math.max(0, Math.min(options.length - 1, index + (event.key === "ArrowDown" ? 1 : -1)));
      options[next]?.focus({ preventScroll: true });
    });

    const onDocumentPointerDown = (event) => {
      if (root.dataset.open === "true" && !root.contains(event.target)) closeMenu();
    };
    document.addEventListener("pointerdown", onDocumentPointerDown);

    root.setSelected = setSelected;
    root.getSelected = getSelected;
    root.getItems = getItems;
    root.getVisibleValues = getVisibleValues;
    root.setItems = setItems;
    root.addItem = addItem;
    root.setFilter = setFilter;
    root.open = openMenu;
    root.close = closeMenu;
    root.destroy = () => {
      document.removeEventListener("pointerdown", onDocumentPointerDown);
      globalThis.StudioDropdownLayer?.detach(menu);
      root.replaceChildren();
    };

    sync({ rebuild: true });
    return root;
  }

  globalThis.StudioLegendMulti = Object.freeze({ create: createLegendMulti });
})();

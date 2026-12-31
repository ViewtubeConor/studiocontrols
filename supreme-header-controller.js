(() => {
  "use strict";

  const COMPOSITION_ID = "StudioSupremeHeaderController";
  const DROPDOWN_OPTIONS = Object.freeze([
    Object.freeze({ value: "views", label: "VIEWS" }),
    Object.freeze({ value: "likes", label: "LIKES" }),
    Object.freeze({ value: "shares", label: "SHARES" })
  ]);

  const missingDependency = (name) => {
    console.warn(`[${COMPOSITION_ID}] ${name} is unavailable; composition cannot mount.`);
    return null;
  };

  const createCell = (variant) => {
    const cell = document.createElement("div");
    cell.className = variant
      ? `sc-supreme-header-controller__cell sc-supreme-header-controller__cell--${variant}`
      : "sc-supreme-header-controller__cell";
    cell.dataset.size = "compact";
    cell.dataset.fixedSize = "compact";
    return cell;
  };

  const createTitle = () => {
    const title = document.createElement("div");
    title.className = "sc-control sc-split-shell sc-split-control sc-supreme-header-controller__title";
    title.dataset.geometry = "shared-split";
    title.dataset.vtStudioControl = "true";
    title.dataset.vtStudioSplit = "left";
    title.dataset.split = "left";
    title.dataset.size = "supreme";
    title.dataset.fixedSize = "supreme";
    title.setAttribute("role", "group");
    title.setAttribute("aria-label", "Supreme top split module header");
    const rail = window.StudioIcon?.rail
      ? window.StudioIcon.rail("layers", "start")
      : (window.StudioRailElements?.iconRailMarkup
        ? window.StudioRailElements.iconRailMarkup({
            iconMarkup: window.StudioIcon?.markup?.("layers") || "",
            side: "start"
          })
        : "");
    title.innerHTML = `${rail}<span class="sc-split-label sc-face" data-vt-studio-button-face data-vt-studio-split-label data-text-base="STUDIO UI">STUDIO UI</span>`;
    return title;
  };

  const dropdownParts = (dropdown) => ({
    trigger: dropdown.querySelector("[data-dropdown-trigger]"),
    menu: dropdown.querySelector(".sc-menu"),
    value: dropdown.querySelector("[data-vt-studio-dropdown-value]")
  });

  const setActiveOption = (dropdown, index) => {
    const options = [...dropdown.querySelectorAll('[role="option"]:not(:disabled)')];
    if (!options.length) return;
    const next = Math.max(0, Math.min(options.length - 1, index));
    options.forEach((option, i) => { option.dataset.active = String(i === next); });
    dropdown.dataset.activeIndex = String(next);
  };

  const closeDropdown = (dropdown, restoreFocus = false) => {
    const { trigger, menu, value } = dropdownParts(dropdown);
    window.StudioDropdownLayer?.close(menu);
    dropdown.dataset.open = "false";
    trigger?.setAttribute("aria-expanded", "false");
    dropdown.querySelectorAll('[role="option"]').forEach((option) => { option.dataset.active = "false"; });
    if (restoreFocus) {
      if (typeof window.applyTextFormat === "function") {
        window.applyTextFormat(document.querySelector("#text-format")?.value);
      }
      trigger?.focus({ preventScroll: true });
    }
    return value;
  };

  const openDropdown = (dropdown) => {
    const { trigger, menu } = dropdownParts(dropdown);
    if (!trigger || !menu) return;
    window.StudioDropdownLayer?.attach(trigger, menu);
    if (menu.dataset.scDismissSync !== "true") {
      menu.dataset.scDismissSync = "true";
      menu.addEventListener("studio-dropdown-dismiss", () => {
        dropdown.dataset.open = "false";
        trigger.setAttribute("aria-expanded", "false");
        dropdown.querySelectorAll('[role="option"]').forEach((option) => { option.dataset.active = "false"; });
      });
    }
    dropdown.dataset.open = "true";
    window.StudioDropdownLayer?.open(menu);
    trigger.setAttribute("aria-expanded", "true");
    const options = [...dropdown.querySelectorAll('[role="option"]:not(:disabled)')];
    const selected = options.findIndex((option) => option.getAttribute("aria-selected") === "true");
    setActiveOption(dropdown, selected >= 0 ? selected : 0);
  };

  const selectOption = (dropdown, option) => {
    const { value } = dropdownParts(dropdown);
    const label = option.querySelector(".sc-option-label");
    if (value && label) {
      value.dataset.textBase = label.dataset.textBase;
      value.textContent = label.dataset.textBase;
      if (typeof window.applyTextFormat === "function") {
        window.applyTextFormat(document.querySelector("#text-format")?.value);
      }
    }
    dropdown.querySelectorAll('[role="option"]').forEach((item) => {
      item.setAttribute("aria-selected", String(item === option));
    });
    dropdown.dispatchEvent(new CustomEvent("studio-dropdown-change", {
      bubbles: true,
      detail: { value: option.dataset.value, label: label?.dataset.textBase || "" }
    }));
    closeDropdown(dropdown, true);
  };

  const bindDropdown = (dropdown) => {
    const { trigger, menu } = dropdownParts(dropdown);
    trigger?.addEventListener("click", () => {
      dropdown.dataset.open === "true" ? closeDropdown(dropdown) : openDropdown(dropdown);
    });
    menu?.addEventListener("click", (event) => {
      const option = event.target.closest('[role="option"]');
      if (option) selectOption(dropdown, option);
    });
    dropdown.addEventListener("keydown", (event) => {
      if (dropdown.dataset.open !== "true") return;
      const options = [...dropdown.querySelectorAll('[role="option"]:not(:disabled)')];
      if (!options.length) return;
      const active = Number(dropdown.dataset.activeIndex || 0);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        setActiveOption(dropdown, (active + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length);
      } else if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        setActiveOption(dropdown, event.key === "Home" ? 0 : options.length - 1);
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        selectOption(dropdown, options[active] || options[0]);
      } else if (event.key === "Escape") {
        event.preventDefault();
        closeDropdown(dropdown, true);
      }
    });
  };

  const createDropdown = (id) => {
    const dropdown = document.createElement("div");
    dropdown.className = "sc-dropdown sc-supreme-header-controller__dropdown";
    dropdown.dataset.vtStudioControl = "true";
    dropdown.dataset.vtStudioControlFamily = "dropdown";
    dropdown.dataset.open = "false";
    dropdown.dataset.split = "none";

    const trigger = document.createElement("button");
    trigger.className = "sc-control sc-split-shell sc-split-control sc-dropdown-trigger";
    trigger.type = "button";
    trigger.dataset.geometry = "shared-split";
    trigger.dataset.vtStudioControl = "true";
    trigger.dataset.vtStudioSplit = "none";
    trigger.dataset.split = "none";
    trigger.dataset.endRail = "true";
    trigger.dataset.dropdownTrigger = "";
    trigger.setAttribute("aria-label", "Metrics");
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", `${id}-menu`);

    const chevronRail = window.StudioIcon?.rail
      ? window.StudioIcon.rail("chevron", "end", 'data-chevron-rail="true"')
      : (window.StudioRailElements?.iconRailMarkup
        ? window.StudioRailElements.iconRailMarkup({
            iconMarkup: window.StudioIcon?.markup?.("chevron") || "",
            side: "end"
          })
        : "");
    trigger.innerHTML =
      `<span class="sc-split-label sc-face" data-vt-studio-button-face data-vt-studio-split-label data-vt-studio-dropdown-value data-text-base="VIEWS">VIEWS</span>${chevronRail}`;

    const menu = document.createElement("div");
    menu.className = "sc-menu";
    menu.id = `${id}-menu`;
    menu.setAttribute("role", "listbox");
    menu.setAttribute("aria-label", "Metrics");
    menu.dataset.menuSplit = "none";
    DROPDOWN_OPTIONS.forEach((option, index) => {
      const button = document.createElement("button");
      button.className = "sc-option";
      button.type = "button";
      button.setAttribute("role", "option");
      button.setAttribute("aria-selected", String(index === 0));
      button.dataset.value = option.value;
      const label = document.createElement("span");
      label.className = "sc-option-label";
      label.dataset.textBase = option.label;
      label.textContent = option.label;
      button.append(label);
      menu.append(button);
    });

    dropdown.append(trigger, menu);
    bindDropdown(dropdown);
    return dropdown;
  };

  const create = ({ id = "supreme-header-controller" } = {}) => {
    if (!window.StudioNumberControls || !window.StudioWordToggles) {
      return missingDependency("StudioNumberControls or StudioWordToggles");
    }

    const root = document.createElement("div");
    root.className = "sc-supreme-header-controller";
    root.dataset.primitive = COMPOSITION_ID;
    root.dataset.size = "supreme";
    root.dataset.sizeTierScope = "composition";
    root.dataset.sizeTierBase = "supreme";
    root.dataset.sizeTierPolicy = "fixed";
    root.dataset.fixedSize = "supreme";

    const head = document.createElement("div");
    head.className = "sc-supreme-header-controller__head";

    const grid = document.createElement("div");
    grid.className = "sc-supreme-header-controller__grid";
    grid.setAttribute("role", "group");
    grid.setAttribute("aria-label", "Header controller grid");

    const counter = window.StudioNumberControls.createNumberControl({
      id: `${id}-count`,
      label: "Count",
      value: 1,
      min: 1,
      max: 5,
      step: 1,
      layout: "side",
      arrowSide: "left"
    });
    counter.dataset.size = "compact";
    counter.dataset.fixedSize = "compact";

    const word = window.StudioWordToggles.createWordControl({
      id: `${id}-word`,
      label: "Word",
      options: ["1", "2", "3"],
      value: "1",
      layout: "side",
      arrowSide: "right"
    });
    word.dataset.size = "compact";
    word.dataset.fixedSize = "compact";

    const counterCell = createCell();
    counterCell.append(counter);
    const wordCell = createCell();
    wordCell.append(word);
    const dropdownCell = createCell("wide");
    dropdownCell.append(createDropdown(`${id}-metrics`));

    grid.append(counterCell, wordCell, dropdownCell);
    head.append(createTitle(), grid);
    root.append(head);
    return root;
  };

  const mount = () => {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector(`[data-primitive="${COMPOSITION_ID}"]`)) return false;

    const section = document.createElement("section");
    section.className = "sc-section sc-supreme-header-controller-section";
    section.dataset.primitive = COMPOSITION_ID;
    section.dataset.size = "supreme";
    section.dataset.sizeTierScope = "composition";
    section.dataset.sizeTierBase = "supreme";
    section.dataset.sizeTierPolicy = "fixed";
    section.dataset.fixedSize = "supreme";
    section.setAttribute("aria-labelledby", "supreme-header-controller-heading");

    const heading = document.createElement("h2");
    heading.id = "supreme-header-controller-heading";
    heading.textContent = "SUPREME HEADER CONTROLLER";

    const note = document.createElement("p");
    note.textContent = "Supreme top split · compact two-row controller grid · content-width exact fit · number 1–5 · word 1–3 · metrics dropdown";

    const specimen = document.createElement("div");
    specimen.className = "sc-supreme-header-controller-section__specimen";
    const composition = create();
    if (!composition) return false;
    specimen.append(composition);

    section.append(heading, note, specimen);
    host.append(section);
    document.dispatchEvent(new CustomEvent("studio-size-tier-change", { detail: { source: COMPOSITION_ID } }));
    return true;
  };

  window.StudioSupremeHeaderController = Object.freeze({
    id: COMPOSITION_ID,
    create,
    mount,
    dropdownOptions: DROPDOWN_OPTIONS
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();

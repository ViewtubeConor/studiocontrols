/**
 * Field Label settings composition.
 * One live preview is built from the library factories; configuration choices replace
 * stacked specimens while keeping every supported label treatment selectable.
 */
(() => {
  "use strict";
  if (typeof document === "undefined" || typeof inputField !== "function") return;

  const FIXED_PLACEMENTS = [
    ["top-start", "TOP · START"], ["top-center", "TOP · CENTER"], ["top-end", "TOP · END"],
    ["bottom-start", "BOTTOM · START"], ["bottom-center", "BOTTOM · CENTER"], ["bottom-end", "BOTTOM · END"],
  ];
  const SIDE_LABEL_OPTIONS = [
    { value: "colored", label: "COLORED SIDE LABEL · L7 SPINE" },
    { value: "black", label: "BLACK SIDE LABEL · L24 EDGE TAPE" },
  ];
  let serial = 0;
  let state;
  const FAMILY_COMPONENTS = { single: [{value:"input",label:"TEXT INPUT"},{value:"button",label:"BUTTON"}], multiline: [{value:"textarea",label:"TEXT AREA"},{value:"text-box",label:"TEXT BOX"},{value:"container",label:"CONTAINER"}] };

  const parse = (html) => new DOMParser().parseFromString(`<body>${html}</body>`, "text/html").body.firstElementChild;
  const createState = (component) => ({ component, design: "fixed", appearance: "border", position: "top-start", split: "none", sideVariant: "colored" });
  const selected = (options, value) => options.find((option) => option.value === value) || options[0];
  const DESIGN_OPTIONS = [
    { value: "BORDER LABEL · FIXED", label: "BORDER LABEL · FIXED" },
    { value: "BORDER LABEL · FLOATING", label: "BORDER LABEL · FLOATING" },
    { value: "OPEN LABEL · FIXED", label: "OPEN LABEL · FIXED" },
    { value: "OPEN LABEL · FLOATING", label: "OPEN LABEL · FLOATING" },
    { value: "SIDE LABEL", label: "SIDE LABEL" },
  ];
  const POSITION_WORDS = [
    ["top-start", "TOP LEFT"], ["top-center", "TOP CENTER"], ["top-end", "TOP RIGHT"],
    ["bottom-start", "BOTTOM LEFT"], ["bottom-center", "BOTTOM CENTER"], ["bottom-end", "BOTTOM RIGHT"],
  ];
  const positionOptions = POSITION_WORDS.map(([value, label]) => label);
  const designValue = (word) => ({
    "BORDER LABEL · FIXED": "fixed",
    "BORDER LABEL · FLOATING": "floating",
    "OPEN LABEL · FIXED": "fixed",
    "OPEN LABEL · FLOATING": "floating",
    "SIDE LABEL": "side",
  })[word] || "fixed";
  const appearanceValue = (word) => word.startsWith("OPEN LABEL") ? "open" : "border";
  const positionValue = (word) => POSITION_WORDS.find(([, label]) => label === word)?.[0] || "top-start";
  const componentValue = (word) => ({
    "TEXT INPUT": "input", BUTTON: "button", "TEXT AREA": "textarea", "TEXT BOX": "text-box", CONTAINER: "container"
  })[word] || "input";
  const splitValue = (word) => ({ NONE: "none", LEFT: "left", RIGHT: "right", DOUBLE: "double" })[word] || "none";
  const doubleSideConfig = ({ id, centerLabel, centerSecondaryLabel, leftLabel, leftOptions, leftValue, rightLabel, rightOptions, rightValue }) => ({
    id, centerLabel, centerSecondaryLabel,
    left: { label: leftLabel, options: leftOptions, value: leftValue },
    right: { label: rightLabel, options: rightOptions, value: rightValue }
  });
  const doubleSideMarkup = (id) => '<div class="sc-fl-control-row" data-fl-toggle-mount="' + id + '"></div>';
  const mountDoubleSideToggle = (section, id, config) => {
    const host = section.querySelector('[data-fl-toggle-mount="' + id + '"]');
    if (!host || !window.StudioWordToggles?.labeledDoubleSideToggle) return;
    const node = window.StudioWordToggles.labeledDoubleSideToggle(config);
    node.classList.add("sc-fl-control-row");
    node.dataset.flControlRow = id;
    host.replaceWith(node);
  };

  const fieldHost = ({ kind, appearance = state.appearance, wrap = "none", placement, split, control, node, text }) => {
    const wrapper = document.createElement("div");
    wrapper.className = "sc-fl";
    wrapper.dataset.labelKind = kind;
    wrapper.dataset.labelAppearance = appearance;
    wrapper.dataset.labelControl = control;
    wrapper.dataset.split = split;
    if (wrap !== "none") wrapper.dataset.labelWrap = wrap;
    const editable = node.matches("label") ? node.querySelector(".sc-input") : node.matches(".sc-textarea") ? node : null;
    let controlNode = node;
    if (node.matches("label")) {
      controlNode = document.createElement("div");
      [...node.attributes].forEach((attribute) => controlNode.setAttribute(attribute.name, attribute.value));
      controlNode.append(...node.childNodes);
    }
    const tag = document.createElement(editable ? "label" : "span");
    tag.className = "sc-fl-tag";
    tag.textContent = text;
    tag.dataset.placement = placement;
    if (editable) {
      editable.id = `sc-fl-${++serial}`;
      editable.removeAttribute("aria-label");
      tag.htmlFor = editable.id;
      if (kind === "floating") { editable.value = ""; editable.placeholder = " "; }
    } else {
      tag.setAttribute("aria-hidden", "true");
    }
    wrapper.append(tag, controlNode);
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-fl-preview-stage";
    stage.append(wrapper);
    return stage;
  };

  const sideLabelHost = () => {
    const wrapper = document.createElement("div");
    wrapper.className = "sc-side-label-surface";
    wrapper.dataset.sideLabel = state.sideVariant;
    let field;
    if (state.component === "container") field = parse(StudioContainer());
    else if (state.component === "text-box") field = parse(StudioTextBox());
    else {
      field = parse(StudioTextArea("sc-fl-side-textarea-" + (++serial))).querySelector(".sc-textarea");
    }
    field.classList.add("sc-side-label-field");
    const tag = document.createElement(field.matches("textarea") ? "label" : "span");
    tag.className = "sc-side-label-tag";
    if (field.matches("textarea")) {
      field.id = "sc-fl-side-textarea-label-" + serial;
      field.removeAttribute("aria-label");
      tag.htmlFor = field.id;
    } else {
      tag.setAttribute("aria-hidden", "true");
    }
    const word = document.createElement("span");
    word.textContent = state.sideVariant === "black" ? "SCRIPT" : "NOTES";
    tag.append(word);
    wrapper.append(tag, field);
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-side-label-stage";
    stage.append(wrapper);
    return stage;
  };

  const pickerMarkup = (key, label, options, value) => {
    const current = selected(options, value);
    const id = "sc-fl-" + key + "-menu";
    const items = options.map((option) =>
      `<button class="sc-option" type="button" role="option" aria-selected="${option.value === current.value}" data-value="${option.value}"><span class="sc-option-label">${option.label}</span></button>`
    ).join("");
    return `
      <div class="sc-grid-picker sc-fl-picker" data-fl-picker="${key}">
        <div class="sc-control-label">${label}</div>
        <div class="sc-dropdown sc-scope" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-open="false" data-size="compact" data-fixed-size="compact" data-split="right">
          <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="right" data-split="right" data-end-rail="true" data-fl-trigger aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}" aria-label="${label}">
            <span class="sc-split-label sc-face" data-fl-value>${current.label}</span>${rail("chevron", "end", 'data-chevron-rail="true"')}
          </button>
          <div class="sc-menu" id="${id}" role="listbox" aria-label="${label}" data-menu-split="right">${items}</div>
        </div>
      </div>`;
  };

  const renderPreview = (preview) => {
    let stage;
    if (state.design === "side") {
      stage = sideLabelHost();
    } else if (state.component === "button") {
      stage = fieldHost({ kind: state.design === "floating" ? "floating" : "fixed", placement: state.position, split: state.split, control: "button", node: parse(StudioSplitButton(state.split)), text: "LABEL" });
    } else if (state.component === "textarea") {
      const node = parse(StudioTextArea("sc-fl-textarea-" + (++serial))).querySelector(".sc-textarea");
      stage = fieldHost({ kind: state.design === "floating" ? "floating" : "fixed", placement: state.position, split: "none", control: "textarea", node, text: "LABEL" });
    } else if (state.component === "text-box" || state.component === "container") {
      const node = state.component === "container" ? parse(StudioContainer()) : parse(StudioTextBox());
      stage = fieldHost({ kind: state.design === "floating" ? "floating" : "fixed", placement: state.position, split: "none", control: state.component, node, text: "LABEL" });
    } else {
      stage = fieldHost({ kind: state.design === "floating" ? "floating" : "fixed", placement: state.position, split: state.split, control: "input", node: parse(inputField("sc-fl-input-" + (++serial), "simple", state.split)), text: "LABEL" });
    }
    preview.replaceChildren(stage);
  };

  const renderSettings = (section) => {
    state = section._state;
    const family = section.dataset.flFamily;
    const componentOptions = FAMILY_COMPONENTS[family];
    if (!componentOptions.some((option) => option.value === state.component)) state.component = componentOptions[0].value;
    let componentToggle = null;
    if (family === "single") {
      componentToggle = doubleSideConfig({
        id: "sc-fl-single-control", centerLabel: "COMPONENT", centerSecondaryLabel: "SPLIT",
        leftLabel: "Component", leftOptions: ["TEXT INPUT", "BUTTON"],
        leftValue: state.component === "button" ? "BUTTON" : "TEXT INPUT",
        rightLabel: "Control split", rightOptions: ["NONE", "LEFT", "RIGHT", "DOUBLE"],
        rightValue: ({none:"NONE",left:"LEFT",right:"RIGHT",double:"DOUBLE"})[state.split]
      });
    }
    const componentPicker = family === "multiline"
      ? pickerMarkup("component", "COMPONENT", componentOptions, state.component)
      : doubleSideMarkup("sc-fl-single-control");
    const designOptions = family === "multiline" ? DESIGN_OPTIONS.map(({label}) => label) : DESIGN_OPTIONS.slice(0,4).map(({label}) => label);
    const designLabel = state.design === "side" ? "SIDE LABEL" : `${state.appearance === "open" ? "OPEN" : "BORDER"} LABEL · ${state.design.toUpperCase()}`;
    const labelConfig = doubleSideConfig({
      id: "sc-fl-label-design", centerLabel: "LABEL", centerSecondaryLabel: "POSITION",
      leftLabel: "Label appearance + behaviour", leftOptions: designOptions, leftValue: designLabel,
      rightLabel: "Label position", rightOptions: positionOptions,
      rightValue: POSITION_WORDS.find(([value]) => value === state.position)?.[1] || "TOP LEFT"
    });
    const labelRow = doubleSideMarkup("sc-fl-label-design");
    const sideStyle = state.design === "side"
      ? pickerMarkup("side-style", "SIDE LABEL STYLE", window.StudioSideLabels?.treatments || SIDE_LABEL_OPTIONS, state.sideVariant)
      : "";
    section.querySelectorAll(".sc-menu").forEach((menu) => globalThis.StudioDropdownLayer?.detach(menu));
    section.querySelector("[data-fl-settings]").innerHTML = componentPicker + labelRow + sideStyle;
    if (componentToggle) mountDoubleSideToggle(section, "sc-fl-single-control", componentToggle);
    mountDoubleSideToggle(section, "sc-fl-label-design", labelConfig);
    section.dataset.flStyle = "independent";
    renderPreview(section.querySelector("[data-fl-preview]"));
  };

  const closeDropdown = (dropdown, restoreFocus = false) => {
    dropdown.dataset.open = "false";
    const trigger = dropdown.querySelector("[data-fl-trigger]");
    globalThis.StudioDropdownLayer?.close(dropdown.querySelector(".sc-menu"));
    trigger?.setAttribute("aria-expanded", "false");
    if (restoreFocus) trigger?.focus();
  };
  const openDropdown = (dropdown) => {
    const trigger = dropdown.querySelector("[data-fl-trigger]");
    const menu = dropdown.querySelector(".sc-menu");
    globalThis.StudioDropdownLayer?.attach(trigger, menu);
    if (menu && menu.dataset.scDismissSync !== "true") {
      menu.dataset.scDismissSync = "true";
      menu.addEventListener("studio-dropdown-dismiss", () => {
        dropdown.dataset.open = "false";
        trigger?.setAttribute("aria-expanded", "false");
      });
    }
    dropdown.dataset.open = "true";
    globalThis.StudioDropdownLayer?.open(menu);
    trigger?.setAttribute("aria-expanded", "true");
  };
  const applyChoice = (picker, option) => {
    const section = picker.closest(".sc-fl-section");
    state = section._state;
    const key = picker.dataset.flPicker;
    const value = option.dataset.value;
    if (key === "component") {
      state.component = value;
      state.split = "none";
      if (section.dataset.flFamily === "single" && value === "button") state.design = "fixed";
    } else if (key === "side-style") {
      state.sideVariant = value;
    }
    closeDropdown(picker.querySelector(".sc-dropdown"), true);
    renderSettings(section);
    section.querySelector('[data-fl-picker="' + key + '"] [data-fl-trigger]')?.focus();
  };
  const applyWordChoice = (section, event) => {
    const controlId = event.target?.dataset?.controlId || "";
    if (!controlId.startsWith("sc-fl-")) return;
    state = section._state;
    const isLeft = controlId.endsWith("-left");
    const focusedControlId = section.querySelector(".sc-word-control:focus-within")?.dataset.controlId;
    const value = event.detail?.value;
    if (controlId.includes("single-control")) {
      if (isLeft) {
        state.component = componentValue(value);
        if (state.component === "button") state.design = "fixed";
      } else {
        state.split = splitValue(value);
      }
    } else if (controlId.includes("label-design")) {
      if (isLeft) {
        state.design = designValue(value);
        state.appearance = appearanceValue(value);
        if (section.dataset.flFamily === "single" && state.design === "side") state.design = "fixed";
      } else {
        state.position = positionValue(value);
      }
    }
    renderSettings(section);
    if (focusedControlId) {
      section.querySelector('[data-control-id="' + focusedControlId + '"] .sc-word-rail button')?.focus();
    }
  };

  const mount = () => {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioFieldLabel"]')) return;

    const root = document.createElement("section");
    root.className = "sc-section sc-fl-root";
    root.dataset.primitive = "StudioFieldLabel";
    root.innerHTML = "<div class='sc-section-head'><h2>Field Labels</h2><p>REUSABLE FIELD LABEL CONFIGURATIONS</p></div>";

    const definitions = [
      { family: "single", component: "input", heading: "Single-row field labels", description: "TEXT INPUTS · BUTTONS" },
      { family: "multiline", component: "textarea", heading: "Multi-line and container labels", description: "TEXT AREAS · TEXT BOXES · CONTAINERS" },
    ];
    definitions.forEach(({ family, component, heading, description }) => {
      const section = document.createElement("section");
      section.className = "sc-fl-section";
      section.dataset.flFamily = family;
      section.dataset.flStyle = "current";
      section._state = createState(component);
      section.innerHTML = "<div class='sc-section-head'><h2>" + heading + "</h2><p>STUDIO FIELD LABEL · " + description + "</p></div><div class='sc-fl-settings' data-fl-settings></div><div class='sc-fl-preview-wrap'><div class='sc-family-versions'>LIVE PREVIEW · ACTIVE CONFIGURATION</div><div class='sc-fl-preview' data-fl-preview></div></div>";
      root.append(section);
      renderSettings(section);
      section.addEventListener("wordchange", (event) => applyWordChoice(section, event));
      section.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-fl-trigger]");
        if (trigger) { const dropdown = trigger.closest(".sc-dropdown"); dropdown.dataset.open === "true" ? closeDropdown(dropdown) : openDropdown(dropdown); return; }
        const option = event.target.closest("[role=option][data-value]");
        if (!option) return;
        const picker = option.closest("[data-fl-picker]");
        if (picker) applyChoice(picker, option);
      });
      section.addEventListener("keydown", (event) => {
        const dropdown = event.target.closest(".sc-dropdown");
        if (!dropdown) return;
        if (event.key === "Escape") { event.preventDefault(); closeDropdown(dropdown, true); }
        else if ((event.key === "Enter" || event.key === " ") && event.target.closest("[data-fl-trigger]")) { event.preventDefault(); dropdown.dataset.open === "true" ? closeDropdown(dropdown) : openDropdown(dropdown); }
        else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          const options = [...dropdown.querySelectorAll('[role="option"]')];
          if (dropdown.dataset.open !== "true") openDropdown(dropdown);
          const active = options.findIndex((option) => option.dataset.active === "true");
          const next = Math.max(0, Math.min(options.length - 1, active + (event.key === "ArrowDown" ? 1 : -1)));
          options.forEach((option, index) => { option.dataset.active = String(index === next); });
          options[next]?.focus();
        }
      });

    });

    host.append(root);
    if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier")?.value || "standard");
    if (typeof applyTextFormat === "function") applyTextFormat(document.querySelector("#text-format")?.value || "one-line");
  };

  // Reusable fixed-label Element for compositions that need the canonical Field Labels treatment.
  function createFixedLabel(text, placement = "top-center") {
    const host = document.createElement("div");
    host.className = "sc-fl pb-fixed-label";
    host.dataset.labelKind = "fixed";
    host.dataset.labelControl = "element";
    host.dataset.fieldLabel = "fixed";
    const tag = document.createElement("span");
    tag.className = "sc-fl-tag";
    tag.dataset.placement = placement;
    tag.dataset.labelKind = "fixed";
    tag.textContent = String(text || "");
    tag.setAttribute("aria-hidden", "true");
    host.append(tag);
    return host;
  }
  window.StudioFieldLabels = Object.freeze({ createFixedLabel });
  // The canonical label host is shared with other Elements through its own factory, so a
  // second label system never grows beside this one. StudioFieldLabels keeps its published
  // shape for the reusable fixed-label Element.
  window.StudioFieldLabelHost = Object.freeze({ create: fieldHost });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

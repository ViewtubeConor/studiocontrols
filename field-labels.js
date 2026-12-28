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
  const COMPONENT_OPTIONS = [
    { value: "input", label: "TEXT INPUT" },
    { value: "button", label: "BUTTON" },
    { value: "textarea", label: "TEXT AREA" },
    { value: "text-box", label: "TEXT BOX" },
  ];
  const PLACEMENT_OPTIONS = {
    input: [{ value: "fixed", label: "FIXED" }, { value: "floating", label: "FLOATING" }],
    button: [{ value: "fixed", label: "FIXED" }],
    textarea: [{ value: "fixed", label: "FIXED" }, { value: "floating", label: "FLOATING" }],
    "text-box": [{ value: "side", label: "SIDE LABEL" }],
    container: [{ value: "side", label: "SIDE LABEL" }],
  };
  const VARIANT_OPTIONS = {
    fixed: FIXED_PLACEMENTS.map(([value, label]) => ({ value, label })),
    floating: [
      { value: "none", label: "NO SPLIT" }, { value: "left", label: "SPLIT LEFT" },
      { value: "right", label: "SPLIT RIGHT" }, { value: "double", label: "DOUBLE SPLIT" },
    ],
    side: [{ value: "colored", label: "COLORED SIDE LABEL · L7 SPINE" }, { value: "black", label: "BLACK SIDE LABEL · L24 EDGE TAPE" }],
  };
  const FIXED_SPLITS = [
    { value: "none", label: "NO SPLIT" },
    { value: "left", label: "SPLIT LEFT" },
    { value: "right", label: "SPLIT RIGHT" },
    { value: "double", label: "DOUBLE SPLIT" },
  ];
  let serial = 0;
  let state;
  const FAMILY_COMPONENTS = { single: [{value:"input",label:"TEXT INPUT"},{value:"button",label:"BUTTON"}], multiline: [{value:"textarea",label:"TEXT AREA"},{value:"text-box",label:"TEXT BOX"},{value:"container",label:"CONTAINER"}] };

  const parse = (html) => new DOMParser().parseFromString(`<body>${html}</body>`, "text/html").body.firstElementChild;
  const createState = (component) => ({ component, placement: ["text-box","container"].includes(component) ? "side" : "fixed", variant: ["text-box","container"].includes(component) ? "colored" : "top-start", split: "none", style: "current" });
  const selected = (options, value) => options.find((option) => option.value === value) || options[0];
  const splitFor = () => state.placement === "floating" ? state.variant : "none";
  const labelText = () => state.placement === "side" ? (state.variant === "black" ? "SCRIPT" : "NOTES") : "LABEL";

  const fieldHost = ({ kind, placement, split, control, node, text }) => {
    const wrapper = document.createElement("div");
    wrapper.className = "sc-fl";
    wrapper.dataset.labelKind = kind;
    wrapper.dataset.labelControl = control;
    wrapper.dataset.split = split;
    const editable = node.matches("label") ? node.querySelector(".sc-input") : node.matches(".sc-textarea") ? node : null;
    const tag = document.createElement(editable ? "label" : "span");
    tag.className = "sc-fl-tag";
    tag.textContent = text;
    if (kind === "fixed") tag.dataset.placement = placement;
    if (editable) {
      editable.id = `sc-fl-${++serial}`;
      editable.removeAttribute("aria-label");
      tag.htmlFor = editable.id;
      if (kind === "floating") { editable.value = ""; editable.placeholder = " "; }
    } else {
      tag.setAttribute("aria-hidden", "true");
    }
    wrapper.append(tag, node);
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-fl-preview-stage";
    stage.append(wrapper);
    return stage;
  };

  const sideLabelHost = () => {
    const wrapper = document.createElement("div");
    wrapper.className = "sc-side-label-surface";
    wrapper.dataset.sideLabel = state.variant;
    const field = state.component === "container" ? document.createElement("div") : parse(StudioTextBox());
    if (state.component === "container") { field.classList.add("sc-fl-container-preview"); field.textContent = "CONTENT CONTAINER"; }
    field.classList.add("sc-side-label-field");
    const tag = document.createElement("span");
    tag.className = "sc-side-label-tag";
    tag.setAttribute("aria-hidden", "true");
    const word = document.createElement("span");
    word.textContent = labelText();
    tag.append(word);
    wrapper.append(tag, field);
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-side-label-stage";
    stage.append(wrapper);
    return stage;
  };

  const optionsForVariant = () => {
    if (state.placement === "fixed") {
      return state.component === "textarea" ? VARIANT_OPTIONS.fixed : FIXED_PLACEMENTS.map(([value, label]) => ({ value, label }));
    }
    if (state.placement === "floating") {
      return state.component === "textarea"
        ? [{ value: "none", label: "NO SPLIT" }]
        : state.component === "button" ? [] : VARIANT_OPTIONS.floating;
    }
    return window.StudioSideLabels?.treatments || VARIANT_OPTIONS.side;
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
    if (state.placement === "side") {
      stage = sideLabelHost();
    } else if (state.component === "button") {
      stage = fieldHost({ kind: "fixed", placement: state.variant, split: state.split, control: "button", node: parse(StudioSplitButton(state.split)), text: "LABEL" });
    } else if (state.component === "textarea") {
      const node = parse(StudioTextArea("sc-fl-textarea-" + (++serial))).querySelector(".sc-textarea");
      stage = fieldHost({ kind: state.placement, placement: state.variant, split: "none", control: "textarea", node, text: "LABEL" });
    } else {
      const split = state.placement === "fixed" ? state.split : splitFor();
      stage = fieldHost({ kind: state.placement, placement: state.variant, split, control: "input", node: parse(inputField("sc-fl-input-" + (++serial), "simple", split)), text: "LABEL" });
    }
    preview.replaceChildren(stage);
  };

  const renderSettings = (section) => {
    state = section._state;
    const componentOptions = FAMILY_COMPONENTS[section.dataset.flFamily];
    const placementOptions = PLACEMENT_OPTIONS[state.component];
    if (!placementOptions.some((option) => option.value === state.placement)) state.placement = placementOptions[0].value;
    const variants = optionsForVariant();
    if (!variants.some((option) => option.value === state.variant)) state.variant = variants[0].value;

    const component = pickerMarkup("component", "COMPONENT", componentOptions, state.component);
    const placement = pickerMarkup("placement", "LABEL PLACEMENT", placementOptions, state.placement);
    const variant = pickerMarkup("variant", state.placement === "fixed" ? "POSITION" : state.placement === "floating" ? "SPLIT CONFIGURATION" : "SIDE LABEL STYLE", variants, state.variant);
    const split = state.placement === "fixed" && ["input", "button"].includes(state.component)
      ? pickerMarkup("split", "CONTROL SPLIT", FIXED_SPLITS, state.split)
      : "";
    const style = state.placement === "fixed"
      ? pickerMarkup("style", "LABEL TREATMENT", [{ value: "current", label: "STANDARD CHIP" }, { value: "floating", label: "INSET-STROKE CHIP" }], state.style)
      : "";
    section.querySelector("[data-fl-settings]").innerHTML = component + placement + variant + split + style;
    section.dataset.flStyle = state.style;
    section.querySelectorAll("[data-fl-picker='variant'], [data-fl-picker='style']").forEach((picker) => {
      picker.hidden = picker.dataset.flPicker === "variant" && variants.length < 2;
    });
    renderPreview(section.querySelector("[data-fl-preview]"));
  };

  const closeDropdown = (dropdown, restoreFocus = false) => {
    dropdown.dataset.open = "false";
    dropdown.querySelector("[data-fl-trigger]")?.setAttribute("aria-expanded", "false");
    if (restoreFocus) dropdown.querySelector("[data-fl-trigger]")?.focus();
  };
  const openDropdown = (dropdown) => {
    dropdown.dataset.open = "true";
    dropdown.querySelector("[data-fl-trigger]")?.setAttribute("aria-expanded", "true");
  };
  const applyChoice = (picker, option) => {
    const section = picker.closest("[data-primitive=StudioFieldLabel]");
    state = section._state;
    const key = picker.dataset.flPicker;
    const value = option.dataset.value;
    if (key === "component") {
      state.component = value;
      state.placement = PLACEMENT_OPTIONS[value][0].value;
      state.variant = optionsForVariant()[0].value;
    } else if (key === "placement") {
      state.placement = value;
      state.variant = optionsForVariant()[0].value;
    } else if (key === "variant") {
      state.variant = value;
    } else if (key === "split") {
      state.split = value;
    } else if (key === "style") {
      state.style = value;
    }
    closeDropdown(picker.querySelector(".sc-dropdown"), true);
    renderSettings(section);
    section.querySelector('[data-fl-picker="' + key + '"] [data-fl-trigger]')?.focus();
  };

  const mount = () => {
    const root = document.querySelector("#direct-primitives");
    if (!root || root.querySelectorAll("[data-primitive=StudioFieldLabel]").length >= 2) return;
    const definitions = [
      { family: "single", component: "input", heading: "Single-row field labels", description: "TEXT INPUTS · BUTTONS" },
      { family: "multiline", component: "textarea", heading: "Multi-line and container labels", description: "TEXT AREAS · TEXT BOXES · CONTAINERS" },
    ];
    definitions.forEach(({ family, component, heading, description }) => {
      const section = document.createElement("section");
      section.className = "sc-section sc-fl-section";
      section.dataset.primitive = "StudioFieldLabel";
      section.dataset.flFamily = family;
      section.dataset.flStyle = "current";
      section._state = createState(component);
      section.innerHTML = "<div class='sc-section-head'><h2>" + heading + "</h2><p>STUDIO FIELD LABEL · " + description + "</p></div><div class='sc-fl-settings' data-fl-settings></div><div class='sc-fl-preview-wrap'><div class='sc-family-versions'>LIVE PREVIEW · ACTIVE CONFIGURATION</div><div class='sc-fl-preview' data-fl-preview></div></div>";
      root.append(section);
      renderSettings(section);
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
      document.addEventListener("pointerdown", (event) => { section.querySelectorAll(".sc-dropdown[data-open=true]").forEach((dropdown) => { if (!dropdown.contains(event.target)) closeDropdown(dropdown); }); });
    });
    if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier")?.value || "standard");
    if (typeof applyTextFormat === "function") applyTextFormat(document.querySelector("#text-format")?.value || "one-line");
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

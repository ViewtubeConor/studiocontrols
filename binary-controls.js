(() => {
  "use strict";

  const SKINS = [
    { id: "solid", label: "SOLID" },
    { id: "color-swap", label: "COLOR SWAP" },
    { id: "black-indicator", label: "BLACK" },
    { id: "white-indicator", label: "WHITE" },
  ];
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='binary-controls']")) return;

  const section = document.createElement("section");
  section.className = "sc-section sc-tier-scope sc-binary-family";
  // #direct-primitives has a fixed Standard scope; Binary Controls therefore
  // owns a live scope so global tier changes reach its canonical geometry tokens.
  section.dataset.size = "standard";
  section.dataset.sizeTierScope = "specimen";
  section.dataset.sizeTierPolicy = "largest";
  section.dataset.primitiveFamily = "binary-controls";
  section.innerHTML = [
    '<div class="sc-section-head"><h2>07 / Binary Controls</h2><p>STUDIO SWITCH · RADIO · CHECKBOX</p></div>',
    '<p class="sc-toggle-intro">Twenty specimens inherit the active global size tier across all eight global size tiers. Five components share four skin treatments, arranged 4 / 2 / 1 by tier.</p>',
    '<div class="sc-binary-component-headings" data-component-headings><span>ROUND</span><span>RECTANGLE</span><span>RADIO</span><span>CHECKBOX</span><span>X CHECKBOX</span></div>',
    '<div class="sc-binary-matrix-viewport">',
    '<div class="sc-binary-skin-headings" data-skin-headings><span>SOLID</span><span>COLOR SWAP</span><span>BLACK</span><span>WHITE</span></div>',
    '<div class="sc-binary-matrix" data-control-matrix></div>',
    '</div>'
  ].join("");

  const matrix = section.querySelector("[data-control-matrix]");

  const radioStates = new WeakMap();
  const RADIO_MOTIONS = ["build", "orbit", "spiral"];

  function radioEase(value) {
    const clamped = Math.max(0, Math.min(1, value));
    return 1 - Math.pow(1 - clamped, 3);
  }

  function setRadioOpacity(element, value) {
    element.setAttribute("opacity", String(Math.max(0, Math.min(1, value))));
  }

  function setRadioScale(element, value) {
    element.setAttribute("transform", "translate(22 22) scale(" + value + ") translate(-22 -22)");
  }

  function spiralPath(phase) {
    let path = "";
    for (let i = 0; i <= 180; i += 1) {
      const t = i / 180;
      const radius = 2 + 12.5 * t;
      const angle = phase + t * Math.PI * 2;
      path += (i ? " L " : "M ") + (22 + radius * Math.cos(angle)).toFixed(3) + " " + (22 + radius * Math.sin(angle)).toFixed(3);
    }
    return path;
  }

  function initializeRadioMotion(button) {
    if (radioStates.has(button)) return radioStates.get(button);
    const svg = button.querySelector(".sc-binary-radio-motion");
    if (!svg) return null;
    const state = {
      svg,
      outer: svg.querySelector(".sc-binary-radio-ring-outer"),
      middle: svg.querySelector(".sc-binary-radio-ring-inner"),
      core: svg.querySelector(".sc-binary-radio-core"),
      rings: svg.querySelector(".sc-binary-radio-rings"),
      arms: svg.querySelector(".sc-binary-radio-spirals"),
      spiralA: svg.querySelector(".sc-binary-radio-spiral-a"),
      spiralB: svg.querySelector(".sc-binary-radio-spiral-b"),
      solid: svg.querySelector(".sc-binary-radio-solid"),
      motionIndex: 0,
      activeMotionIndex: 0,
      motionAtEmpty: true,
      progress: button.getAttribute("aria-checked") === "true" ? 1 : 0,
      frame: 0,
      preference: window.matchMedia("(prefers-reduced-motion: reduce)")
    };
    if (!state.outer || !state.middle || !state.core || !state.rings || !state.arms || !state.spiralA || !state.spiralB || !state.solid) return null;
    state.spiralA.setAttribute("d", spiralPath(0));
    state.spiralB.setAttribute("d", spiralPath(Math.PI));
    state.lengthA = state.spiralA.getTotalLength();
    state.lengthB = state.spiralB.getTotalLength();
    state.spiralA.setAttribute("stroke-dasharray", String(state.lengthA));
    state.spiralB.setAttribute("stroke-dasharray", String(state.lengthB));
    radioStates.set(button, state);
    renderRadioMotion(state, state.progress);
    return state;
  }

  function renderRadioMotion(state, t) {
    const motion = RADIO_MOTIONS[state.activeMotionIndex];
    state.svg.dataset.motion = motion;
    const outer = state.outer, middle = state.middle, core = state.core;
    const rings = state.rings, arms = state.arms, spiralA = state.spiralA, spiralB = state.spiralB, solid = state.solid;
    [outer, middle, core].forEach((element) => {
      element.removeAttribute("transform");
      element.removeAttribute("stroke-dasharray");
      element.removeAttribute("stroke-dashoffset");
      setRadioOpacity(element, 1);
    });
    const merge = radioEase((t - 0.64) / 0.36);
    setRadioOpacity(solid, merge);
    setRadioScale(solid, 0.24 + 0.76 * merge);
    setRadioOpacity(rings, motion === "spiral" ? 0 : 1 - merge);
    setRadioOpacity(arms, motion === "spiral" ? radioEase(t / 0.12) * (1 - merge) : 0);
    if (motion === "build") {
      const buildMiddle = 51.84, buildOuter = 92.68;
      middle.setAttribute("stroke-dasharray", String(buildMiddle));
      outer.setAttribute("stroke-dasharray", String(buildOuter));
      middle.setAttribute("stroke-dashoffset", String(buildMiddle * (1 - radioEase((t - 0.1) / 0.36))));
      outer.setAttribute("stroke-dashoffset", String(buildOuter * (1 - radioEase((t - 0.22) / 0.4))));
      setRadioScale(core, radioEase(t / 0.22));
      setRadioScale(middle, radioEase((t - 0.1) / 0.36));
      setRadioScale(outer, radioEase((t - 0.22) / 0.4));
      setRadioOpacity(core, radioEase(t / 0.15));
      setRadioOpacity(middle, radioEase((t - 0.1) / 0.18));
      setRadioOpacity(outer, radioEase((t - 0.22) / 0.18));
    } else if (motion === "orbit") {
      const q = radioEase(t / 0.78);
      outer.setAttribute("stroke-dasharray", (23.17 + 23.17 * q) + " " + (23.17 * (1 - q)));
      middle.setAttribute("stroke-dasharray", (12.96 + 12.96 * q) + " " + (12.96 * (1 - q)));
      outer.setAttribute("transform", "rotate(" + (-110 + 220 * q) + " 22 22)");
      middle.setAttribute("transform", "rotate(" + (110 - 220 * q) + " 22 22)");
      setRadioScale(core, radioEase(t / 0.22));
      setRadioOpacity(rings, radioEase(t / 0.12) * (1 - merge));
    } else {
      const q = radioEase(t / 0.7);
      spiralA.setAttribute("stroke-dashoffset", String(state.lengthA * (1 - q)));
      spiralB.setAttribute("stroke-dashoffset", String(state.lengthB * (1 - radioEase((t - 0.05) / 0.65))));
      arms.setAttribute("transform", "rotate(" + (-65 + 200 * q) + " 22 22)");
    }
    if (t === 0) {
      setRadioOpacity(rings, 0);
      setRadioOpacity(arms, 0);
      setRadioOpacity(solid, 0);
    }
    if (t === 1) {
      setRadioOpacity(rings, 0);
      setRadioOpacity(arms, 0);
      setRadioOpacity(solid, 1);
      setRadioScale(solid, 1);
    }
  }

  function animateRadioMotion(button, next) {
    const state = initializeRadioMotion(button);
    if (!state) return;
    const direction = next ? "on" : "off";
    if (next && state.motionAtEmpty) {
      state.activeMotionIndex = state.motionIndex;
      state.motionIndex = (state.motionIndex + 1) % RADIO_MOTIONS.length;
    }
    state.motionAtEmpty = false;
    button.dataset.radioMotion = RADIO_MOTIONS[state.activeMotionIndex];
    button.dataset.radioDirection = direction;
    button.dataset.radioMotionRun = String(Number(button.dataset.radioMotionRun || 0) + 1);
    if (state.frame) cancelAnimationFrame(state.frame);
    if (state.preferenceListener) {
      state.preference.removeEventListener?.("change", state.preferenceListener);
      state.preferenceListener = null;
    }
    const target = next ? 1 : 0;
    const from = state.progress;
    const duration = 1000 * Math.abs(target - from);
    if (state.preference.matches || duration === 0) {
      state.progress = target;
      renderRadioMotion(state, target);
      if (target === 0) state.motionAtEmpty = true;
      return;
    }
    const start = performance.now();
    const tick = (now) => {
      const fraction = Math.max(0, Math.min(1, (now - start) / duration));
      const progress = from + (target - from) * fraction;
      state.progress = progress;
      renderRadioMotion(state, progress);
      if (fraction < 1) state.frame = requestAnimationFrame(tick);
      else {
        state.frame = 0;
        if (target === 0) state.motionAtEmpty = true;
        if (state.preferenceListener) {
          state.preference.removeEventListener?.("change", state.preferenceListener);
          state.preferenceListener = null;
        }
      }
    };
    state.frame = requestAnimationFrame(tick);
    const settleForReducedMotion = (event) => {
      if (!event.matches) return;
      if (state.frame) cancelAnimationFrame(state.frame);
      state.frame = 0;
      state.progress = target;
      renderRadioMotion(state, target);
      if (target === 0) state.motionAtEmpty = true;
      state.preference.removeEventListener?.("change", settleForReducedMotion);
    };
    state.preferenceListener = settleForReducedMotion;
    state.preference.addEventListener?.("change", settleForReducedMotion);
  }

  function makeControl({ kind, shape = "rect", skin, checked = false }) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = [
      "sc-binary-control",
      kind === "switch" ? "sc-binary-switch" : "sc-binary-choice",
      "is-" + skin,
      kind === "switch" ? "is-" + shape : "is-" + kind,
      checked ? "is-on" : ""
    ].filter(Boolean).join(" ");
    button.dataset.controlKind = kind;
    button.dataset.skin = skin;
    if (kind === "switch") button.dataset.shape = shape;
    if (kind === "checkbox") button.setAttribute("data-mark", "check");
    if (kind === "x-checkbox") button.setAttribute("data-mark", "xwide");
    button.setAttribute("data-vt-studio-control", "true");
    button.setAttribute("role", kind === "switch" ? "switch" : kind === "radio" ? "radio" : "checkbox");
    button.setAttribute("aria-checked", String(checked));
    button.setAttribute("aria-pressed", String(checked));
    const skinLabel = SKINS.find(item => item.id === skin).label;
    const shapeLabel = shape === "round" ? "Round" : "Rectangular";
    const name = kind === "switch" ? shapeLabel + " switch " + skinLabel
      : kind === "x-checkbox" ? "X checkbox " + skinLabel
      : kind === "checkbox" ? "Checkbox " + skinLabel
      : "Radio " + skinLabel;
    button.setAttribute("aria-label", name);

    if (kind === "switch") {
      const handle = document.createElement("span");
      handle.className = "sc-binary-switch-handle";
      handle.setAttribute("aria-hidden", "true");
      button.append(handle);
    } else if (kind === "radio") {
      button.innerHTML = '<svg class="sc-binary-radio-motion" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><g class="sc-binary-radio-rings" opacity="0"><circle class="sc-binary-radio-ring sc-binary-radio-ring-outer" cx="22" cy="22" r="14.75"/><circle class="sc-binary-radio-ring sc-binary-radio-ring-inner" cx="22" cy="22" r="8.25"/><circle class="sc-binary-radio-core" cx="22" cy="22" r="3.75"/></g><g class="sc-binary-radio-spirals" opacity="0"><path class="sc-binary-radio-spiral sc-binary-radio-spiral-a" d=""/><path class="sc-binary-radio-spiral sc-binary-radio-spiral-b" d=""/></g><circle class="sc-binary-radio-solid" cx="22" cy="22" r="16.5" opacity="0"/></svg>';
      button.dataset.radioMotion = "build";
      button.dataset.radioDirection = "on";
      button.dataset.radioMotionRun = "0";
    } else {
      const mark = kind === "checkbox"
        ? '<path class="sc-binary-mark-check" pathLength="100" d="M 7 26 L 19 39 L 43 11"/>'
        : '<path class="sc-binary-mark-arm sc-binary-mark-arm-a" pathLength="100" d="M 10 10 L 40 40"/><path class="sc-binary-mark-arm sc-binary-mark-arm-b" pathLength="100" d="M 40 10 L 10 40"/>';
      button.innerHTML = '<svg class="sc-binary-mark" viewBox="0 0 50 50" aria-hidden="true" focusable="false">' + mark + '</svg>';
    }
    return button;
  }

  globalThis.StudioXCheckbox = Object.freeze({
    create({ label = "Select asset", checked = false, size = "supreme" } = {}) {
      const control = makeControl({ kind: "x-checkbox", skin: "solid", checked });
      control.dataset.size = size;
      control.setAttribute("aria-label", label);
      control.addEventListener("click", () => {
        const next = control.getAttribute("aria-checked") !== "true";
        control.classList.toggle("is-on", next);
        control.setAttribute("aria-checked", String(next));
        control.setAttribute("aria-pressed", String(next));
        control.dataset.state = next ? "on" : "off";
      });
      return control;
    }
  });

  // Canonical round/solid switch factory for compositions and other consumers.
  // Geometry, Pair A/Pair B colors, focus and disabled styling remain owned by
  // the Binary Controls family stylesheet.
  globalThis.StudioBinaryControls = Object.freeze({
    createSwitch({ id, label = "Switch", checked = false, size = "standard", disabled = false } = {}) {
      let on = Boolean(checked);
      const control = makeControl({ kind: "switch", shape: "round", skin: "solid", checked: on });
      control.dataset.size = size;
      control.dataset.state = on ? "on" : "off";
      if (id) control.id = id;
      control.setAttribute("aria-label", label);
      control.disabled = Boolean(disabled);

      const set = (next, emit) => {
        const value = Boolean(next);
        if (value === on) return;
        on = value;
        control.classList.toggle("is-on", on);
        control.setAttribute("aria-checked", String(on));
        control.setAttribute("aria-pressed", String(on));
        control.dataset.state = on ? "on" : "off";
        if (emit) {
          control.dispatchEvent(new CustomEvent("switchchange", {
            bubbles: true,
            detail: { checked: on, id: id || null }
          }));
        }
      };

      control.addEventListener("click", () => {
        if (!control.disabled) set(!on, true);
      });
      control.setChecked = (next) => set(next, false);
      control.getChecked = () => on;
      return control;
    }
  });

  function addRow(parent, component, controls) {
    const row = document.createElement("div");
    row.className = "sc-binary-matrix-row";
    row.dataset.component = component;
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", component.replaceAll("-", " "));
    controls.forEach(({ control }) => row.append(control));
    parent.append(row);
  }

  for (const shape of [{ id: "round" }, { id: "rect" }]) {
    const controls = SKINS.map(skin => ({
      control: makeControl({ kind: "switch", shape: shape.id, skin: skin.id, checked: shape.id === "rect" && skin.id === "solid" })
    }));
    addRow(matrix, shape.id, controls);
  }

  for (const choice of [
    { id: "radio" },
    { id: "checkbox" },
    { id: "x-checkbox" }
  ]) {
    const controls = SKINS.map(skin => ({
      control: makeControl({ kind: choice.id, skin: skin.id, checked: skin.id === "solid" })
    }));
    addRow(matrix, choice.id, controls);
  }

  section.addEventListener("click", event => {
    const button = event.target.closest("button.sc-binary-control");
    if (!button || button.disabled || !section.contains(button)) return;
    const next = button.getAttribute("aria-checked") !== "true";
    button.classList.toggle("is-on", next);
    button.setAttribute("aria-checked", String(next));
    button.setAttribute("aria-pressed", String(next));
    button.dataset.state = next ? "on" : "off";
    if (button.dataset.controlKind === "radio") animateRadioMotion(button, next);
  });

  host.append(section);
  section.querySelectorAll('button[data-control-kind="radio"]').forEach(initializeRadioMotion);
})();

(() => {
  "use strict";
  const focusHoldMs = 1500;
  const DEFAULT_MIN = 0;
  const DEFAULT_MAX = 99;
  const DEFAULT_STEP = 1;
  const HOLD_DELAY_MS = 350;
  const REPEAT_INTERVAL_MS = 100;

  function focusContract(root) {
    let timer = null;
    const clear = () => { if (timer !== null) window.clearTimeout(timer); timer = null; };
    const start = () => { clear(); root.dataset.vtInteractionFocus = "true"; };
    const end = () => { clear(); timer = window.setTimeout(() => { delete root.dataset.vtInteractionFocus; timer = null; }, focusHoldMs); };
    const pulse = () => { start(); end(); };
    root.addEventListener("pointerdown", start, true);
    root.addEventListener("pointerup", end, true);
    root.addEventListener("pointercancel", end, true);
    root.addEventListener("click", pulse, true);
    root.addEventListener("focusin", start);
    root.addEventListener("focusout", (event) => { if (!root.contains(event.relatedTarget)) end(); });
    root.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") pulse();
    });
    return { pulse, clear };
  }



  function createNumberControl({
    id, label = "Number value", value = 0, min = DEFAULT_MIN, max = DEFAULT_MAX,
    step = DEFAULT_STEP, precision, layout = "arrow", arrowSide = "double", resetLayout = null,
    resetValue, resetLabel = "Reset value", disabled = false, holdDelayMs = HOLD_DELAY_MS, repeatIntervalMs = REPEAT_INTERVAL_MS
  }) {
    min = Number.isFinite(Number(min)) ? Number(min) : DEFAULT_MIN;
    max = Number.isFinite(Number(max)) ? Number(max) : DEFAULT_MAX;
    if (max < min) [min, max] = [max, min];
    step = Math.abs(Number(step)) || DEFAULT_STEP;
    const decimals = precision === undefined ? Math.min(8, Math.max(
      (String(min).split(".")[1] || "").length,
      (String(max).split(".")[1] || "").length,
      (String(step).split(".")[1] || "").length
    )) : Math.max(0, Math.min(8, Number(precision) || 0));
    const factor = 10 ** decimals;
    const normalize = (next) => Math.round(Math.max(min, Math.min(max, Number(next) || 0)) * factor) / factor;
    let current = normalize(value);
    const baseline = normalize(resetValue === undefined ? value : resetValue);
    let resetButton = null;
    let repeatTimer = null;
    let repeatActive = false;
    let heldButton = null;
    let didRepeat = false;
    const root = document.createElement("div");
    root.className = "sc-number-control";
    root.dataset.layout = layout;
    root.dataset.arrowSide = arrowSide;
    root.dataset.controlId = id;
    root.dataset.value = String(current);
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    if (disabled) root.setAttribute("aria-disabled", "true");
    const face = document.createElement("output");
    face.className = "sc-number-face";
    face.setAttribute("aria-live", "polite");
    face.setAttribute("aria-atomic", "true");
    face.setAttribute("aria-valuemin", String(min));
    face.setAttribute("aria-valuemax", String(max));
    const paint = () => {
      const formatted = current.toFixed(decimals);
      face.textContent = formatted;
      face.value = formatted;
      face.setAttribute("aria-valuenow", String(current));
      face.title = formatted;
      root.dataset.value = String(current);
      face.dataset.motion = "rest";
      if (lowerButton) lowerButton.disabled = disabled || current <= min;
      if (upperButton) upperButton.disabled = disabled || current >= max;
      if (resetButton) resetButton.disabled = disabled || current === baseline;
    };
    const stepValue = (direction) => {
      if (disabled) return;
      const next = normalize(current + direction * step);
      if (next === current) return;
      const previous = current;
      current = next;
      paint();
      face.dataset.motion = direction > 0 ? "next" : "previous";
      root.dispatchEvent(new CustomEvent("numberchange", {
        bubbles: true, detail: { value: current, previousValue: previous, min, max, step }
      }));
    };
    const stopRepeat = () => {
      repeatActive = false;
      if (repeatTimer !== null) window.clearTimeout(repeatTimer);
      repeatTimer = null;
      if (heldButton) delete heldButton.dataset.pressHolding;
      heldButton = null;
    };
    const hold = (direction, button) => {
      stopRepeat();
      if (disabled || button.disabled) return;
      heldButton = button;
      didRepeat = false;
      button.dataset.pressHolding = "true";
      repeatActive = true;
      repeatTimer = window.setTimeout(function repeat() {
        if (!repeatActive) return;
        didRepeat = true;
        stepValue(direction);
        repeatTimer = window.setTimeout(repeat, repeatIntervalMs);
      }, holdDelayMs);
    };
    hold.stop = stopRepeat;
    let lowerButton;
    let upperButton;
    const focus = focusContract(root);
    const makeChevronRail = (position,directions) => window.StudioChevronButtons.createRail({
      side:position,directions,disabled,railClass:"sc-number-rail sc-word-rail sc-split-rail",railLabel:"Number adjustment controls",
      onStep:(delta,event)=>{
        if(didRepeat && event.detail>0){didRepeat=false;return;}
        didRepeat=false;stepValue(delta);
      },
      onButton:(button,_direction,delta)=>{
        button.addEventListener("pointerdown",()=>hold(delta,button));
        ["pointerup","pointerleave","pointercancel","lostpointercapture"].forEach(type=>button.addEventListener(type,hold.stop));
      }
    });
    // Canonical direction contracts: directions:["up","down"], directions:["left"], directions:["right"].
    const side = (position) => makeChevronRail(position,["up","down"]);
    const arrow = (position) => makeChevronRail(position,[position === "start" ? "left" : "right"]);
    if (resetLayout) {
      const layouts = {
        "double-reset-left": ["reset", "chevron-left", "value", "chevron-right"],
        "double-reset-right": ["chevron-left", "value", "chevron-right", "reset"],
        "side-reset-left-rail-first": ["reset", "chevron-up-down", "value"],
        "side-reset-left-value-first": ["reset", "value", "chevron-up-down"],
        "side-reset-right-rail-first": ["chevron-up-down", "value", "reset"],
        "side-reset-right-value-first": ["value", "chevron-up-down", "reset"]
      };
      const order = layouts[resetLayout];
      if (!order) throw new TypeError("Unknown number counter reset layout: " + resetLayout);
      root.classList.add("sc-number-reset-control");
      root.dataset.resetLayout = resetLayout;
      const leftRail = () => {
        const rail = arrow("start"); lowerButton = rail.querySelector("button"); return rail;
      };
      const rightRail = () => {
        const rail = arrow("end"); upperButton = rail.querySelector("button"); return rail;
      };
      const verticalRail = () => {
        const rail = side("start");
        const buttons = rail.querySelectorAll("button");
        upperButton = buttons[0]; lowerButton = buttons[1];
        return rail;
      };
      resetButton = window.StudioRailElements.createResetButton({
        label: resetLabel, disabled: disabled || current === baseline,
        className: "sc-number-reset-cell sc-rail-element sc-rail-element--reset",
        onActivate: () => root.reset()
      });
      resetButton.dataset.resetSection = "X";
      const sections = {
        reset: resetButton,
        "chevron-left": leftRail,
        "chevron-right": rightRail,
        "chevron-up-down": verticalRail,
        value: face
      };
      order.forEach((section) => {
        const create = sections[section];
        root.append(typeof create === "function" ? create() : create);
      });
    } else if (layout === "side") {
      const rail = side(arrowSide === "left" ? "start" : "end");
      upperButton = rail.querySelectorAll("button")[0];
      lowerButton = rail.querySelectorAll("button")[1];
      if (arrowSide === "left") root.append(rail, face);
      else root.append(face, rail);
    } else {
      if (arrowSide === "left" || arrowSide === "double") {
        const rail = arrow("start"); lowerButton = rail.querySelector("button"); root.append(rail);
      }
      root.append(face);
      if (arrowSide === "right" || arrowSide === "double") {
        const rail = arrow("end"); upperButton = rail.querySelector("button"); root.append(rail);
      }
    }
    root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") { event.preventDefault(); stepValue(-1); }
      if (event.key === "ArrowRight" || event.key === "ArrowUp") { event.preventDefault(); stepValue(1); }
      if (event.key === "Home") { event.preventDefault(); root.setValue(min); }
      if (event.key === "End") { event.preventDefault(); root.setValue(max); }
    });
    paint();
    root.setValue = (next) => {
      const numeric = Number(next);
      if (!Number.isFinite(numeric)) return false;
      current = normalize(numeric); paint(); return true;
    };
    root.getValue = () => current;
    root.resetValue = baseline;
    root.reset = () => {
      if (disabled || current === baseline) return false;
      stopRepeat();
      const previous = current;
      current = baseline;
      paint();
      face.dataset.motion = "reset";
      root.dispatchEvent(new CustomEvent("numberreset", { bubbles:true, detail:{ value:current, previousValue:previous, resetValue:baseline } }));
      root.dispatchEvent(new CustomEvent("numberchange", { bubbles:true, detail:{ value:current, previousValue:previous, min, max, step, reset:true } }));
      return true;
    };
    root.destroy = () => {
      stopRepeat();
      root.querySelectorAll("[data-press-holding]").forEach((button) => delete button.dataset.pressHolding);
      focus.clear();
    };
    return root;
  }

  function createResetNumberControl({ id, label = "Number value", value = 0, resetValue, min = DEFAULT_MIN, max = DEFAULT_MAX, step = DEFAULT_STEP, precision, layout = "double-reset-left", disabled = false, resetLabel = "Reset value" }) {
    const sideLayout = layout.startsWith("side-");
    return createNumberControl({
      id, label, value, resetValue, min, max, step, precision,
      layout: sideLayout ? "side" : "arrow",
      arrowSide: sideLayout ? "left" : "double",
      resetLayout: layout, disabled, resetLabel
    });
  }

  function doubleSideNumberCounter({ id, left, right, variant = "v1", rightAppearance = "primary", disabled = false }) {
    const root = document.createElement("div");
    root.className = "sc-double-number-counter sc-double-side-toggle";
    root.dataset.variant = variant;
    root.dataset.rightAppearance = rightAppearance;
    root.dataset.controlId = id;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", "Double Side Number Counter");
    if (disabled) root.setAttribute("aria-disabled", "true");
    const makeSide = (config, side) => {
      const wrap = document.createElement("div");
      wrap.className = "sc-double-side";
      wrap.append(createNumberControl({
        id:id+"-"+side, label:config.label || side+" number", value:config.value ?? 0,
        min:config.min ?? 0, max:config.max ?? 99, step:config.step ?? 1,
        precision:config.precision, layout:"side", arrowSide:side === "left" ? "left" : "right",
        disabled:disabled || config.disabled
      }));
      return wrap;
    };
    root.append(makeSide(left, "left"));
    if (variant !== "v2") {
      const divider = document.createElement("span");
      divider.className = "sc-double-divider";
      divider.setAttribute("aria-hidden", "true");
      root.append(divider);
    }
    root.append(makeSide(right, "right"));
    focusContract(root);
    return root;
  }

  function labeledDoubleSideNumberCounter({ id, left, right, centerLabel = "ITEMS:", centerSecondaryLabel = "SELECTED", disabled = false }) {
    const root = document.createElement("div");
    root.className = "sc-double-number-counter sc-double-side-toggle sc-labeled-double-side-toggle";
    root.dataset.controlId = id;
    root.dataset.variant = "v1";
    root.dataset.rightAppearance = "primary";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", "Labeled Double Side Number Counter");
    const makeSide = (config, side) => {
      const wrap = document.createElement("div");
      wrap.className = "sc-double-side";
      wrap.append(createNumberControl({
        id:id+"-"+side, label:config.label || side+" number", value:config.value ?? 0,
        min:config.min ?? 0, max:config.max ?? 99, step:config.step ?? 1,
        precision:config.precision, layout:"side", arrowSide:side === "left" ? "left" : "right",
        disabled:disabled || config.disabled
      }));
      return wrap;
    };
    const label = document.createElement("span");
    label.className = "sc-labeled-double-side-toggle__label";
    label.setAttribute("aria-hidden", "true");
    [centerLabel, centerSecondaryLabel].filter(Boolean).forEach((line) => {
      const span = document.createElement("span");
      span.className = "sc-labeled-double-side-toggle__label-line";
      span.textContent = line;
      label.append(span);
    });
    root.append(makeSide(left, "left"), label, makeSide(right, "right"));
    focusContract(root);
    return root;
  }

  window.StudioNumberControls = Object.freeze({ createNumberControl, createResetNumberControl, doubleSideNumberCounter, labeledDoubleSideNumberCounter });
  const host = document.querySelector("#direct-primitives");
  if (!host || document.querySelector("[data-primitive-family='number-controls']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-number-family";
  section.dataset.primitiveFamily = "number-controls";
  section.innerHTML = '<div class="sc-section-head"><h2>07 / Number controls</h2><p>VIEWTUBE NUMERIC-COUNTER FAMILY</p></div><p class="sc-number-intro">Numeric counterparts to the shared Word Toggle designs. All counters inherit the eight-tier sizing system, paired colors, square split rails, chevrons, focus treatment and motion contract. Reset Number Counter variants reuse the canonical reset rail and restore their configured baseline.</p><div class="sc-number-grid" data-number-grid></div>';
  const grid = section.querySelector("[data-number-grid]");
  const add = (label, control, wide = false) => {
    const heading = document.createElement("h3");
    heading.className = "sc-toggle-label";
    heading.textContent = label;
    if (wide) control.dataset.toggleWide = "true";
    grid.append(heading, control);
  };
  add("Left Side Number Counter", createNumberControl({ id:"left-side-number-counter", label:"Quantity", value:12, min:0, max:99, layout:"side", arrowSide:"left" }));
  add("Right Side Number Counter", createNumberControl({ id:"right-side-number-counter", label:"Quantity", value:24, min:0, max:99, layout:"side", arrowSide:"right" }));
  add("Arrow Number Counter", createNumberControl({ id:"arrow-number-counter", label:"Quantity", value:36, min:0, max:99, layout:"arrow", arrowSide:"double" }));
  add("Double Side Number Counter", doubleSideNumberCounter({
    id:"double-side-number-counter",
    left:{label:"Minimum quantity",value:4,min:0,max:50},
    right:{label:"Maximum quantity",value:24,min:0,max:100}
  }), true);
  add("Labeled Double Side Number Counter", labeledDoubleSideNumberCounter({
    id:"labeled-double-side-number-counter", centerLabel:"ITEMS:", centerSecondaryLabel:"SELECTED",
    left:{label:"Selected items",value:8,min:0,max:99},
    right:{label:"Total items",value:32,min:0,max:99}
  }), true);
  add("Double-Sided Counter · Reset Left", createResetNumberControl({ id:"double-reset-left", label:"Quantity", value:12, min:0, max:99, layout:"double-reset-left" }));
  add("Double-Sided Counter · Reset Right", createResetNumberControl({ id:"double-reset-right", label:"Quantity", value:24, min:0, max:99, layout:"double-reset-right" }));
  add("Side Counter · Reset Left · Rail Before Value", createResetNumberControl({ id:"side-reset-left-rail-first", label:"Quantity", value:36, min:0, max:99, layout:"side-reset-left-rail-first" }));
  add("Side Counter · Reset Left · Rail After Value", createResetNumberControl({ id:"side-reset-left-value-first", label:"Quantity", value:48, min:0, max:99, layout:"side-reset-left-value-first" }));
  add("Side Counter · Reset Right · Rail Before Value", createResetNumberControl({ id:"side-reset-right-rail-first", label:"Quantity", value:60, min:0, max:99, layout:"side-reset-right-rail-first" }));
  add("Side Counter · Reset Right · Rail After Value", createResetNumberControl({ id:"side-reset-right-value-first", label:"Quantity", value:72, min:0, max:99, layout:"side-reset-right-value-first" }));
  const note = document.createElement("p");
  note.className = "sc-toggle-footnote";
  note.textContent = "Counters support bounded numeric values, configurable step and precision, keyboard adjustment, Home/End bounds, disabled states and press-and-hold repeat.";
  section.append(note);
  host.append(section);
})();

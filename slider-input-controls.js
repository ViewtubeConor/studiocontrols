(() => {
  "use strict";

  const decimalsOf = value => (String(value).split(".")[1] || "").length;

  function resolveStudioSliderInputValue(raw, bounds) {
    const text = String(raw).trim().replace(",", ".");
    if (!text || text === "-" || text === "." || text === "-.") return null;
    const parsed = Number(text);
    if (!Number.isFinite(parsed) || !Number.isFinite(bounds.min) || !Number.isFinite(bounds.max) || bounds.min > bounds.max) return null;
    const step = Number.isFinite(bounds.step) && bounds.step > 0 ? bounds.step : 1;
    const precision = Math.min(12, Math.max(decimalsOf(step), decimalsOf(bounds.min)));
    const snapped = bounds.min + Math.round((parsed - bounds.min) / step) * step;
    return Math.min(bounds.max, Math.max(bounds.min, Number(snapped.toFixed(precision))));
  }

  function createStudioSliderInput({
    id, label = "Slider value", value = 50, min = 0, max = 99, step = 1,
    resetValue, disabled = false
  }) {
    const safeMin = Number.isFinite(Number(min)) ? Number(min) : 0;
    const safeMax = Number.isFinite(Number(max)) ? Math.max(safeMin, Number(max)) : 99;
    const safeStep = Number.isFinite(Number(step)) && Number(step) > 0 ? Number(step) : 1;
    const bounds = { min: safeMin, max: safeMax, step: safeStep };
    const initial = resolveStudioSliderInputValue(String(value), bounds) ?? safeMin;
    const initialReset = resetValue === undefined ? initial : resolveStudioSliderInputValue(String(resetValue), bounds) ?? initial;

    const root = document.createElement("div");
    root.className = "sc-slider-input";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtLibraryComponent = "StudioSliderInput";
    root.dataset.controlId = id;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);

    const slider = window.StudioSlider.create({
      id: id + "-slider", label, value: initial, min: safeMin, max: safeMax,
      step: safeStep, layout: "left-reset", resetValue: initialReset, disabled
    });
    slider.dataset.vtLibraryComponent = "StudioSliderInputSlider";
    const readout = slider.querySelector(".sc-slider-readout");
    const inputPrimitive = window.StudioInputPrimitive.create({
      id: id + "-value-input",
      label: label.replace(/\\s+value$/i, "") + " number input",
      value: initial,
      inputMode: "decimal",
      disabled
    });
    const field = inputPrimitive.field;
    const fieldShell = inputPrimitive.root;
    field.classList.add("sc-slider-input__field");
    field.type = "text";
    field.inputMode = "decimal";
    field.setAttribute("aria-describedby", id + "-slider-description");
    field.dataset.vtStudioFieldKind = "number";
    field.dataset.studioElement = "slider-value-input-readout";
    field.dataset.geometryException = "wide-readout-1-75";
    fieldShell.classList.add("sc-slider-readout", "sc-slider-input__field-shell");
    fieldShell.dataset.studioElement = "slider-value-input-shell";
    fieldShell.dataset.geometryException = "wide-readout-1-75";
    readout.replaceWith(fieldShell);

    const description = document.createElement("span");
    description.id = id + "-slider-description";
    description.className = "sc-visually-hidden";
    description.textContent = "Type a value, press Enter to apply, Escape to cancel, or use the arrow keys to step.";
    root.append(slider, description);

    let draft = null;
    let skipBlurCommit = false;
    const current = () => slider.getValue();
    const display = () => String(current());
    const syncField = () => {
      field.value = display();
      draft = null;
      root.dataset.value = display();
    };
    const commit = raw => {
      const next = resolveStudioSliderInputValue(raw, bounds);
      draft = null;
      if (next === null) {
        field.value = display();
        return false;
      }
      const previous = current();
      slider.setValue(next);
      syncField();
      if (next !== previous) root.dispatchEvent(new CustomEvent("sliderinputchange", {
        bubbles: true, detail: { value: next, previousValue: previous, min: safeMin, max: safeMax, step: safeStep }
      }));
      return true;
    };

    slider.addEventListener("sliderchange", syncField);
    field.addEventListener("focus", () => { skipBlurCommit = false; field.select(); });
    field.addEventListener("input", () => {
      if (/^-?\d*[.,]?\d*$/.test(field.value)) draft = field.value;
      else field.value = draft ?? display();
    });
    field.addEventListener("blur", () => {
      if (skipBlurCommit) { skipBlurCommit = false; return; }
      commit(field.value);
    });
    field.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        commit(field.value);
        field.blur();
      } else if (event.key === "Escape") {
        event.preventDefault();
        skipBlurCommit = true;
        syncField();
        field.blur();
      } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
        event.preventDefault();
        const typed = draft === null ? null : resolveStudioSliderInputValue(draft, bounds);
        const base = typed === null ? current() : typed;
        commit(String(base + (event.key === "ArrowUp" ? safeStep : -safeStep)));
      }
    });

    root.setValue = next => {
      const resolved = resolveStudioSliderInputValue(String(next), bounds);
      if (resolved === null || disabled) return false;
      const previous = current();
      slider.setValue(resolved);
      syncField();
      if (resolved !== previous) root.dispatchEvent(new CustomEvent("sliderinputchange", {
        bubbles: true, detail: { value: resolved, previousValue: previous, min: safeMin, max: safeMax, step: safeStep }
      }));
      return true;
    };
    root.getValue = current;
    root.destroy = () => slider.destroy?.();
    root.dataset.value = String(initial);
    return root;
  }

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='slider-input']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-slider-input-family";
  section.dataset.primitiveFamily = "slider-input";
  section.innerHTML = '<div class="sc-section-head"><h2>09 / Slider + Number Input</h2><p>UNIFIED STUDIO SLIDER INPUT</p></div><p class="sc-slider-intro">One shared value across the reset rail, divided up/down chevrons, slider track and directly editable number field. Typed values snap to the min-anchored step grid and clamp to the configured bounds.</p><div class="sc-slider-examples" data-slider-input-examples></div>';
  const examples = section.querySelector("[data-slider-input-examples]");
  const specimen = document.createElement("div");
  specimen.className = "sc-slider-specimen";
  const heading = document.createElement("h3");
  heading.className = "sc-toggle-label";
  heading.textContent = "Slider Input · Reset + Divided Chevrons";
  specimen.append(heading, createStudioSliderInput({
    id: "studio-slider-input-standard", label: "Adjustment value", value: 65,
    min: 0, max: 99, step: 1, resetValue: 50
  }));
  examples.append(specimen);
  host.append(section);

  window.StudioSliderInput = Object.freeze({
    create: createStudioSliderInput,
    resolveValue: resolveStudioSliderInputValue
  });
})();
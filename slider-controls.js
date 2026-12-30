(() => {
  "use strict";

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const precisionFor = (min, max, step, precision) => precision === undefined
    ? Math.min(8, Math.max(...[min, max, step].map(value => (String(value).split(".")[1] || "").length)))
    : Math.max(0, Math.min(8, Number(precision) || 0));


  function createSliderValueReadout(label = "Slider value") {
    const readout = document.createElement("output");
    readout.className = "sc-slider-readout";
    readout.setAttribute("aria-live", "off");
    readout.setAttribute("aria-label", label + " current value");
    readout.dataset.studioElement = "slider-value-readout";
    readout.dataset.geometryException = "wide-readout-1-75";
    return readout;
  }

  // Shared by Slider and StudioFillBar so the counter rail, hold-repeat
  // behavior, and numeric readout remain one canonical implementation.
  function createSliderValueRail({ side, disabled = false, min = 0, max = 100, step = 1, getValue, setValue }) {
    return window.StudioChevronButtons.createRail({
      side,
      directions: ["up", "down"],
      railLabel: "Slider value adjustment",
      sliderRail: true,
      disabled: direction => disabled || (direction === "up" ? getValue() >= max : getValue() <= min),
      onStep: (delta, _event, button) => {
        if (button._didRepeat) { button._didRepeat = false; return; }
        setValue(getValue() + delta * step);
      },
      onButton: (button, _direction, delta) => {
        const action = delta > 0 ? "increment" : "decrement";
        button.dataset.action = action;
        button.title = action === "increment" ? "Increase value" : "Decrease value";
        let holdDelay = null, repeatTimer = null;
        const stopHold = () => {
          if (holdDelay !== null) window.clearTimeout(holdDelay);
          if (repeatTimer !== null) window.clearInterval(repeatTimer);
          holdDelay = null; repeatTimer = null;
          button.dataset.pressHolding = "false";
        };
        button.stopHold = stopHold;
        button.addEventListener("pointerdown", () => {
          if (button.disabled) return;
          button._didRepeat = false;
          button.dataset.pressHolding = "true";
          holdDelay = window.setTimeout(() => {
            button._didRepeat = true;
            setValue(getValue() + delta * step);
            repeatTimer = window.setInterval(() => {
              const current = getValue();
              const atLimit = delta > 0 ? current >= max : current <= min;
              if (atLimit) { stopHold(); return; }
              setValue(current + delta * step);
            }, 100);
          }, 350);
        });
        ["pointerup", "pointerleave", "pointercancel", "lostpointercapture"].forEach(type => button.addEventListener(type, stopHold));
      }
    });
  }

  function createSliderValueSplit({
    layout = "left", value = 50, min = 0, max = 100, step = 1,
    precision = 0, label = "Progress", onChange = () => {}, disabled = false
  } = {}) {
    if (layout !== "left" && layout !== "right") {
      throw new TypeError("Slider value split layout must be left or right");
    }
    min = Number.isFinite(Number(min)) ? Number(min) : 0;
    max = Number.isFinite(Number(max)) ? Number(max) : 100;
    if (max < min) [min, max] = [max, min];
    step = Math.abs(Number(step)) || 1;
    const decimals = precisionFor(min, max, step, precision);
    const factor = 10 ** decimals;
    const normalize = next => {
      const numeric = Number(next);
      const safe = Number.isFinite(numeric) ? numeric : min;
      const stepped = min + Math.round((clamp(safe, min, max) - min) / step) * step;
      return Math.round(clamp(stepped, min, max) * factor) / factor;
    };
    let current = normalize(value);
    const readout = createSliderValueReadout(label);
    const paint = () => {
      const formatted = current.toFixed(decimals);
      readout.textContent = formatted;
      readout.value = formatted;
      readout.setAttribute("aria-valuemin", String(min));
      readout.setAttribute("aria-valuemax", String(max));
      readout.setAttribute("aria-valuenow", String(current));
      readout.title = formatted;
    };
    const setValue = next => {
      if (disabled || !Number.isFinite(Number(next))) return false;
      const previous = current;
      current = normalize(next);
      paint();
      if (current !== previous) onChange(current, previous);
      return true;
    };
    const rail = createSliderValueRail({
      side: layout === "left" ? "start" : "end",
      disabled,
      min,
      max,
      step,
      getValue: () => current,
      setValue
    });
    paint();
    return Object.freeze({
      layout,
      rail,
      readout,
      getValue: () => current,
      setValue
    });
  }

  function createStudioSlider({
    id, label = "Slider value", value = 50, min = 0, max = 100, step = 1,
    precision, layout = "left", disabled = false, resetValue: configuredResetValue
  }) {
    min = Number.isFinite(Number(min)) ? Number(min) : 0;
    max = Number.isFinite(Number(max)) ? Number(max) : 100;
    if (max < min) [min, max] = [max, min];
    step = Math.abs(Number(step)) || 1;
    const decimals = precisionFor(min, max, step, precision);
    const factor = 10 ** decimals;
    const normalize = next => {
      const numeric = Number(next);
      const safe = Number.isFinite(numeric) ? numeric : min;
      const stepped = min + Math.round((clamp(safe, min, max) - min) / step) * step;
      return Math.round(clamp(stepped, min, max) * factor) / factor;
    };
    let current = normalize(value);
    const resetValue = configuredResetValue === undefined ? current : normalize(configuredResetValue);
    let resetTimer = null;
    let resetAnimating = false;
    let focusTimer = null;

    const root = document.createElement("div");
    root.className = "sc-slider-control";
    root.dataset.layout = layout;
    root.dataset.vtStudioSplit = layout;
    root.dataset.vtStudioSlider = layout.endsWith("-reset")
      ? (layout === "left-reset" ? "split-left-reset" : "split-right-reset")
      : "split-" + layout;
    root.dataset.vtStudioControl = "true";
    root.dataset.controlId = id;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    if (disabled) root.setAttribute("aria-disabled", "true");

    const range = document.createElement("input");
    range.className = "sc-slider-range";
    range.type = "range";
    range.min = String(min);
    range.max = String(max);
    range.step = String(step);
    range.disabled = Boolean(disabled);
    range.setAttribute("aria-label", label);
    range.setAttribute("data-vt-studio-control", "true");

    const track = document.createElement("div");
    track.className = "sc-slider-track";
    track.dataset.vtStudioSplitField = "true";
    track.append(range);

    const readout = createSliderValueReadout(label);

    // Canonical reset source: StudioRailElements.createResetButton (same as number controls).
    const resetRail = document.createElement("span");
    resetRail.className = "sc-slider-reset-rail";
    const resetButton = window.StudioRailElements.createResetButton({
      label: "Reset " + label + " to its original setting",
      disabled: Boolean(disabled) || current === resetValue,
      className: "sc-rail-element sc-rail-element--reset"
    });
    const cancelResetAnimation = () => {
      if (resetTimer !== null) window.clearTimeout(resetTimer);
      resetTimer = null;
      resetAnimating = false;
      delete resetButton.dataset.spin;
    };
    resetButton.addEventListener("click", () => {
      if (resetButton.disabled) return;
      cancelResetAnimation();
      resetButton.dataset.spin = "true";
      const from = current;
      const distance = Math.abs(resetValue - from);
      const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
      if (distance <= safeStep) {
        setValue(resetValue, true, true);
        resetTimer = window.setTimeout(() => {
          resetTimer = null;
          delete resetButton.dataset.spin;
        }, 480);
        return;
      }
      const totalSteps = Math.max(1, Math.round(distance / safeStep));
      const duration = Math.min(2200, Math.max(460, 360 + totalSteps * 11));
      const direction = resetValue > from ? 1 : -1;
      const timeAt = index => {
        const progress = Math.min(1, Math.max(0, index / totalSteps));
        return (Math.acos(1 - 2 * progress) / Math.PI) * duration;
      };
      let index = 0;
      resetAnimating = true;
      const schedule = () => {
        if (!resetAnimating) return;
        const nextIndex = index + 1;
        const delay = Math.max(0, timeAt(nextIndex) - timeAt(index));
        resetTimer = window.setTimeout(() => {
          if (!resetAnimating) return;
          index = nextIndex;
          const next = index >= totalSteps ? resetValue : from + direction * safeStep * index;
          setValue(next, true, true);
          if (index >= totalSteps) {
            resetAnimating = false;
            resetTimer = null;
            delete resetButton.dataset.spin;
          } else schedule();
        }, delay);
      };
      schedule();
    });
    resetRail.append(resetButton);

    const focusStart = () => {
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      root.dataset.vtInteractionFocus = "true";
    };
    const focusEnd = () => {
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      focusTimer = window.setTimeout(() => {
        delete root.dataset.vtInteractionFocus;
        focusTimer = null;
      }, 1500);
    };
    root.addEventListener("focusin", focusStart);
    root.addEventListener("focusout", event => {
      if (!root.contains(event.relatedTarget)) focusEnd();
    });
    root.addEventListener("pointerdown", focusStart, true);
    root.addEventListener("pointerup", focusEnd, true);
    root.addEventListener("pointercancel", focusEnd, true);

    function setValue(next, emit = false, fromReset = false) {
      if (!fromReset && resetAnimating) cancelResetAnimation();
      const numeric = Number(next);
      if (!Number.isFinite(numeric) || disabled) return false;
      const previous = current;
      current = normalize(numeric);
      paint();
      if (emit && current !== previous) {
        root.dispatchEvent(new CustomEvent("sliderchange", {
          bubbles: true, detail: { value: current, previousValue: previous, min, max, step, layout }
        }));
      }
      return true;
    }

    // The canonical rail factory is also used by StudioFillBar.
    const makeRail = side => createSliderValueRail({
      side,
      disabled,
      min,
      max,
      step,
      getValue: () => current,
      setValue: next => setValue(next, true)
    });

    if (layout === "right") root.append(readout, track, makeRail("end"));
    else if (layout === "left-reset") root.append(resetRail, makeRail("start"), track, readout);
    else if (layout === "right-reset") root.append(readout, track, makeRail("end"), resetRail);
    else root.append(makeRail("start"), track, readout);

    function paint() {
      const formatted = current.toFixed(decimals);
      range.value = String(current);
      const sliderPercent = max === min ? 0 : ((current - min) / (max - min)) * 100;
      range.style.setProperty("--sc-slider-pct", sliderPercent + "%");
      range.setAttribute("aria-valuemin", String(min));
      range.setAttribute("aria-valuemax", String(max));
      range.setAttribute("aria-valuenow", String(current));
      range.setAttribute("aria-valuetext", formatted);
      readout.textContent = formatted;
      root.dataset.value = String(current);
      root.querySelectorAll('[data-action="decrement"]').forEach(button => { button.disabled = disabled || current <= min; });
      root.querySelectorAll('[data-action="increment"]').forEach(button => { button.disabled = disabled || current >= max; });
      resetButton.disabled = disabled || current === resetValue;
    }

    range.addEventListener("input", () => setValue(range.value, true));
    range.addEventListener("change", () => root.dispatchEvent(new CustomEvent("slidercommit", {
      bubbles: true, detail: { value: current, min, max, step, layout }
    })));
    range.addEventListener("pointerdown", focusStart);
    range.addEventListener("pointerup", focusEnd);
    root.addEventListener("click", () => {
      focusStart();
      focusEnd();
    }, true);
    root.setValue = next => setValue(next, false);
    root.getValue = () => current;
    root.destroy = () => {
      cancelResetAnimation();
      if (focusTimer !== null) window.clearTimeout(focusTimer);
      root.querySelectorAll("[data-press-holding]").forEach(button => { if (button.stopHold) button.stopHold(); });
      delete root.dataset.vtInteractionFocus;
    };
    paint();
    return root;
  }

  window.StudioSlider = Object.freeze({ create: createStudioSlider });
  window.StudioSlider = Object.freeze({ ...window.StudioSlider, createValueSplit: createSliderValueSplit });

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='sliders']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-slider-family";
  section.dataset.primitiveFamily = "sliders";
  section.innerHTML = '<div class="sc-section-head"><h2>08 / Sliders</h2><p>UNIFIED STUDIO SLIDER FAMILY</p></div><p class="sc-slider-intro">Split Left and Split Right both include the counter rail, range track and value readout. Reset variants add the original-value reset cell from the shared StudioRailElements factory.</p><div class="sc-slider-examples" data-slider-examples></div><p class="sc-slider-footnote">All designs use the same track, handle, counter-chevron and value-cell geometry. Only the left/right arrangement and optional reset cell differ.</p>';
  const examples = section.querySelector("[data-slider-examples]");
  const specimens = [
    ["Slider Split Left", "left", { value: 65, min: 0, max: 99, step: 1, precision: 0 }],
    ["Slider Split Right", "right", { value: 65, min: 0, max: 99, step: 1, precision: 0 }],
    ["Slider Split Left Reset", "left-reset", { value: 65, min: 0, max: 99, step: 1, precision: 0 }],
    ["Slider Split Right Reset", "right-reset", { value: 65, min: 0, max: 99, step: 1, precision: 0 }]
  ];
  specimens.forEach(([title, layout, config], index) => {
    const specimen = document.createElement("div");
    specimen.className = "sc-slider-specimen";
    const heading = document.createElement("h3");
    heading.className = "sc-toggle-label";
    heading.textContent = title;
    specimen.append(heading, createStudioSlider({ id: "studio-slider-" + index, label: title, layout, ...config }));
    examples.append(specimen);
  });
  host.append(section);
})();

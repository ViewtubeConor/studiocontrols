(() => {
  "use strict";

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const precisionFor = (min, max, step, precision) => precision === undefined
    ? Math.min(8, Math.max(...[min, max, step].map(value => (String(value).split(".")[1] || "").length)))
    : Math.max(0, Math.min(8, Number(precision) || 0));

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
    root.dataset.vtStudioSlider = layout === "left-reset" ? "split-left-reset" : "split-" + layout;
    root.dataset.vtStudioControl = "true";
    root.dataset.controlId = id;
    root.dataset.size = "standard";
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

    const readout = document.createElement("output");
    readout.className = "sc-slider-readout";
    readout.setAttribute("aria-live", "off");
    readout.setAttribute("aria-label", label + " current value");

    const resetRail = document.createElement("span");
    resetRail.className = "sc-slider-reset-rail";
    resetRail.dataset.size = "standard";
    const resetButton = document.createElement("button");
    resetButton.type = "button";
    resetButton.className = "vt-studio-side-counter__reset";
    resetButton.setAttribute("aria-label", "Reset " + label + " to its original setting");
    resetButton.title = "Reset " + label + " to its original setting";
    resetButton.setAttribute("data-vt-studio-counter-reset", "true");
    resetButton.dataset.size = "standard";
    resetButton.disabled = Boolean(disabled) || current === resetValue;
    resetButton.innerHTML = '<span class="vt-studio-side-counter__reset-icon" aria-hidden="true"><svg class="lucide lucide-refresh-cw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg></span>';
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

    const makeRail = side => {
      const rail = document.createElement("span");
      rail.className = "sc-word-rail sc-split-rail";
      rail.dataset.sliderRail = side;
      rail.dataset.rail = side;
      rail.dataset.size = "standard";
      rail.setAttribute("aria-label", side === "start" ? "Adjust value" : "Adjust value");

      const makeButton = (action, direction, labelText) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "sc-side-action";
        button.dataset.action = action;
        button.dataset.direction = direction;
        button.setAttribute("aria-label", labelText);
        button.title = labelText;
        button.disabled = Boolean(disabled) || (action === "increment" ? current >= max : current <= min);
        const path = direction === "up" ? "m18 15-6-6-6 6" : "m6 9 6 6 6-6";
        button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';

        let holdDelay = null;
        let repeatTimer = null;
        let didRepeat = false;
        const stopHold = () => {
          if (holdDelay !== null) window.clearTimeout(holdDelay);
          if (repeatTimer !== null) window.clearInterval(repeatTimer);
          holdDelay = null;
          repeatTimer = null;
          button.dataset.pressHolding = "false";
        };
        button.stopHold = stopHold;
        button.addEventListener("pointerdown", () => {
          if (button.disabled) return;
          didRepeat = false;
          button.dataset.pressHolding = "true";
          holdDelay = window.setTimeout(() => {
            didRepeat = true;
            setValue(current + (action === "increment" ? step : -step), true);
            repeatTimer = window.setInterval(() => {
              const atLimit = action === "increment" ? current >= max : current <= min;
              if (atLimit) { stopHold(); return; }
              setValue(current + (action === "increment" ? step : -step), true);
            }, 100);
          }, 350);
        });
        ["pointerup", "pointerleave", "pointercancel", "lostpointercapture"].forEach(type => button.addEventListener(type, stopHold));
        button.addEventListener("click", () => {
          if (didRepeat) { didRepeat = false; return; }
          setValue(current + (action === "increment" ? step : -step), true);
        });
        return button;
      };

      rail.append(
        makeButton("increment", "up", "Increase value"),
        makeButton("decrement", "down", "Decrease value")
      );
      return rail;
    };

    if (layout === "right") root.append(readout, track, makeRail("end"));
    else if (layout === "left-reset") root.append(resetRail, makeRail("start"), track, readout);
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
  // Mount after app.js has rendered #direct-primitives, since render() replaces its contents.
  document.addEventListener("DOMContentLoaded", () => {
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='sliders']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-slider-family";
  section.dataset.primitiveFamily = "sliders";
  section.innerHTML = '<div class="sc-section-head"><h2>08 / Sliders</h2><p>UNIFIED STUDIO SLIDER FAMILY</p></div><p class="sc-slider-intro">Split Left and Split Right both include the counter rail, range track and value readout. Split Right mirrors the complete Split Left composition; Split Left Reset adds the original-value reset cell.</p><div class="sc-slider-examples" data-slider-examples></div><p class="sc-slider-footnote">All three designs use the same track, handle, counter-chevron and value-cell geometry. Only the left/right arrangement and optional reset cell differ.</p>';
  const examples = section.querySelector("[data-slider-examples]");
  const specimens = [
    ["Slider Split Left", "left", { value: 65, min: 0, max: 99, step: 1, precision: 0 }],
    ["Slider Split Right", "right", { value: 65, min: 0, max: 99, step: 1, precision: 0 }],
    ["Slider Split Left Reset", "left-reset", { value: 65, min: 0, max: 99, step: 1, precision: 0 }]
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
  });
})();

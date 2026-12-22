(() => {
  "use strict";

  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const precisionFor = (min, max, step, precision) => precision === undefined
    ? Math.min(8, Math.max(...[min, max, step].map(value => (String(value).split(".")[1] || "").length)))
    : Math.max(0, Math.min(8, Number(precision) || 0));

  function createStudioSlider({
    id, label = "Slider value", value = 50, min = 0, max = 100, step = 1,
    precision, layout = "left", disabled = false, showValue = true
  }) {
    min = Number.isFinite(Number(min)) ? Number(min) : 0;
    max = Number.isFinite(Number(max)) ? Number(max) : 100;
    if (max < min) [min, max] = [max, min];
    step = Math.abs(Number(step)) || 1;
    const decimals = precisionFor(min, max, step, precision);
    const factor = 10 ** decimals;
    const normalize = next => { const numeric = Number(next); const safe = Number.isFinite(numeric) ? numeric : min; const stepped = min + Math.round((clamp(safe, min, max) - min) / step) * step; return Math.round(clamp(stepped, min, max) * factor) / factor; };
    let current = normalize(value);

    const root = document.createElement("div");
    root.className = "sc-slider-control";
    root.dataset.layout = layout;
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
    range.setAttribute("data-size", "standard");

    const valueFace = document.createElement("output");
    valueFace.className = "sc-slider-value";
    valueFace.setAttribute("aria-live", "off");
    valueFace.setAttribute("aria-label", label + " current value");
    valueFace.hidden = !showValue;

    const track = document.createElement("div");
    track.className = "sc-slider-track";
    track.append(range);
    if (showValue) track.append(valueFace);

    const makeButton = (action, text, labelText) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sc-slider-step";
      button.dataset.action = action;
      button.setAttribute("aria-label", labelText);
      button.textContent = text;
      button.disabled = Boolean(disabled);
      button.addEventListener("click", () => setValue(current + (action === "increment" ? step : -step)));
      return button;
    };
    const makeRail = (side, actions) => {
      const rail = document.createElement("span");
      rail.className = "sc-slider-rail sc-split-rail";
      rail.dataset.sliderRail = side;
      rail.setAttribute("aria-label", side === "start" ? "Decrease and increase controls" : "Increase and decrease controls");
      actions.forEach(action => rail.append(makeButton(
        action, action === "decrement" ? "−" : "+",
        action === "decrement" ? "Decrease value" : "Increase value"
      )));
      return rail;
    };

    if (layout === "left") root.append(makeRail("start", ["decrement", "increment"]), track);
    else if (layout === "right") root.append(track, makeRail("end", ["decrement", "increment"]));
    else root.append(makeRail("start", ["decrement"]), track, makeRail("end", ["increment"]));

    function paint() {
      const formatted = current.toFixed(decimals);
      range.value = String(current);
      range.setAttribute("aria-valuenow", String(current));
      range.setAttribute("aria-valuetext", formatted);
      valueFace.textContent = formatted;
      root.dataset.value = String(current);
      const progress = max === min ? 0 : ((current - min) / (max - min)) * 100;
      root.style.setProperty("--sc-slider-progress", progress + "%");
      root.querySelectorAll('[data-action="decrement"]').forEach(button => { button.disabled = disabled || current <= min; });
      root.querySelectorAll('[data-action="increment"]').forEach(button => { button.disabled = disabled || current >= max; });
    }

    function setValue(next, emit = false) {
      const numeric = Number(next);
      if (!Number.isFinite(numeric) || disabled) return false;
      const previous = current;
      current = normalize(numeric);
      paint();
      if (emit && current !== previous) root.dispatchEvent(new CustomEvent("sliderchange", {
        bubbles: true, detail: { value: current, previousValue: previous, min, max, step, layout }
      }));
      return true;
    }

    range.addEventListener("input", () => setValue(range.value, true));
    range.addEventListener("change", () => root.dispatchEvent(new CustomEvent("slidercommit", {
      bubbles: true, detail: { value: current, min, max, step, layout }
    })));
    root.setValue = next => setValue(next, false);
    root.getValue = () => current;
    root.destroy = () => {};
    range.setAttribute("aria-valuemin", String(min));
    range.setAttribute("aria-valuemax", String(max));
    paint();
    return root;
  }

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='sliders']")) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-slider-family";
  section.dataset.primitiveFamily = "sliders";
  section.innerHTML = '<div class="sc-section-head"><h2>08 / Sliders</h2><p>UNIFIED STUDIO SLIDER FAMILY</p></div><p class="sc-slider-intro">One shared slider primitive with mirrored split layouts, consistent value formatting, step controls, keyboard range input and global size/color inheritance.</p><div class="sc-slider-examples" data-slider-examples></div><p class="sc-slider-footnote">All three layouts share the same range track, thumb, value output, min/max/step rules, focus treatment, disabled behavior and five global size tiers.</p>';
  const examples = section.querySelector("[data-slider-examples]");
  const specimens = [
    ["Slider Split Left", "left", { value: 42, min: 0, max: 100, step: 1 }],
    ["Slider Split Right", "right", { value: 68, min: 0, max: 100, step: 1 }],
    ["Slider Double Split", "double", { value: 0.65, min: 0, max: 1, step: 0.01, precision: 2 }]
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
  window.StudioSlider = Object.freeze({ create: createStudioSlider });
})();

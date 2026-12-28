(() => {
  "use strict";

  const PATHS = Object.freeze({
    left:"m15 18-6-6 6-6", right:"m9 18 6-6-6-6",
    up:"m18 15-6-6-6 6", down:"m6 9 6 6 6-6"
  });
  const DELTAS = Object.freeze({ left:-1, down:-1, right:1, up:1 });
  const LABELS = Object.freeze({ left:"Previous", down:"Decrease", right:"Next", up:"Increase" });
  const RESET_PATHS = [
    "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
    "M21 3v5h-5",
    "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
    "M8 16H3v5"
  ];

  const svg = (path, className = "") =>
    '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';

  const chevronSvg = (direction, className = "sc-rail-element__glyph sc-chevron") =>
    svg(PATHS[direction], className);

  function activatePop(button, key, duration) {
    button.dataset[key] = "true";
    const timerKey = "_" + key + "Timer";
    if (button[timerKey] !== undefined) window.clearTimeout(button[timerKey]);
    button[timerKey] = window.setTimeout(() => {
      delete button.dataset[key];
      button[timerKey] = undefined;
    }, duration);
  }

  function createChevronRail({
    side="start", directions=["up","down"], onStep=()=>{}, disabled=false,
    buttonClass, labels={}, onButton, railClass="sc-word-rail sc-split-rail",
    railLabel="Chevron controls", size, sliderRail=false
  }={}) {
    const orientation = directions.length === 1
      ? "single"
      : directions.length > 1 && directions.every(direction => direction === "left" || direction === "right")
        ? "horizontal" : "vertical";
    const rail = document.createElement("span");
    rail.className = "sc-chevron-button-rail " + railClass;
    rail.dataset.rail = side;
    rail.dataset.orientation = orientation;
    rail.dataset.railElement = "chevron";
    if (size) rail.dataset.size = size;
    if (sliderRail) rail.dataset.sliderRail = side;
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", railLabel);

    directions.forEach(direction => {
      if (!PATHS[direction]) throw new TypeError("Unsupported chevron direction: " + direction);
      const delta = DELTAS[direction];
      const button = document.createElement("button");
      button.type = "button";
      button.className = buttonClass || (orientation === "vertical" || orientation === "single" ? "sc-side-action" : "sc-value-arrow");
      button.dataset.direction = direction;
      button.dataset.chevronButton = "true";
      button.dataset.railElement = "chevron-action";
      button.setAttribute("aria-label", labels[direction] || (LABELS[direction] + " value"));
      button.disabled = typeof disabled === "function" ? Boolean(disabled(direction, delta)) : Boolean(disabled);
      button.innerHTML = svg(PATHS[direction]);
      button.addEventListener("click", event => {
        activatePop(button, "chevronPop", 260);
        onStep(delta, event, button, direction);
      });
      onButton?.(button, direction, delta);
      rail.append(button);
    });
    return rail;
  }

  function createDirectionalButton({
    direction="right", label, disabled=false, onStep=()=>{}, className
  }={}) {
    if (direction !== "left" && direction !== "right") throw new TypeError("Directional buttons support left or right");
    const rail = createChevronRail({
      side: direction === "left" ? "start" : "end",
      directions: [direction],
      disabled,
      labels: label ? { [direction]: label } : {},
      railLabel: label || ((direction === "left" ? "Previous" : "Next") + " value"),
      onStep
    });
    if (className) rail.classList.add(className);
    rail.dataset.railElement = direction === "left" ? "left-button" : "right-button";
    return rail;
  }

  function iconRailMarkup({ iconMarkup, side="end", extra="", kind="icon" }={}) {
    if (typeof iconMarkup !== "string" || !iconMarkup) throw new TypeError("iconMarkup is required");
    const elementKind = kind === "disclosure" ? "disclosure" : "icon";
    return '<span class="sc-rail sc-split-rail sc-rail-element sc-rail-element--' + elementKind + '" data-vt-studio-split-rail data-vt-split-icon-section data-rail="' + side + '" data-rail-element="' + elementKind + '" aria-hidden="true" ' + extra + '>' + iconMarkup + '</span>';
  }

  function disclosureRailMarkup({ side="end", extra='data-chevron-rail="true"' }={}) {
    return iconRailMarkup({
      kind: "disclosure",
      side,
      extra,
      iconMarkup: chevronSvg("down", "sc-icon sc-chevron sc-rail-element__glyph")
    });
  }

  function iconButtonRailMarkup({ iconMarkup, side="end", label="Icon action", extra="", disabled=false }={}) {
    if (typeof iconMarkup !== "string" || !iconMarkup) throw new TypeError("iconMarkup is required");
    return '<button class="sc-rail sc-split-rail sc-rail-element sc-rail-element--icon-button" type="button" data-vt-studio-split-rail data-vt-split-icon-section data-rail="' + side + '"' + (extra ? " " + extra : "") + ' data-rail-element="icon-button" aria-label="' + label + '"' + (disabled ? " disabled" : "") + ">" + iconMarkup + "</button>";
  }

  function createDisclosureButton({ label="Expand", expanded=false, disabled=false, className="sc-rail-element sc-rail-element--disclosure-button", onActivate }={}) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "disclosure";
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-expanded", String(Boolean(expanded)));
    button.disabled = Boolean(disabled);
    button.innerHTML = chevronSvg("down");
    if (onActivate) button.addEventListener("click", event => onActivate(event, button));
    return button;
  }

  function createResetButton({ label="Reset value", disabled=false, className="vt-studio-side-counter__reset sc-rail-element sc-rail-element--reset", onActivate }={}) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "reset";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.setAttribute("data-vt-studio-counter-reset", "true");
    button.disabled = Boolean(disabled);
    button.innerHTML = '<span class="vt-studio-side-counter__reset-icon sc-rail-element__reset-icon" aria-hidden="true">' +
      '<svg class="lucide lucide-refresh-cw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" focusable="false">' +
      RESET_PATHS.map(path => '<path d="' + path + '"/>').join("") + '</svg></span>';
    if (onActivate) button.addEventListener("click", event => onActivate(event, button));
    return button;
  }

  function createIconButton({ label="Icon action", iconMarkup="", disabled=false, className="sc-rail-element sc-rail-element--icon-button", onActivate }={}) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "icon-button";
    button.setAttribute("aria-label", label);
    button.disabled = Boolean(disabled);
    button.innerHTML = iconMarkup;
    if (onActivate) button.addEventListener("click", event => onActivate(event, button));
    return button;
  }

  globalThis.StudioRailElements = Object.freeze({
    createChevronRail, createDirectionalButton, iconRailMarkup, disclosureRailMarkup,
    iconButtonRailMarkup, createDisclosureButton, createResetButton, createIconButton
  });
})();

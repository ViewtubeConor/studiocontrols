(() => {
  "use strict";

  const PATHS = Object.freeze({
    left:"m15 18-6-6 6-6", right:"m9 18 6-6-6-6",
    up:"m18 15-6-6-6 6", down:"m6 9 6 6 6-6"
  });
  const DOUBLE_PATHS = Object.freeze({
    left: ["m18 18-6-6 6-6", "M10 18 4 12l6-6"],
    right: ["m6 18 6-6-6-6", "M14 18l6-6-6-6"]
  });
  const DELTAS = Object.freeze({ left:-1, down:-1, right:1, up:1 });
  const LABELS = Object.freeze({ left:"Previous", down:"Decrease", right:"Next", up:"Increase" });
  const RESET_PATHS = [
    "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",
    "M21 3v5h-5",
    "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",
    "M8 16H3v5"
  ];
  const X_PATHS = ["M18 6 6 18", "m6 6 12 12"];
  const POP_MS = 220;
  const RESET_SPIN_MS = 480;
  const X_FLASH_MS = 900;

  function chevronSvg(direction, className = "sc-rail-chevron__glyph", { stacked = false } = {}) {
    if (!PATHS[direction]) throw new TypeError("Unsupported chevron direction: " + direction);
    const stroke = stacked
      ? "var(--sc-rail-chevron-stacked-stroke)"
      : "var(--sc-rail-chevron-stroke)";
    return '<svg class="' + className + '" data-chevron-direction="' + direction + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + stroke + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="' + PATHS[direction] + '"/></svg>';
  }

  function doubleChevronSvg(direction, className = "sc-double-chevron__glyph") {
    if (!DOUBLE_PATHS[direction]) throw new TypeError("Unsupported double-chevron direction: " + direction);
    const paths = DOUBLE_PATHS[direction].map(path => '<path d="' + path + '"/>').join("");
    return '<svg class="' + className + '" data-double-chevron-direction="' + direction + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-rail-chevron-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }

  function xSvg(className = "sc-rail-x__glyph") {
    const paths = X_PATHS.map(path => '<path d="' + path + '"/>').join("");
    return '<svg class="' + className + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-rail-chevron-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths + '</svg>';
  }

  function createDoubleChevronButton({
    direction="left", label, disabled=false,
    className="sc-rail-element--double-chevron sc-rail-chevron sc-rail-chevron--full sc-value-arrow sc-rail-chevron--double",
    onActivate
  }={}) {
    if (!DOUBLE_PATHS[direction]) throw new TypeError("Unsupported double-chevron direction: " + direction);
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "chevron-action";
    button.dataset.direction = direction;
    button.dataset.chevronButton = "true";
    button.dataset.chevronStack = "full";
    button.dataset.chevronVariant = "double";
    button.setAttribute("aria-label", label || (direction === "left" ? "First page" : "Last page"));
    button.disabled = Boolean(disabled);
    button.innerHTML = doubleChevronSvg(direction);
    button.addEventListener("pointerdown", () => {
      if (!button.disabled) popChevron(button);
    });
    if (onActivate) button.addEventListener("click", event => {
      if (!button.disabled) onActivate(event, button, direction);
    });
    return button;
  }

  function createDoubleChevronRail({
    direction="left", label, disabled=false, railLabel, onActivate,
    railClass="sc-word-rail sc-split-rail"
  }={}) {
    if (!DOUBLE_PATHS[direction]) throw new TypeError("Unsupported double-chevron direction: " + direction);
    const rail = document.createElement("span");
    rail.className = "sc-chevron-button-rail " + railClass;
    rail.dataset.rail = "start";
    rail.dataset.orientation = "single";
    rail.dataset.railElement = "chevron";
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", railLabel || label || (direction === "left" ? "First page" : "Last page"));
    rail.append(createDoubleChevronButton({ direction, label, disabled, onActivate }));
    return rail;
  }

  function popChevron(button) {
    button.dataset.chevronPop = "true";
    if (button._chevronPopTimer !== undefined) window.clearTimeout(button._chevronPopTimer);
    button._chevronPopTimer = window.setTimeout(() => {
      delete button.dataset.chevronPop;
      button._chevronPopTimer = undefined;
    }, POP_MS);
  }

  function plusMinusRailMarkup({ side="start", action="decrease", label, extra="" }={}) {
    if (action !== "increase" && action !== "decrease") throw new TypeError("Plus/minus rail action must be increase or decrease.");
    const sign = action === "increase"
      ? '<path d="M12 5v14M5 12h14"/>'
      : '<path d="M5 12h14"/>';
    const accessibleLabel = label || (action === "increase" ? "Add filled cell" : "Remove filled cell");
    return '<span class="sc-rail sc-split-rail sc-rail-element sc-rail-element--icon" data-rail="' + side + '" data-rail-element="plus-minus">' +
      '<button type="button" class="sc-rail-chevron sc-rail-chevron--full sc-value-arrow sc-rail-element--plus-minus" data-chevron-button="true" data-chevron-stack="full" data-divided-step="' + (action === "increase" ? "1" : "-1") + '" aria-label="' + accessibleLabel.replace(/[&<>"]/g, character => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[character])) + '" ' + extra + '>' +
      '<svg class="sc-rail-chevron__glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-rail-chevron-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + sign + '</svg></button></span>';
  }

  function createChevronRail({
    side="start", directions=["up","down"], onStep=()=>{}, disabled=false,
    labels={}, onButton, railClass="sc-word-rail sc-split-rail",
    railLabel="Chevron controls", size, sliderRail=false
  }={}) {
    const orientation = directions.length === 1
      ? "single"
      : directions.length > 1 && directions.every(direction => direction === "left" || direction === "right")
        ? "horizontal" : "vertical";
    const stacked = orientation === "vertical";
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
      button.className = "sc-rail-chevron " + (stacked ? "sc-rail-chevron--stacked sc-side-action" : "sc-rail-chevron--full sc-value-arrow");
      button.dataset.direction = direction;
      button.dataset.chevronButton = "true";
      button.dataset.chevronStack = stacked ? "stacked" : "full";
      button.dataset.railElement = "chevron-action";
      button.setAttribute("aria-label", labels[direction] || (LABELS[direction] + " value"));
      button.disabled = typeof disabled === "function" ? Boolean(disabled(direction, delta)) : Boolean(disabled);
      button.innerHTML = chevronSvg(direction, "sc-rail-chevron__glyph", { stacked });
      button.addEventListener("pointerdown", () => {
        if (!button.disabled) popChevron(button);
      });
      button.addEventListener("click", event => {
        onStep(delta, event, button, direction);
      });
      onButton?.(button, direction, delta);
      rail.append(button);
    });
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
      iconMarkup: chevronSvg("down", "sc-rail-element__glyph sc-chevron sc-rail-chevron__glyph"),
      side,
      extra
    });
  }

  function createDisclosureButton({ label="Expand", expanded=false, disabled=false, className="sc-rail-element sc-rail-element--disclosure-button", onActivate }={}) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "disclosure";
    button.setAttribute("aria-label", label);
    button.setAttribute("aria-expanded", String(Boolean(expanded)));
    button.disabled = Boolean(disabled);
    button.innerHTML = chevronSvg("down", "sc-rail-element__glyph sc-chevron sc-rail-chevron__glyph");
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
      '<svg class="lucide lucide-refresh-cw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-reset-icon-stroke, calc(var(--sc-icon-stroke) * 1.325))" stroke-linecap="round" stroke-linejoin="round" focusable="false">' +
      RESET_PATHS.map(path => '<path d="' + path + '"/>').join("") + '</svg></span>';
    button.addEventListener("click", event => {
      if (button.disabled) return;
      button.dataset.spin = "true";
      if (button._spinTimer !== undefined) window.clearTimeout(button._spinTimer);
      button._spinTimer = window.setTimeout(() => {
        delete button.dataset.spin;
        button._spinTimer = undefined;
      }, RESET_SPIN_MS);
      onActivate?.(event, button);
    });
    return button;
  }

  function createXButton({ label="Close", disabled=false, className="sc-rail-element sc-rail-element--x", onActivate }={}) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "x";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.disabled = Boolean(disabled);
    button.innerHTML = '<span class="sc-rail-element__x-icon" aria-hidden="true">' + xSvg() + '</span>';
    button.addEventListener("click", event => {
      if (button.disabled) return;
      button.dataset.flashNegative = "true";
      if (button._flashTimer !== undefined) window.clearTimeout(button._flashTimer);
      button._flashTimer = window.setTimeout(() => {
        delete button.dataset.flashNegative;
        button._flashTimer = undefined;
      }, X_FLASH_MS);
      onActivate?.(event, button);
    });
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

  function createDownloadButton({
    label="Download", disabled=false, onActivate,
    className="sc-rail-element sc-rail-element--icon-button sc-rail-element--download"
  }={}) {
    let animationTimer;
    let completedArrowAnimations = 0;
    const iconMarkup = '<svg class="sc-rail-download__glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>' +
      '<path data-download-arrow d="m7 10 5 5 5-5"/><path data-download-arrow d="M12 15V3"/>' +
      '</svg>';
    const button = createIconButton({
      label, disabled, className, iconMarkup,
      onActivate: (event, control) => {
        if (animationTimer !== undefined) window.clearTimeout(animationTimer);
        completedArrowAnimations = 0;
        control.dataset.animating = "false";
        void control.offsetWidth;
        control.dataset.animating = "true";
        animationTimer = window.setTimeout(() => finishAnimation(control), 4500);
        onActivate?.(event, control);
      }
    });
    const finishAnimation = control => {
      if (animationTimer !== undefined) window.clearTimeout(animationTimer);
      animationTimer = undefined;
      completedArrowAnimations = 0;
      delete control.dataset.animating;
    };
    const arrowCount = button.querySelectorAll("[data-download-arrow]").length;
    button.addEventListener("animationend", event => {
      if (event.animationName !== "sc-download-arrow-cycle" ||
          !button.dataset.animating ||
          !event.target.matches?.("[data-download-arrow]")) return;
      completedArrowAnimations += 1;
      if (completedArrowAnimations >= arrowCount) finishAnimation(button);
    });
    button.dataset.railElement = "download";
    return button;
  }

  function createToolboxTransformButton({
    expanded=false, spinning=false, label="Toggle toolbox expansion", disabled=false,
    onChange=()=>{}, className="sc-rail-element sc-rail-element--icon-button sc-rail-element--toolbox-transform"
  }={}) {
    let current = Boolean(expanded);
    const button = document.createElement("button");
    button.type = "button";
    button.className = className;
    button.dataset.railElement = "toolbox-transform";
    if (spinning) button.dataset.spinning = "true";
    button.setAttribute("aria-label", label);
    button.disabled = Boolean(disabled);
    const outward = "M15 15 21 21M15 9l6-6M21 16v5h-5M21 8V3h-5M3 16v5h5M3 21l6-6M3 8V3h5M9 9 3 3";
    const inward = "m15 15 6 6m-6-6v4.8m0-4.8h4.8M9 19.8V15H4.2M9 15l-6 6M15 4.2V9h4.8M15 9l6-6M9 4.2V9H4.2M9 9 3 3";
    const svg = (kind, path) => '<svg class="sc-toolbox-transform-icon sc-toolbox-transform-icon--' + kind + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';
    button.innerHTML = '<span class="sc-toolbox-transform-stack" aria-hidden="true">' + svg("outward", outward) + svg("inward", inward) + '</span>';
    const sync = () => {
      button.setAttribute("aria-expanded", String(current));
      button.dataset.expanded = String(current);
    };
    if (!spinning) {
      button.addEventListener("click", event => {
        if (button.disabled) return;
        current = !current;
        sync();
        onChange(current, event, button);
      });
    }
    button.getExpanded = () => current;
    button.setExpanded = next => { current = Boolean(next); sync(); };
    button.setDisabled = next => { button.disabled = Boolean(next); };
    if (spinning) {
      button.removeAttribute("aria-expanded");
    } else {
      sync();
    }
    return button;
  }

  function createToolboxTransformSpinButton({ label="Rotating four-arrow transform", disabled=false }={}) {
    return createToolboxTransformButton({
      spinning: true,
      label,
      disabled,
      className: "sc-rail-element sc-rail-element--icon-button sc-rail-element--toolbox-transform sc-rail-element--toolbox-transform-spin"
    });
  }

  function createAmPmToggleRail({
    value="AM", disabled=false, onChange=()=>{},
    railClass="sc-ampm-toggle-rail",
    railLabel="Select AM or PM", side="end", size
  }={}) {
    let current = value === "PM" ? "PM" : "AM";
    const rail = document.createElement("span");
    rail.className = railClass;
    rail.dataset.rail = side;
    rail.dataset.railElement = "ampm-toggle";
    if (size) rail.dataset.size = size;
    rail.setAttribute("role", "group");
    rail.setAttribute("aria-label", railLabel);

    const buttons = ["AM", "PM"].map(option => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sc-ampm-toggle__option";
      button.dataset.half = option;
      button.dataset.railElement = "ampm-option";
      button.textContent = option;
      button.setAttribute("aria-label", option);
      button.addEventListener("click", event => {
        if (button.disabled || current === option) return;
        current = option;
        sync();
        onChange(current, event, button);
        rail.dispatchEvent(new CustomEvent("ampmchange", {
          bubbles: true, detail: { value: current }
        }));
      });
      rail.append(button);
      return button;
    });

    const sync = () => {
      buttons.forEach(button => {
        const selected = button.dataset.half === current;
        button.setAttribute("aria-pressed", String(selected));
        button.dataset.selected = String(selected);
        button.disabled = typeof disabled === "function"
          ? Boolean(disabled(button.dataset.half))
          : Boolean(disabled);
      });
      rail.dataset.value = current;
    };
    rail.getValue = () => current;
    rail.setValue = next => {
      if (next !== "AM" && next !== "PM") throw new TypeError("AM/PM value must be AM or PM");
      current = next;
      sync();
    };
    rail.setDisabled = next => {
      disabled = next;
      sync();
    };
    sync();
    return rail;
  }

  function mountRailElementsGallery() {
    if (typeof document.querySelector !== "function") return;
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioRailElements"]') || host.querySelector("[data-rail-elements-gallery]")) return;

    const section = document.createElement("section");
    section.className = "sc-section sc-reusable-elements sc-rail-elements-gallery";
    section.dataset.primitive = "StudioRailElements";
    section.dataset.railElementsGallery = "true";
    section.dataset.subgroup = "03";
    section.dataset.subgroupTitle = "Rail Elements";
    section.innerHTML = `
      <div class="sc-section-head">
        <h2>Rail Elements</h2>
        <p>CANONICAL RAIL PRIMITIVES · INDIVIDUAL STANDALONE FORMS</p>
      </div>
      <div class="sc-reusable-elements__list" data-rail-elements-list></div>`;
    const list = section.querySelector("[data-rail-elements-list]");
    const fragment = document.createDocumentFragment();

    function addElement(id, title, description, preview, metadata = {}) {
      if (!preview) return;
      preview.dataset.elementPreview = id;
      const row = document.createElement("article");
      row.className = "sc-reusable-element";
      row.dataset.elementId = id;
      if (metadata.motion) row.dataset.motion = metadata.motion;
      if (metadata.tierSupport) row.dataset.tierSupport = metadata.tierSupport;
      const copy = document.createElement("div");
      copy.className = "sc-reusable-element__copy";
      const heading = document.createElement("h3");
      heading.textContent = title;
      const detail = document.createElement("p");
      detail.textContent = description;
      copy.append(heading, detail);
      const stage = document.createElement("div");
      stage.className = "sc-reusable-element__stage";
      stage.dataset.previewId = id;
      stage.append(preview);
      row.append(copy, stage);
      fragment.append(row);
    }

    function parseMarkup(markup) {
      const template = document.createElement("template");
      template.innerHTML = String(markup || "").trim();
      return template.content.firstElementChild;
    }

    const searchIcon = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="10.8" cy="10.8" r="7.1"/><path d="m16 16 5 5"/></svg>';

    addElement(
      "icon-rail-cell",
      "Icon Rail Cell",
      "One canonical square icon face, rendered directly by iconRailMarkup with no adjoining control or mock split rail.",
      parseMarkup(iconRailMarkup({ iconMarkup: searchIcon, side: "start" }))
    );

    addElement(
      "disclosure-rail-cell",
      "Disclosure Rail Cell",
      "One canonical square disclosure-chevron face, rendered directly by disclosureRailMarkup.",
      parseMarkup(disclosureRailMarkup({ side: "end" }))
    );

    ["up", "down", "left", "right"].forEach(direction => {
      addElement(
        "chevron-" + direction + "-rail-action",
        direction.charAt(0).toUpperCase() + direction.slice(1) + " Chevron Rail Action",
        "One directional action button from the shared chevron rail factory, isolated from neighboring buttons and parent controls.",
        createChevronRail({
          side: "start",
          directions: [direction],
          railLabel: direction.charAt(0).toUpperCase() + direction.slice(1) + " chevron action"
        })
      );
    });

    addElement(
      "vertical-chevron-rail-actions",
      "Vertical Chevron Rail Actions",
      "A stacked up/down pair presented as one vertical action group, using the canonical shared chevron rail factory.",
      createChevronRail({
        side: "start",
        directions: ["up", "down"],
        railLabel: "Vertical chevron actions"
      }),
      { tierSupport: "all-eight" }
    );

    ["left", "right"].forEach(direction => {
      const firstLast = direction === "left" ? "First" : "Last";
      addElement(
        "double-chevron-" + direction + "-rail-action",
        "Double Chevron " + (direction === "left" ? "Left" : "Right") + " Rail Action",
        "A standalone " + direction + " double-chevron action, using the same square rail face, stroke, focus, disabled and pressed treatment as the single-chevron rail buttons.",
        createDoubleChevronRail({
          direction,
          label: firstLast + " page"
        }),
        { tierSupport: "all-eight" }
      );
    });

    addElement(
      "disclosure-rail-button",
      "Disclosure Rail Button",
      "One standalone accessible disclosure button using the canonical square rail geometry and chevron glyph.",
      createDisclosureButton({ label: "Expand section", expanded: false })
    );

    addElement(
      "reset-rail-button",
      "Reset Rail Button",
      "One standalone reset-action button using the canonical reset icon, square rail face and disabled/focus states. Click spins the icon.",
      createResetButton({ label: "Reset value" }),
      { motion: "reset-spin-480ms" }
    );

    addElement(
      "x-rail-button",
      "X Rail Button",
      "One standalone X-action button using the same square rail face and chevron stroke weight. Click flashes negative three times.",
      createXButton({ label: "Close" }),
      { motion: "x-negative-flash-3x-900ms", tierSupport: "all-eight" }
    );

    addElement(
      "icon-rail-button",
      "Icon Rail Button",
      "One standalone icon-action button using the canonical square rail face and shared icon sizing.",
      createIconButton({ label: "Search", iconMarkup: searchIcon })
    );

    addElement(
      "ampm-toggle-rail",
      "AM/PM Toggle Rail",
      "A standalone, exclusive two-option time-period rail using the canonical AM/PM element factory and accessible pressed state.",
      createAmPmToggleRail({
        value: "AM",
        railLabel: "AM/PM Toggle Rail specimen"
      }),
      { tierSupport: "all-eight" }
    );

    addElement(
      "download-arrow-rail-button",
      "Download Split Icon & Animation",
      "A reusable download split-icon element using the canonical download glyph and three-position arrow motion.",
      createDownloadButton({ label: "Download" }),
      { motion: "download-arrow-cycle-1500ms-3x-4500ms", tierSupport: "all-eight" }
    );

    addElement(
      "toolbox-transform-toggle-rail-button",
      "Four-Arrow Attention Toggle",
      "A stationary four-arrow rail element by default. Click to rotate and cross-fade into the alternate state; click again to reverse the transition.",
      createToolboxTransformButton({ expanded: false, label: "Toggle four-arrow attention state" }),
      { motion: "toolbox-toggle-spin-600ms", tierSupport: "all-eight" }
    );

    addElement(
      "toolbox-transform-spin-rail-button",
      "Four-Arrow Continuous Animation",
      "A separate continuous specimen that rotates and cross-fades through its outward and inward arrow states.",
      createToolboxTransformSpinButton(),
      { motion: "toolbox-spin-fade-loop-1200ms", tierSupport: "all-eight" }
    );

    list.append(fragment);
    host.append(section);
  }

  window.StudioRailElements = Object.freeze({
    createChevronRail,
    createDoubleChevronButton,
    createDoubleChevronRail,
    createDisclosureButton,
    createResetButton,
    createXButton,
    createIconButton,
    createDownloadButton,
    createToolboxTransformButton,
    createToolboxTransformSpinButton,
    createAmPmToggleRail,
    iconRailMarkup,
    disclosureRailMarkup,
    chevronSvg,
    doubleChevronSvg,
    xSvg,
    popChevron,
    plusMinusRailMarkup,
    mountGallery: mountRailElementsGallery
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountRailElementsGallery, { once: true });
  } else {
    mountRailElementsGallery();
  }
})();

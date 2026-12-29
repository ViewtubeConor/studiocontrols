(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioReusableElements"]')) return;

  const section = document.createElement("section");
  section.className = "sc-section sc-reusable-elements";
  section.dataset.primitive = "StudioReusableElements";
  section.innerHTML = `
    <div class="sc-section-head">
      <h2>Reusable Elements</h2>
      <p>CANONICAL BUILDING BLOCKS · INDIVIDUAL STANDALONE ELEMENTS</p>
    </div>
    <div class="sc-reusable-elements__list" data-reusable-elements-list></div>`;

  const list = section.querySelector("[data-reusable-elements-list]");
  const fragment = document.createDocumentFragment();

  function elementRow(id, title, description, preview, metadata = {}) {
    if (!preview) return null;
    preview.dataset.elementPreview = id;
    const row = document.createElement("article");
    row.className = "sc-reusable-element";
    row.dataset.elementId = id;
    if (metadata.category) row.dataset.elementCategory = metadata.category;
    if (metadata.geometryException) row.dataset.geometryException = metadata.geometryException;
    if (metadata.tierSupport) row.dataset.tierSupport = metadata.tierSupport;
    if (metadata.motion) row.dataset.motion = metadata.motion;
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
    return row;
  }

  function parseMarkup(markup) {
    const template = document.createElement("template");
    template.innerHTML = String(markup || "").trim();
    return template.content.firstElementChild;
  }


  // Split icon cells use the same markup factory consumed by StudioSplitButton,
  // StudioTextInput and StudioDropdown. They are not a parallel rail implementation.
  if (window.StudioIcon?.rail) {
    const splitRail = parseMarkup(window.StudioIcon.rail("search", "start"));
    elementRow(
      "split-icon-rail-cell",
      "Split Icon Rail Cell",
      "One square icon rail face, directly rendered by the shared StudioIcon rail factory.",
      splitRail
    );


  }

  // Readout elements are extracted from their canonical production factories.
  // Only the individual output/input node is mounted in the gallery.
  if (window.StudioSlider?.create) {
    const slider = window.StudioSlider.create({
      id: "element-slider-value-rail", label: "Slider value", value: 100,
      min: 0, max: 100, step: 1, precision: 0, layout: "left"
    });
    const valueRail = slider.querySelector(".sc-slider-readout");
    valueRail.dataset.standaloneElement = "true";
    slider.destroy?.();
    elementRow(
      "slider-value-rail",
      "Slider Value Readout",
      "Read-only numeric output Element. Its 7:4 footprint fits three-digit values while retaining the complete global typography for the active size tier.",
      valueRail,
      { category: "informational", geometryException: "wide-readout-1-75", tierSupport: "all-eight" }
    );


  }

  if (window.StudioSliderInput?.create) {
    const input = window.StudioSliderInput.create({
      id: "element-slider-value-input", label: "Slider value", value: 100,
      min: 0, max: 100, step: 1, resetValue: 50
    });
    const valueField = input.querySelector(".sc-slider-input__field-shell");
    valueField.dataset.standaloneElement = "true";
    const inputRow = elementRow(
      "slider-value-input-rail",
      "Slider Value Input",
      "The canonical Studio text-input shell and editable field, isolated from the slider track and adjustment rails; numeric bounds and step snapping are supplied by the slider behavior.",
      valueField,
      { category: "interaction-bearing", geometryException: "wide-readout-1-75", tierSupport: "all-eight" }
    );
    const inputDescription = input.querySelector(".sc-visually-hidden");
    if (inputDescription && inputRow) inputRow.append(inputDescription);
  }

  if (window.StudioWordToggles?.barToggle) {
    const bar = window.StudioWordToggles.barToggle({
      id: "element-bar-toggle-cell", label: "Bar toggle element", value: 60,
      size: document.documentElement.dataset.size || "standard", barCount: 8
    });
    const track = bar.querySelector(".sc-bar-track");
    const firstCell = track?.querySelector(".sc-bar-cell");
    if (firstCell) {
      firstCell.classList.add("sc-reusable-element__standalone-bar-cell");
      firstCell.dataset.standaloneElement = "true";
      firstCell.setAttribute("aria-label", "Standalone bar-toggle cell");
    }
    elementRow(
      "bar-toggle-cell",
      "Bar Toggle Cell",
      "One individual bar cell from the canonical bar-toggle renderer, isolated from its track and neighboring cells.",
      firstCell
    );
  }

  if (window.StudioWordToggles?.labeledDoubleSideToggle) {
    const toggle = window.StudioWordToggles.labeledDoubleSideToggle({
      id: "element-word-toggle-label",
      centerLabel: "SORT BY:",
      centerSecondaryLabel: "VIDEOS",
      left: { label: "Format", options: ["ALL", "SHORTS"], value: "ALL" },
      right: { label: "Sort", options: ["DATE", "VIEWS"], value: "DATE" }
    });
    const label = toggle.querySelector(".sc-labeled-double-side-toggle__label");
    label.removeAttribute("aria-hidden");
    label.dataset.standaloneElement = "true";
    elementRow(
      "word-toggle-label-cell",
      "Word Toggle Label Cell",
      "One individual center label cell from the canonical labeled word-toggle renderer, isolated from both side controls.",
      label
    );
  }

  if (window.StudioNumberControls?.createNumberControl) {
    const counter = window.StudioNumberControls.createNumberControl({
      id: "element-counter-value", label: "Counter value", value: 24,
      min: 0, max: 99, layout: "side", arrowSide: "left"
    });
    const face = counter.querySelector(".sc-number-face");
    face.dataset.standaloneElement = "true";
    elementRow(
      "counter-value-cell",
      "Counter Value Cell",
      "The numeric face from the canonical number-control factory, retaining the counter's output semantics and typography.",
      face
    );
  }

  if (window.StudioButton?.create) {
    const button = window.StudioButton.create({
      label: "STUDIO BUTTON TEXT",
      subtitle: "TITLE / SUPPORTING TEXT",
      size: document.documentElement.dataset.size || "standard",
      disabled: true
    });
    const face = button.querySelector(".sc-face");
    if (face) {
      face.dataset.elementId = "button-text-body";
      face.dataset.standaloneElement = "true";
    }
    elementRow(
      "button-text-body",
      "Button Text Body",
      "One-line and title/subtitle button-face content comes from the canonical StudioButton markup factory.",
      face
    );
  }

  // Toolbox transform is shown as the pure standalone rail-button Element.
  // The gallery does not wrap it in a mock split rail or own its animation.
  if (window.StudioRailElements?.createToolboxTransformButton) {
    const transformButton = window.StudioRailElements.createToolboxTransformButton({
      expanded: false,
      label: "Toggle toolbox expansion"
    });
    elementRow(
      "toolbox-transform-rail-button",
      "Toolbox Transform Rail Button",
      "A standalone square rail-section button with the four-arrow outward/inward transform. Its icon group spins and cross-fades between states using the canonical Toolbox motion.",
      transformButton,
      { category: "interaction-bearing", tierSupport: "inherits", motion: "toolbox-spin-fade-600ms" }
    );
  }

  // First/Last double-chevron buttons are canonical standalone Rail Elements.
  // Both inherit the active global tier and share the existing rail icon/stroke tokens.
  if (window.StudioRailElements?.createDoubleChevronButton) {
    const firstButton = window.StudioRailElements.createDoubleChevronButton({
      direction: "left",
      label: "First page"
    });
    elementRow(
      "double-chevron-left-rail-button",
      "Double Chevron Left Rail Button",
      "Reusable First/Beginning navigation rail button. Two left chevrons share one SVG viewBox and inherit the canonical rail glyph, stroke, focus and disabled tokens.",
      firstButton,
      { category: "navigation", tierSupport: "all-eight" }
    );

    const lastButton = window.StudioRailElements.createDoubleChevronButton({
      direction: "right",
      label: "Last page"
    });
    elementRow(
      "double-chevron-right-rail-button",
      "Double Chevron Right Rail Button",
      "Reusable Last/End navigation rail button. Mirrors the left variant with two right chevrons; its minimum footprint remains square and can expand for wider content when composed as an expandable rail cell.",
      lastButton,
      { category: "navigation", tierSupport: "all-eight" }
    );
  }

  // The badge specimen is rendered by the canonical informational badge factory.
  const badge = parseMarkup(window.StudioBadges?.splitBadgeMarkup?.({
    label: "PINNED",
    split: "left",
    leftIcon: "info"
  }));
  if (badge) {
    elementRow(
      "badge-element",
      "Badge Element",
      "An informational badge specimen rendered by StudioBadges.splitBadgeMarkup; badge geometry and rail markup remain source-owned.",
      badge
    );
  }




  list.append(fragment);
  host.append(section);
  window.StudioReusableElements = Object.freeze({
    elementIds: Object.freeze([...list.children].map(node => node.dataset.elementId))
  });
})();

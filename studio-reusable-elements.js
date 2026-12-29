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
      <p>CANONICAL BUILDING BLOCKS · SHARED SOURCE DEMONSTRATIONS</p>
    </div>
    <div class="sc-reusable-elements__list" data-reusable-elements-list></div>`;

  const list = section.querySelector("[data-reusable-elements-list]");
  const fragment = document.createDocumentFragment();

  function elementRow(id, title, description, preview) {
    const row = document.createElement("article");
    row.className = "sc-reusable-element";
    row.dataset.elementId = id;
    const copy = document.createElement("div");
    copy.className = "sc-reusable-element__copy";
    const heading = document.createElement("h3");
    heading.textContent = title;
    const detail = document.createElement("p");
    detail.textContent = description;
    copy.append(heading, detail);
    const stage = document.createElement("div");
    stage.className = "sc-reusable-element__stage";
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

  function hideSiblings(root, keep) {
    [...root.children].forEach(child => { if (child !== keep) child.hidden = true; });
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

    const doubleRail = document.createElement("div");
    doubleRail.className = "sc-reusable-elements__double-rail";
    doubleRail.innerHTML = window.StudioIcon.rail("search", "start") + window.StudioIcon.rail("panel-top", "end");
    elementRow(
      "double-split-icon-rail",
      "Double Split Icon Rail",
      "Paired start/end icon rails using the same face geometry and divider ownership as split controls.",
      doubleRail
    );
  }

  // Slider readout, editable value rail and complete track all come from the
  // existing StudioSlider / StudioSliderInput factories and their shared CSS.
  if (window.StudioSlider?.create) {
    const slider = window.StudioSlider.create({
      id: "element-slider-value-rail", label: "Slider value", value: 65,
      min: 0, max: 99, step: 1, precision: 0, layout: "left"
    });
    const valueRail = slider.querySelector(".sc-slider-readout");
    hideSiblings(slider, valueRail);
    slider.style.gridTemplateColumns = "minmax(0,1fr)";
    valueRail.style.gridColumn = "1";
    elementRow(
      "slider-value-rail",
      "Slider Value Rail",
      "The numeric output cell from the canonical slider, retaining its production typography, fill and focus styling.",
      slider
    );

    const trackSlider = window.StudioSlider.create({
      id: "element-slider-track", label: "Slider track preview", value: 65,
      min: 0, max: 100, step: 1, precision: 0, layout: "left"
    });
    const track = trackSlider.querySelector(".sc-slider-track");
    const range = trackSlider.querySelector(".sc-slider-range");
    hideSiblings(trackSlider, track);
    trackSlider.style.gridTemplateColumns = "minmax(0,1fr)";
    track.style.gridColumn = "1";
    track.dataset.sliderTrackPart = "primary-background";
    range.dataset.sliderTrackPart = "secondary-progress-and-white-handle";
    range.style.setProperty("--sc-slider-pct", "65%");
    trackSlider.dataset.sliderTrackPart = "outer-border";
    elementRow(
      "slider-track-section",
      "Complete Slider Track Section",
      "One complete track composition: black outer perimeter, primary track background, secondary progress fill, inset border and white rectangular handle. The original range input remains interactive.",
      trackSlider
    );
  }

  if (window.StudioSliderInput?.create) {
    const input = window.StudioSliderInput.create({
      id: "element-slider-value-input", label: "Slider value", value: 65,
      min: 0, max: 99, step: 1, resetValue: 50
    });
    const inputSlider = input.querySelector(".sc-slider-control");
    const valueField = input.querySelector(".sc-slider-input__field");
    if (inputSlider && valueField) {
      hideSiblings(inputSlider, valueField);
      inputSlider.style.gridTemplateColumns = "minmax(0,1fr)";
      valueField.style.gridColumn = "1";
    }
    elementRow(
      "slider-value-input-rail",
      "Slider Value Input Rail",
      "Editable numeric rail from StudioSliderInput. Typed values continue to use the canonical slider's bounds, step snapping and shared value.",
      input
    );
  }

  if (window.StudioWordToggles?.barToggle) {
    const bar = window.StudioWordToggles.barToggle({
      id: "element-bar-toggle-cell", label: "Bar toggle element", value: 60,
      size: document.documentElement.dataset.size || "standard", barCount: 8
    });
    const track = bar.querySelector(".sc-bar-track");
    const firstCell = track?.querySelector(".sc-bar-cell");
    if (firstCell) firstCell.dataset.elementFocus = "true";
    elementRow(
      "bar-toggle-cell",
      "Bar Toggle Cell",
      "A real cell from the canonical bar-toggle renderer, shown in its production track and interaction context.",
      bar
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
    hideSiblings(toggle, label);
    toggle.style.gridTemplateColumns = "minmax(0,1fr)";
    label.style.gridColumn = "1";
    elementRow(
      "word-toggle-label-cell",
      "Word Toggle Label Cell",
      "The center label cell extracted from the production labeled double-side word toggle; typography remains source-owned.",
      toggle
    );
  }

  if (window.StudioNumberControls?.createNumberControl) {
    const counter = window.StudioNumberControls.createNumberControl({
      id: "element-counter-value", label: "Counter value", value: 24,
      min: 0, max: 99, layout: "side", arrowSide: "left"
    });
    const face = counter.querySelector(".sc-number-face");
    hideSiblings(counter, face);
    counter.style.gridTemplateColumns = "minmax(0,1fr)";
    face.style.gridColumn = "1";
    elementRow(
      "counter-value-cell",
      "Counter Value Cell",
      "The numeric face from the canonical number-control factory, retaining the counter's output semantics and typography.",
      counter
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
    if (face) face.dataset.elementId = "button-text-body";
    elementRow(
      "button-text-body",
      "Button Text Body",
      "One-line and title/subtitle button-face content comes from the canonical StudioButton markup factory.",
      button
    );
  }

  const moduleBody = document.createElement("div");
  moduleBody.className = "sc-module-body";
  const moduleContent = document.createElement("div");
  moduleContent.className = "sc-module-body-content";
  const moduleTitle = document.createElement("strong");
  moduleTitle.className = "sc-module-body-title";
  const moduleIcon = parseMarkup(window.StudioIcon?.markup?.("chart"));
  if (moduleIcon) {
    moduleIcon.classList.add("sc-reusable-element__module-icon");
    moduleTitle.append(moduleIcon);
  }
  moduleTitle.append(document.createTextNode("MODULE TITLE"));
  const moduleSubtitle = document.createElement("p");
  moduleSubtitle.className = "sc-module-body-subtitle";
  moduleSubtitle.textContent = "Supporting module description and content.";
  moduleContent.append(moduleTitle, moduleSubtitle);
  moduleBody.append(moduleContent);
  moduleBody.dataset.elementId = "icon-title-module-body";
  elementRow(
    "icon-title-module-body",
    "Icon Title Module Body",
    "Shared module body typography and content structure used by title/subtitle module compositions.",
    moduleBody
  );

  // The badge face is produced by the existing informational split-badge factory.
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

  if (window.StudioOverlays?.createPopover) {
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "sc-overlay-trigger sc-overlay-trigger--secondary";
    trigger.textContent = "OPEN SURFACE";
    const content = document.createElement("div");
    content.className = "sc-overlay-panel-copy";
    const title = document.createElement("strong");
    title.textContent = "OVERLAY SURFACE";
    const body = document.createElement("p");
    body.textContent = "Shared popover panel surface, border, radius and spacing.";
    content.append(title, body);
    const popover = window.StudioOverlays.createPopover({
      trigger, content, label: "Overlay surface element", sizeVariant: "standard"
    });
    popover.dataset.elementId = "overlay-surface-element";
    elementRow(
      "overlay-surface-element",
      "Overlay Surface Element",
      "An interactive surface from the canonical StudioOverlays popover factory, not a second overlay implementation.",
      popover
    );
  }

  // Landscape, square and vertical thumbnail frames all reuse one canonical
  // image display factory; the gallery owns only its comparison layout.
  if (window.StudioImageDisplay?.create) {
    const specimen = document.createElement("div");
    specimen.className = "sc-image-display-specimen";
    for (const variant of [
      { ratio: "16:9", label: "16:9 · VIDEO" },
      { ratio: "1:1", label: "1:1 · SQUARE" },
      { ratio: "9:16", label: "9:16 · SHORTS" }
    ]) {
      const item = document.createElement("div");
      item.className = "sc-image-display-specimen__item";
      const preview = window.StudioImageDisplay.create({ aspectRatio: variant.ratio, alt: variant.label + " image placeholder" });
      const label = document.createElement("p");
      label.className = "sc-image-display-specimen__label";
      label.textContent = variant.label;
      item.append(preview, label);
      specimen.append(item);
    }
    elementRow(
      "image-display",
      "Studio Image Display",
      "Reusable black thumbnail frame with a secondary-color outside stroke. One canonical frame supports landscape video, square artwork and vertical Shorts formats.",
      specimen
    );
  }

  list.append(fragment);
  host.append(section);
  window.StudioReusableElements = Object.freeze({
    elementIds: Object.freeze([...list.children].map(node => node.dataset.elementId))
  });
})();

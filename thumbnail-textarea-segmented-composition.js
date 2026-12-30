(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioThumbnailTextAreaSegmentedComposition"]')) return;
  if (!window.StudioModuleCompositions?.collapsingTopSplit || !window.StudioThumbnailArtwork?.createDetailed) return;
  const id = "studio-thumbnail-textarea-segmented";
  const template = document.createElement("template");
  template.innerHTML = window.StudioModuleCompositions.collapsingTopSplit("double").trim();
  const composition = template.content.firstElementChild;
  if (!composition) return;
  composition.classList.add("sc-thumbnail-textarea-segmented-composition");
  composition.dataset.primitive = "StudioThumbnailTextAreaSegmentedComposition";
  composition.dataset.vtLibraryComponent = "StudioThumbnailTextAreaSegmentedComposition";
  composition.dataset.size = "medium";
  composition.dataset.librarySecondaryGroups = "modules";
  composition.dataset.sizeTierScope = "composition";
  composition.dataset.sizeTierBase = "medium";
  composition.dataset.sizeTierPolicy = "preserve-ratios";
  composition.dataset.sizeTierOrigin = "medium";
  composition.dataset.sizeTierScaling = "follow-base";
  composition.dataset.open = "true";
  composition.open = true;
  const header = composition.querySelector(":scope > summary");
  const titleFace = header?.querySelector(".sc-split-label, .sc-module-title");
  if (!header || !titleFace) return;
  header.dataset.size = "standard";
  header.dataset.sizeTierOrigin = "standard";
  header.dataset.sizeTierScaling = "follow-base";
  titleFace.setAttribute("tabindex", "0");
  titleFace.addEventListener("focus", () => composition.classList.add("sc-title-editing"));
  titleFace.addEventListener("blur", () => {
    if (document.activeElement !== titleInput) composition.classList.remove("sc-title-editing");
  });
  titleFace.classList.add("sc-composition-title-face");
  titleFace.dataset.titleDisplay = "true";
  titleFace.textContent = "THUMBNAIL / TEXT AREA / SEGMENTED";
  const titleInput = document.createElement("input");
  titleInput.className = "sc-input sc-composition-title-input";
  titleInput.type = "text";
  titleInput.value = titleFace.textContent;
  titleInput.autocomplete = "off";
  titleInput.spellcheck = false;
  titleInput.dataset.disguisedTitleInput = "true";
  titleInput.dataset.size = "standard";
  titleInput.dataset.sizeTierOrigin = "standard";
  titleInput.dataset.sizeTierScaling = "follow-base";
  titleInput.setAttribute("aria-label", "Composition title");
  titleInput.setAttribute("title", "Edit composition title");
  header.setAttribute("aria-label", "Expand or collapse composition");
  composition.insertBefore(titleInput, composition.querySelector(":scope > .sc-module-body"));
  const body = composition.querySelector(":scope > .sc-module-body");
  body.classList.add("sc-thumbnail-textarea-segmented-body");
  body.dataset.size = "medium";
  body.dataset.sizeTierOrigin = "medium";
  body.dataset.sizeTierScaling = "follow-base";
  const multi = document.createElement("div");
  multi.className = "sc-multi-section sc-thumbnail-textarea-segmented-interior";
  multi.dataset.size = "medium";
  multi.dataset.sizeTierOrigin = "medium";
  multi.dataset.sizeTierScaling = "follow-base";
  multi.setAttribute("role", "region");
  multi.setAttribute("aria-label", "Thumbnail, text area and segmented sections");
  const railSources = [...header.querySelectorAll(".sc-rail")];
  const makeRail = (source, railName) => {
    const rail = source.cloneNode(true);
    rail.className = "sc-ms-rail sc-composition-section-rail";
    rail.dataset.rail = railName;
    rail.setAttribute("aria-hidden", "true");
    rail.removeAttribute("data-chevron-rail");
    rail.removeAttribute("data-vt-split-right");
    return rail;
  };
  const sections = [
    { key: "thumbnail", label: "THUMBNAIL", content: () => {
      const frame = document.createElement("div");
      frame.className = "sc-thumbnail-module-preview sc-composition-thumbnail";
      frame.dataset.size = "medium";
      frame.dataset.sizeTierOrigin = "medium";
      frame.dataset.sizeTierScaling = "follow-base";
      frame.setAttribute("role", "img");
      frame.setAttribute("aria-label", "Detailed mountain and sun thumbnail artwork");
      frame.innerHTML = window.StudioThumbnailArtwork.createDetailed(4, "sc-thumbnail-module-preview-artwork");
      return frame;
    }},
    { key: "textarea", label: "TEXT AREA", content: () => {
      const field = document.createElement("textarea");
      field.id = id + "-textarea";
      field.className = "sc-module-body-textarea sc-textarea sc-composition-textarea";
      field.dataset.vtStudioControl = "true";
      field.dataset.vtStudioFieldKind = "textarea";
      field.dataset.size = "medium";
      field.dataset.sizeTierOrigin = "medium";
      field.dataset.sizeTierScaling = "follow-base";
      field.rows = 4;
      field.spellcheck = false;
      field.autocorrect = "off";
      field.autocapitalize = "off";
      field.placeholder = "TYPE HERE";
      field.setAttribute("aria-label", "Composition text area");
      return field;
    }},
    { key: "segmented", label: "SEGMENTED", content: () => {
      const wrap = document.createElement("div");
      wrap.className = "sc-thumbnail-module-content sc-composition-segmented-content";
      const group = document.createElement("div");
      group.className = "sc-control sc-split-shell sc-segmented-group sc-thumbnail-module-segments";
      group.dataset.vtStudioControl = "true";
      group.dataset.vtStudioControlFamily = "segmented";
      group.dataset.size = "medium";
      group.dataset.sizeTierOrigin = "medium";
      group.dataset.sizeTierScaling = "follow-base";
      group.dataset.split = "none";
      group.dataset.segmentMode = "single";
      group.dataset.selectedValues = "info";
      group.setAttribute("role", "group");
      group.setAttribute("aria-label", "Segmented module options");
      const options = ["INFO", "TAGS", "NOTES"].map((label, index) =>
        '<button class="sc-segment-option" type="button" data-composition-segment="' + label.toLowerCase() + '" aria-pressed="' + (index === 0) + '"><span class="sc-segment-label">' + label + '</span></button>'
      ).join("");
      group.innerHTML = '<div class="sc-segment-measure" aria-hidden="true">' + options + '</div><div class="sc-segment-rows" data-segment-rows><div class="sc-segmented-row" data-segment-row="0" data-segment-last="true">' + options + '</div></div>';
      const panels = document.createElement("div");
      panels.className = "sc-thumbnail-module-detail sc-composition-segment-panels";
      ["info", "tags", "notes"].forEach((name, index) => {
        const panel = document.createElement("section");
        panel.className = "sc-thumbnail-module-panel";
        panel.dataset.compositionPanel = name;
        panel.hidden = index !== 0;
        const copy = document.createElement("div");
        copy.className = "sc-module-body-content";
        const heading = document.createElement("strong");
        heading.className = "sc-module-body-title";
        heading.textContent = name.toUpperCase();
        const description = document.createElement("p");
        description.className = "sc-module-body-subtitle";
        description.textContent = name === "info" ? "THUMBNAIL INFORMATION" : name === "tags" ? "THUMBNAIL TAGS" : "THUMBNAIL NOTES";
        copy.append(heading, description);
        panel.append(copy);
        panels.append(panel);
      });
      wrap.append(group, panels);
      return wrap;
    }}
  ];
  sections.forEach((item, index) => {
    const section = document.createElement("section");
    section.className = "sc-ms-section sc-composition-section";
    section.dataset.sectionKind = item.key;
    section.dataset.open = String(index === 0);
    section.dataset.size = "medium";
    section.dataset.sizeTierOrigin = "medium";
    section.dataset.sizeTierScaling = "follow-base";
    const button = document.createElement("button");
    button.className = "sc-ms-header sc-composition-section-header";
    button.type = "button";
    button.setAttribute("aria-expanded", String(index === 0));
    button.setAttribute("aria-controls", id + "-panel-" + item.key);
    const left = makeRail(railSources[0], "start");
    const label = document.createElement("span");
    label.className = "sc-ms-label";
    label.textContent = item.label;
    const right = makeRail(railSources[1] || railSources[0], "end");
    button.append(left, label, right);
    const panel = document.createElement("div");
    panel.className = "sc-ms-panel sc-composition-section-panel";
    panel.id = id + "-panel-" + item.key;
    panel.setAttribute("role", "region");
    panel.setAttribute("aria-hidden", String(index !== 0));
    panel.append(item.content());
    section.append(button, panel);
    multi.append(section);
  });
  body.replaceChildren(multi);
  host.append(composition);
  titleFace.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      composition.classList.add("sc-title-editing");
      titleInput.focus();
      titleInput.select();
    }
  });
  composition.addEventListener("click", (event) => {
    const display = event.target.closest("[data-title-display]");
    if (display) {
      event.preventDefault();
      composition.classList.add("sc-title-editing");
      titleInput.focus();
      titleInput.select();
      return;
    }
    const sectionHeader = event.target.closest(".sc-composition-section-header");
    if (sectionHeader) {
      const section = sectionHeader.closest(".sc-composition-section");
      const open = section.dataset.open !== "true";
      section.dataset.open = String(open);
      sectionHeader.setAttribute("aria-expanded", String(open));
      section.querySelector(".sc-composition-section-panel").setAttribute("aria-hidden", String(!open));
      return;
    }
    const segment = event.target.closest("[data-composition-segment]");
    if (segment) {
      const key = segment.dataset.compositionSegment;
      const group = segment.closest(".sc-segmented-group");
      group.dataset.selectedValues = key;
      group.querySelectorAll("[data-composition-segment]").forEach(option => option.setAttribute("aria-pressed", String(option === segment)));
      composition.querySelectorAll("[data-composition-panel]").forEach(panel => { panel.hidden = panel.dataset.compositionPanel !== key; });
    }
  });
  titleInput.addEventListener("input", () => { titleFace.textContent = titleInput.value || "UNTITLED COMPOSITION"; });
  titleInput.addEventListener("blur", () => {
    composition.classList.remove("sc-title-editing");
    titleFace.textContent = titleInput.value || "UNTITLED COMPOSITION";
  });
  titleInput.addEventListener("keydown", event => {
    if (event.key === "Enter") { event.preventDefault(); titleInput.blur(); }
    if (event.key === "Escape") { titleInput.value = titleFace.textContent; titleInput.blur(); }
  });
  titleInput.addEventListener("click", event => event.stopPropagation());
  titleInput.addEventListener("pointerdown", event => event.stopPropagation());
  multi.addEventListener("click", event => {
    if (event.target.closest(".sc-composition-section-header,[data-composition-segment]")) event.stopPropagation();
  });
})();
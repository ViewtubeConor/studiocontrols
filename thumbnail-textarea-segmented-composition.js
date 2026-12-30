(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioThumbnailTextAreaSegmentedComposition"]')) return;

  const factory = window.StudioModuleCompositions;
  const artwork = window.StudioThumbnailArtwork;
  const icons = window.StudioIcon;
  if (!factory?.collapsingTopSplit || !artwork?.createDetailed || !icons?.innerRail) return;

  const id = "studio-thumbnail-textarea-segmented";
  const template = document.createElement("template");
  template.innerHTML = factory.collapsingTopSplit("double").trim();
  const composition = template.content.firstElementChild;
  if (!composition) return;

  composition.classList.add("sc-thumbnail-textarea-segmented-composition");
  composition.dataset.primitive = "StudioThumbnailTextAreaSegmentedComposition";
  composition.dataset.vtLibraryComponent = "StudioThumbnailTextAreaSegmentedComposition";
  composition.dataset.size = "medium";
  composition.dataset.sizeTierScope = "composition";
  composition.dataset.sizeTierBase = "medium";
  composition.dataset.sizeTierPolicy = "preserve-ratios";
  composition.dataset.sizeTierOrigin = "medium";
  composition.dataset.sizeTierScaling = "follow-base";
  composition.open = true;

  const header = composition.querySelector(":scope > .sc-module-head");
  const titleFace = header?.querySelector(".sc-split-label");
  const body = composition.querySelector(":scope > .sc-module-body");
  if (!header || !titleFace || !body) return;

  header.dataset.size = "standard";
  header.dataset.sizeTierOrigin = "standard";
  header.dataset.sizeTierScaling = "follow-base";
  titleFace.textContent = "THUMBNAIL / TEXT AREA / SEGMENTED";
  titleFace.dataset.titleDisplay = "true";
  titleFace.tabIndex = 0;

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
  composition.insertBefore(titleInput, body);

  const sourceThumbnail = host.querySelector('[data-primitive="StudioThumbnailSegmentedModule"] .sc-thumbnail-module-preview');
  const sourceTextArea = host.querySelector('[data-primitive="StudioTextArea"] textarea, [data-primitive="StudioTextArea"] .sc-textarea');
  const sourceSegments = host.querySelector('[data-primitive="StudioThumbnailSegmentedModule"] .sc-thumbnail-module-segments');
  const sourcePanels = host.querySelector('[data-primitive="StudioThumbnailSegmentedModule"] .sc-thumbnail-module-detail');

  const interior = document.createElement("div");
  interior.className = "sc-composition-interior";
  interior.dataset.size = "medium";
  interior.dataset.sizeTierOrigin = "medium";
  interior.dataset.sizeTierScaling = "follow-base";
  interior.setAttribute("role", "region");
  interior.setAttribute("aria-label", "Thumbnail, text area and segmented sections");

  const sections = [
    {
      key: "thumbnail",
      label: "THUMBNAIL",
      content() {
        if (sourceThumbnail) return sourceThumbnail.cloneNode(true);
        const preview = document.createElement("div");
        preview.className = "sc-thumbnail-module-preview";
        preview.innerHTML = artwork.createDetailed(4, "sc-thumbnail-module-preview-artwork");
        return preview;
      }
    },
    {
      key: "textarea",
      label: "TEXT AREA",
      content() {
        if (sourceTextArea) {
          const field = sourceTextArea.cloneNode(true);
          field.removeAttribute("id");
          field.value = "";
          field.placeholder = "TYPE HERE";
          field.setAttribute("aria-label", "Composition text area");
          return field;
        }
        const field = document.createElement("textarea");
        field.className = "sc-textarea sc-module-body-textarea";
        field.rows = 4;
        field.placeholder = "TYPE HERE";
        field.setAttribute("aria-label", "Composition text area");
        return field;
      }
    },
    {
      key: "segmented",
      label: "SEGMENTED",
      content() {
        const wrap = document.createElement("div");
        wrap.className = "sc-composition-segmented-content";
        if (sourceSegments) wrap.append(sourceSegments.cloneNode(true));
        if (sourcePanels) {
          const panels = sourcePanels.cloneNode(true);
          panels.removeAttribute("id");
          panels.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
          wrap.append(panels);
        }
        return wrap;
      }
    }
  ];

  sections.forEach((item, index) => {
    const section = document.createElement("details");
    section.className = "sc-inner-section sc-composition-inner-section";
    section.dataset.vtStudioInnerSection = "true";
    section.dataset.sectionKind = item.key;
    section.dataset.size = "medium";
    section.dataset.sizeTierOrigin = "medium";
    section.dataset.sizeTierScaling = "follow-base";
    section.open = index === 0;

    const summary = document.createElement("summary");
    summary.className = "sc-inner-section-head";
    summary.append(document.createRange().createContextualFragment(icons.innerRail("layers", "start")));

    const label = document.createElement("span");
    label.className = "sc-inner-section-title";
    label.textContent = item.label;
    summary.append(label, document.createRange().createContextualFragment(icons.innerRail("chevron", "end")));
    summary.setAttribute("aria-controls", id + "-panel-" + item.key);

    const panel = document.createElement("div");
    panel.className = "sc-inner-section-body sc-composition-inner-panel";
    panel.id = id + "-panel-" + item.key;
    panel.append(item.content());

    section.append(summary, panel);
    interior.append(section);
  });

  body.replaceChildren(interior);
  host.append(composition);

  const beginTitleEdit = (event) => {
    event?.preventDefault();
    composition.classList.add("sc-title-editing");
    titleInput.focus();
    titleInput.select();
  };
  titleFace.addEventListener("click", beginTitleEdit);
  titleFace.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") beginTitleEdit(event);
  });
  titleInput.addEventListener("focus", () => composition.classList.add("sc-title-editing"));
  titleInput.addEventListener("input", () => {
    titleFace.textContent = titleInput.value || "UNTITLED COMPOSITION";
  });
  titleInput.addEventListener("blur", () => {
    composition.classList.remove("sc-title-editing");
    titleFace.textContent = titleInput.value || "UNTITLED COMPOSITION";
  });
  titleInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); titleInput.blur(); }
    if (event.key === "Escape") {
      titleInput.value = titleFace.textContent;
      titleInput.blur();
    }
  });
  titleInput.addEventListener("click", (event) => event.stopPropagation());
  titleInput.addEventListener("pointerdown", (event) => event.stopPropagation());
})();

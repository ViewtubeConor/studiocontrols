(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioThumbnailTextAreaSegmentedComposition"]')) return;

  const factory = window.StudioModuleCompositions;
  const artwork = window.StudioThumbnailArtwork;
  if (!factory?.collapsingTopSplit || !factory?.multiSection || !factory?.topSplitTextArea || !artwork?.createDetailed) return;

  const id = "studio-thumbnail-textarea-segmented";
  const template = document.createElement("template");
  template.innerHTML = factory.collapsingTopSplit("double").trim();
  const composition = template.content.firstElementChild;
  if (!composition) return;

  const shell = document.createElement("div");
  shell.className = "sc-thumbnail-textarea-segmented-shell";
  shell.dataset.primitive = "StudioThumbnailTextAreaSegmentedComposition";
  shell.dataset.vtLibraryComponent = "StudioThumbnailTextAreaSegmentedComposition";
  shell.dataset.size = "standard";
  shell.dataset.sizeTierScope = "composition";
  shell.dataset.sizeTierBase = "standard";
  shell.dataset.sizeTierPolicy = "preserve-ratios";
  shell.dataset.sizeTierOrigin = "standard";
  shell.dataset.sizeTierScaling = "follow-base";
  shell.append(composition);

  composition.classList.add("sc-thumbnail-textarea-segmented-composition");
  composition.dataset.size = "standard";
  composition.dataset.sizeTierOrigin = "standard";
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
  shell.insertBefore(titleInput, composition);

  const sourceThumbnail = host.querySelector('[data-primitive="StudioThumbnailSegmentedModule"] .sc-thumbnail-module-preview');
  const sourceSegments = host.querySelector('[data-primitive="StudioThumbnailSegmentedModule"] .sc-thumbnail-module-segments');
  const sourcePanels = host.querySelector('[data-primitive="StudioThumbnailSegmentedModule"] .sc-thumbnail-module-detail');

  const serialize = (node) => {
    const wrapper = document.createElement("div");
    if (node) wrapper.append(node.cloneNode(true));
    return wrapper.innerHTML;
  };

  const thumbnailMarkup = sourceThumbnail
    ? serialize(sourceThumbnail)
    : '<div class="sc-thumbnail-module-preview" role="img" aria-label="Detailed mountain and sun thumbnail artwork">' +
      artwork.createDetailed(4, "sc-thumbnail-module-preview-artwork") + '</div>';

  const segmentedWrap = document.createElement("div");
  segmentedWrap.className = "sc-composition-segmented-content";
  if (sourceSegments) segmentedWrap.append(sourceSegments.cloneNode(true));
  if (sourcePanels) {
    const panels = sourcePanels.cloneNode(true);
    panels.removeAttribute("id");
    panels.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
    segmentedWrap.append(panels);
  }

  const sections = [
    { key:"thumbnail", label:"THUMBNAIL", icon:"layers", defaultOpen:true, content:thumbnailMarkup },
    {
      key:"textarea",
      label:"TEXT AREA",
      icon:"calendar",
      defaultOpen:false,
      content:factory.topSplitTextArea("double", id + "-textarea")
    },
    { key:"segmented", label:"SEGMENTED", icon:"database", defaultOpen:false, content:serialize(segmentedWrap) }
  ];

  const multiTemplate = document.createElement("template");
  multiTemplate.innerHTML = factory.multiSection(id, sections).trim();
  const interior = multiTemplate.content.firstElementChild;
  if (!interior) return;
  interior.classList.add("sc-composition-interior");
  interior.setAttribute("aria-label", "Thumbnail, text area and segmented sections");
  body.replaceChildren(interior);

  const setStandardSizeTree = (root) => {
    const selector = [
      "[data-size]", "[data-vt-studio-control]", ".sc-ms-section", ".sc-ms-header",
      ".sc-ms-rail", ".sc-ms-label", ".sc-ms-panel", ".sc-ms-panel-inner",
      ".sc-module", ".sc-module-head", ".sc-module-body", ".sc-thumbnail-module-preview",
      ".sc-thumbnail-module-segments", ".sc-thumbnail-module-detail", ".sc-composition-segmented-content", ".sc-thumbnail-module-panel", ".sc-thumbnail-asset-info", ".sc-segment-rows", ".sc-segmented-row", ".sc-rail", ".sc-split-label", ".sc-textarea", ".sc-input"
    ].join(",");
    [root, ...root.querySelectorAll(selector)].forEach((node) => {
      node.dataset.size = "standard";
      node.dataset.sizeTierOrigin = "standard";
      node.dataset.sizeTierScaling = "follow-base";
    });
  };
  setStandardSizeTree(shell);
  shell.dataset.sizeTierBase = "standard";
  shell.dataset.sizeTierPolicy = "preserve-ratios";

  host.append(shell);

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
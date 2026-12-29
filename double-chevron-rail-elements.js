(() => {
  "use strict";

  if (!window.StudioRailElements) {
    throw new Error("StudioRailElements must load before double-chevron-rail-elements.js");
  }

  const PATHS = Object.freeze({
    first: ["m18 18-6-6 6-6", "M10 18 4 12l6-6"],
    last: ["m6 18 6-6-6-6", "M14 18l6-6-6-6"]
  });

  function doubleChevronMarkup(kind) {
    const paths = PATHS[kind];
    return '<svg class="sc-double-chevron__glyph" data-double-chevron-direction="' +
      (kind === "first" ? "left" : "right") +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-rail-chevron-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      paths.map(path => '<path d="' + path + '"/>').join("") + '</svg>';
  }

  function mount() {
    const gallery = document.querySelector('[data-primitive="StudioRailElements"] [data-rail-elements-list]');
    if (!gallery || gallery.querySelector('[data-element-id="first-page-double-chevron-rail"]')) return;

    const entries = [
      {
        id: "first-page-double-chevron-rail",
        title: "First Page Double-Chevron Rail Button",
        label: "First page",
        kind: "first",
        description: "Standalone First-page action: two left-facing chevrons in one canonical square rail button. Uses the shared rail face, stroke, focus, disabled, and eight-tier sizing tokens."
      },
      {
        id: "last-page-double-chevron-rail",
        title: "Last Page Double-Chevron Rail Button",
        label: "Last page",
        kind: "last",
        description: "Standalone Last-page action: two right-facing chevrons in one canonical square rail button. Uses the shared rail face, stroke, focus, disabled, and eight-tier sizing tokens."
      }
    ];

    entries.forEach(entry => {
      const row = document.createElement("article");
      row.className = "sc-reusable-element";
      row.dataset.elementId = entry.id;
      row.dataset.tierSupport = "all-eight";

      const copy = document.createElement("div");
      copy.className = "sc-reusable-element__copy";
      const heading = document.createElement("h3");
      heading.textContent = entry.title;
      const detail = document.createElement("p");
      detail.textContent = entry.description;
      copy.append(heading, detail);

      const stage = document.createElement("div");
      stage.className = "sc-reusable-element__stage";
      stage.dataset.previewId = entry.id;
      const button = window.StudioRailElements.createIconButton({
        label: entry.label,
        iconMarkup: doubleChevronMarkup(entry.kind),
        className: "sc-rail-element sc-rail-element--icon-button sc-rail-element--double-chevron"
      });
      button.dataset.elementPreview = entry.id;
      button.dataset.railElement = "double-chevron";
      button.dataset.chevronVariant = "double";
      button.dataset.pageAction = entry.kind;
      stage.append(button);
      row.append(copy, stage);
      gallery.append(row);
    });

    const current = window.StudioRailElementsGallery?.elementIds || [];
    window.StudioRailElementsGallery = Object.freeze({
      elementIds: Object.freeze([...current, ...entries.map(entry => entry.id)])
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mount, { once: true });
  } else {
    mount();
  }
})();

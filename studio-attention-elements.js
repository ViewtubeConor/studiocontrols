(() => {
  "use strict";

  function mountAttentionElementsGallery() {
    if (typeof document.querySelector !== "function") return;
    const host = document.querySelector("#direct-primitives");
    const rail = window.StudioRailElements;
    if (!host || !rail || host.querySelector('[data-primitive="StudioAttentionElements"]')) return;

    const section = document.createElement("section");
    section.className = "sc-section sc-reusable-elements sc-attention-elements-gallery";
    section.dataset.primitive = "StudioAttentionElements";
    section.dataset.subgroup = "04";
    section.dataset.subgroupTitle = "Attention & Animation";
    section.innerHTML = `
      <div class="sc-section-head">
        <h2>Attention &amp; Animation</h2>
        <p>REUSABLE MOTION ELEMENTS · DOWNLOAD AND ATTENTION STATES</p>
      </div>
      <div class="sc-reusable-elements__list" data-attention-elements-list></div>`;

    const list = section.querySelector("[data-attention-elements-list]");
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

    addElement(
      "download-arrow-rail-button",
      "Download Split Icon & Animation",
      "The reusable download split-icon element, using the Fill Bar's canonical download glyph and shared three-position arrow animation.",
      rail.createDownloadButton({ label: "Download" }),
      { motion: "download-arrow-cycle-1500ms-3x-4500ms", tierSupport: "all-eight" }
    );

    addElement(
      "toolbox-transform-toggle-rail-button",
      "Four-Arrow Attention Toggle",
      "A stationary four-arrow attention element by default. Click to rotate and cross-fade into the alternate state; click again to reverse the same transition.",
      rail.createToolboxTransformButton({ expanded: false, label: "Toggle four-arrow attention state" }),
      { motion: "toolbox-toggle-spin-600ms", tierSupport: "all-eight" }
    );

    addElement(
      "toolbox-transform-spin-rail-button",
      "Four-Arrow Continuous Animation",
      "A separate continuous specimen that keeps rotating and cross-fading through its outward and inward arrow states.",
      rail.createToolboxTransformSpinButton(),
      { motion: "toolbox-spin-fade-loop-1200ms", tierSupport: "all-eight" }
    );

    list.append(fragment);
    host.append(section);
  }

  window.StudioAttentionElements = Object.freeze({
    mountGallery: mountAttentionElementsGallery
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAttentionElementsGallery, { once: true });
  } else {
    mountAttentionElementsGallery();
  }
})();

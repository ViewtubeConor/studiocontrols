(() => {
  "use strict";

  const RATIOS = Object.freeze({ "16:9": "16 / 9", "1:1": "1 / 1", "9:16": "9 / 16" });
  const PALETTE = Object.freeze([
    "#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47",
    "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6",
    "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"
  ]);

  // One authoritative mountain-and-sun thumbnail stand-in, shared with Video Catalog.
  function createPlaceholder(tone = 0) {
    const index = ((Math.trunc(Number(tone) || 0) % PALETTE.length) + PALETTE.length) % PALETTE.length;
    const base = PALETTE[index];
    const accent = PALETTE[(index + 4) % PALETTE.length];
    return '<svg class="sc-thumbnail-container__placeholder-art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<rect width="160" height="90" fill="' + base + '"/>' +
      '<circle cx="124" cy="24" r="10" fill="' + accent + '"/>' +
      '<path d="M0 90 L0 66 L34 38 L62 62 L92 34 L160 80 L160 90 Z" fill="' + accent + '"/>' +
      '<circle cx="80" cy="45" r="17" fill="#fff"/>' +
      '<path d="M75 37 L90 45 L75 53 Z" fill="#000"/>' +
      '</svg>';
  }

  function create({ src = "", alt = "Thumbnail preview", aspectRatio = "16:9", placeholderTone = 0 } = {}) {
    if (!Object.prototype.hasOwnProperty.call(RATIOS, aspectRatio)) {
      throw new TypeError("Unsupported Thumbnail Container aspect ratio: " + aspectRatio);
    }

    // Reuse the Container module's exact text-box shell. The image replaces only
    // its pale primary-tinted fill; the black perimeter, secondary outline,
    // radius and primary inset stroke retain the Container's geometry.
    const frame = document.createElement("figure");
    frame.className = "sc-text-box sc-container sc-thumbnail-container";
    frame.dataset.module = "thumbnail-container";
    frame.dataset.aspectRatio = aspectRatio;
    frame.style.setProperty("--sc-thumbnail-container-ratio", RATIOS[aspectRatio]);
    frame.setAttribute("aria-label", alt || "Thumbnail preview");

    const media = document.createElement("div");
    media.className = "sc-thumbnail-container__media";

    if (src) {
      const image = document.createElement("img");
      image.className = "sc-thumbnail-container__image";
      image.src = src;
      image.alt = alt;
      image.loading = "lazy";
      image.decoding = "async";
      media.append(image);
    } else {
      media.classList.add("is-placeholder");
      media.setAttribute("role", "img");
      media.setAttribute("aria-label", alt || "Thumbnail artwork placeholder");
      media.innerHTML = createPlaceholder(placeholderTone);
    }

    frame.append(media);
    return frame;
  }

  window.StudioThumbnailContainer = Object.freeze({
    create,
    createPlaceholder,
    aspectRatios: Object.freeze(Object.keys(RATIOS))
  });

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioThumbnailContainer"]')) return;

  const section = document.createElement("section");
  section.className = "sc-section sc-thumbnail-container-module";
  section.dataset.primitive = "StudioThumbnailContainer";
  section.innerHTML = '<div class="sc-section-head"><h2>THUMBNAIL CONTAINER</h2><p>STANDALONE MODULE · IMAGE-BASED CONTAINER</p></div><div class="sc-thumbnail-container-module__specimens" data-thumbnail-container-specimens></div>';
  const specimens = section.querySelector("[data-thumbnail-container-specimens]");

  for (const variant of [
    { ratio: "16:9", label: "16:9 · VIDEO", tone: 0 },
    { ratio: "1:1", label: "1:1 · SQUARE", tone: 4 },
    { ratio: "9:16", label: "9:16 · SHORTS", tone: 8 }
  ]) {
    const item = document.createElement("article");
    item.className = "sc-thumbnail-container-module__item";
    const preview = create({ aspectRatio: variant.ratio, alt: variant.label + " thumbnail placeholder", placeholderTone: variant.tone });
    const label = document.createElement("p");
    label.className = "sc-thumbnail-container-module__label";
    label.textContent = variant.label;
    item.append(preview, label);
    specimens.append(item);
  }
  host.append(section);
})();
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
    createWithSideLabel: createSideLabelVariant,
    aspectRatios: Object.freeze(Object.keys(RATIOS))
  });


  function createSideLabelVariant({ kind = "colored", label = "THUMBNAIL", src = "", alt = "", aspectRatio = "16:9", placeholderTone = 0 } = {}) {
    if (kind !== "colored" && kind !== "black") throw new TypeError("Unsupported Thumbnail Container side label: " + kind);
    const surface = document.createElement("div");
    surface.className = "sc-side-label-surface sc-thumbnail-container-side-label";
    surface.dataset.sideLabel = kind;
    const tag = document.createElement("span");
    tag.className = "sc-side-label-tag";
    tag.setAttribute("aria-hidden", "true");
    const word = document.createElement("span");
    word.textContent = label;
    tag.append(word);
    const frame = create({ src, alt: alt || label + " thumbnail", aspectRatio, placeholderTone });
    surface.append(tag, frame);
    return surface;
  }

  function makeModuleSpecimen(factory, split, label, tone, attribute) {
    const template = document.createElement("template");
    template.innerHTML = factory(split).trim();
    const module = template.content.firstElementChild;
    if (!module) throw new Error("Unable to create Thumbnail Container module variant");
    const body = module.querySelector(".sc-module-body");
    if (!body) throw new Error("Thumbnail Container module variant has no canonical module body");
    if (module.matches("details.sc-collapsing")) module.open = true;
    module.dataset[attribute] = split;
    // Keep the module header and its split rails, but remove all text. The body
    // is a single edge-to-edge media surface with no secondary content nodes.
    module.querySelectorAll(".sc-split-label").forEach((node) => node.remove());
    const preview = create({ aspectRatio: "16:9", alt: label + " thumbnail", placeholderTone: tone });
    preview.classList.add("sc-thumbnail-container-module-preview");
    body.replaceChildren(preview);
    const stage = document.createElement("article");
    stage.className = "sc-thumbnail-container-module-variant";
    const caption = document.createElement("p");
    caption.className = "sc-thumbnail-container-module__label";
    caption.textContent = label + " · " + split.toUpperCase();
    stage.append(module, caption);
    return stage;
  }

  function makeVariantSection(title, key) {
    const section = document.createElement("section");
    section.className = "sc-section sc-thumbnail-container-module";
    section.dataset.primitive = key;
    const head = document.createElement("div");
    head.className = "sc-section-head";
    const heading = document.createElement("h2");
    heading.textContent = title;
    const description = document.createElement("p");
    description.textContent = "THUMBNAIL CONTAINER · REUSABLE VARIANTS";
    head.append(heading, description);
    section.append(head);
    return section;
  }

  function appendSideLabelVariants(host) {
    const section = makeVariantSection("THUMBNAIL SIDE LABELS", "StudioThumbnailSideLabelVariants");
    const group = document.createElement("div");
    group.className = "sc-thumbnail-container-module__variant-groups";
    const grid = document.createElement("div");
    grid.className = "sc-thumbnail-container-module__side-labels";
    [
      { kind: "colored", label: "COLORED SIDE LABEL", tone: 0 },
      { kind: "black", label: "BLACK SIDE LABEL", tone: 5 }
    ].forEach(({ kind, label, tone }) => {
      const item = document.createElement("article");
      item.className = "sc-thumbnail-container-module-variant";
      const caption = document.createElement("p");
      caption.className = "sc-thumbnail-container-module__label";
      caption.textContent = label;
      item.append(createSideLabelVariant({ kind, label, placeholderTone: tone }), caption);
      grid.append(item);
    });
    group.append(grid);
    section.append(group);
    host.append(section);
  }

  function appendThumbnailModuleVariants(host) {
    const api = window.StudioModuleCompositions;
    if (!api?.topSplit || !api?.collapsingTopSplit) return;
    const section = makeVariantSection("THUMBNAIL MODULE VARIANTS", "StudioThumbnailModuleVariants");
    const groups = document.createElement("div");
    groups.className = "sc-thumbnail-container-module__variant-groups";
    const splitOptions = ["none", "left", "right", "double"];
    [
      { factory: api.topSplit, label: "TOP SPLIT MODULE", tone: 2, attribute: "thumbnailTopSplit" },
      { factory: api.collapsingTopSplit, label: "COLLAPSING TOP SPLIT MODULE", tone: 8, attribute: "thumbnailCollapsingTopSplit" }
    ].forEach(({ factory, label, tone, attribute }) => {
      const group = document.createElement("section");
      group.className = "sc-thumbnail-container-module__variant-group";
      const heading = document.createElement("h3");
      heading.className = "sc-thumbnail-container-module__variant-heading";
      heading.textContent = label + " · NONE / LEFT / RIGHT / DOUBLE";
      const grid = document.createElement("div");
      grid.className = "sc-thumbnail-container-module__module-grid";
      splitOptions.forEach((split) => grid.append(makeModuleSpecimen(factory, split, label, tone, attribute)));
      group.append(heading, grid);
      groups.append(group);
    });
    section.append(groups);
    host.append(section);
  }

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
  appendSideLabelVariants(host);
  appendThumbnailModuleVariants(host);
})();
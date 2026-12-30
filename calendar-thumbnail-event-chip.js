(() => {
  "use strict";

  const PLACEHOLDER = '<svg class="sc-calendar-thumbnail-event-chip__placeholder-art" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><rect x="3" y="5" width="26" height="22" rx="1" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="11" cy="12" r="2.5" fill="currentColor"/><path d="M5 24l7-7 5 5 4-4 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="miter"/></svg>';

  function create({
    label = "CALENDAR EVENT",
    thumbnailSrc = "",
    thumbnailAlt = "",
    status = "",
    kind = "publish",
    selected = false,
    textStyle = "default",
    onClick = null
  } = {}) {
    const chip = document.createElement(onClick ? "button" : "div");
    if (onClick) {
      chip.type = "button";
      chip.addEventListener("click", onClick);
    } else {
      chip.setAttribute("role", "group");
    }

    const catalogText = textStyle === "catalog-row";
    chip.className = "sc-calendar-thumbnail-event-chip";
    chip.dataset.elementId = "calendar-thumbnail-event-chip";
    chip.dataset.eventKind = kind;
    chip.dataset.selected = selected ? "true" : "false";
    chip.dataset.textStyle = catalogText ? "catalog-row" : "default";
    chip.dataset.sizeTierSupport = "all-eight";
    chip.dataset.geometryException = "thumbnail-media-16:9";
    chip.dataset.thumbnailRatio = "16:9";
    chip.setAttribute("aria-label", [label, status].filter(Boolean).join(", "));

    const media = document.createElement("span");
    media.className = "sc-calendar-thumbnail-event-chip__media";
    media.dataset.thumbnailRatio = "16:9";
    if (thumbnailSrc) {
      const image = document.createElement("img");
      image.className = "sc-calendar-thumbnail-event-chip__image";
      image.src = thumbnailSrc;
      image.alt = thumbnailAlt || label + " thumbnail";
      image.loading = "lazy";
      image.decoding = "async";
      media.append(image);
    } else {
      media.classList.add("is-placeholder");
      media.setAttribute("role", "img");
      media.setAttribute("aria-label", thumbnailAlt || label + " thumbnail");
      const mountain = window.StudioThumbnailArtwork?.createDetailed?.(
        0,
        "sc-calendar-thumbnail-event-chip__mountain-art"
      );
      media.innerHTML = mountain || PLACEHOLDER;
    }

    const body = document.createElement("span");
    body.className = "sc-calendar-thumbnail-event-chip__body";

    const title = document.createElement("span");
    title.className = "sc-calendar-thumbnail-event-chip__label";
    title.textContent = label;
    if (catalogText) {
      title.classList.add("sc-video-catalog-option__title");
      body.classList.add("sc-calendar-thumbnail-event-chip__body--catalog-row");
    }
    body.append(title);

    if (status) {
      const state = document.createElement("span");
      state.className = "sc-calendar-thumbnail-event-chip__status";
      state.textContent = status;
      if (catalogText) {
        state.classList.add("sc-video-catalog-option__tags");
        state.dataset.catalogStatus = "true";
      }
      body.append(state);
    }

    chip.append(media, body);
    return chip;
  }

  window.StudioCalendarThumbnailEventChip = Object.freeze({ create });
})();

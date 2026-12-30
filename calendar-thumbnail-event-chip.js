(() => {
  "use strict";

  const PLACEHOLDER = window.StudioThumbnailArtwork.createPlaceholder(0, "sc-calendar-thumbnail-event-chip__placeholder-art");

  function create({
    label = "CALENDAR EVENT",
    thumbnailSrc = "",
    thumbnailAlt = "",
    status = "",
    kind = "publish",
    selected = false,
    onClick = null
  } = {}) {
    const chip = document.createElement(onClick ? "button" : "div");
    if (onClick) {
      chip.type = "button";
      chip.addEventListener("click", onClick);
    } else {
      chip.setAttribute("role", "group");
    }

    chip.className = "sc-calendar-thumbnail-event-chip";
    chip.dataset.elementId = "calendar-thumbnail-event-chip";
    chip.dataset.eventKind = kind;
    chip.dataset.selected = selected ? "true" : "false";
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
      media.setAttribute("aria-label", thumbnailAlt || label + " thumbnail placeholder");
      media.innerHTML = PLACEHOLDER;
    }

    const body = document.createElement("span");
    body.className = "sc-calendar-thumbnail-event-chip__body";

    const title = document.createElement("span");
    title.className = "sc-calendar-thumbnail-event-chip__label";
    title.textContent = label;
    body.append(title);

    if (status) {
      const state = document.createElement("span");
      state.className = "sc-calendar-thumbnail-event-chip__status";
      state.textContent = status;
      body.append(state);
    }

    chip.append(media, body);
    return chip;
  }

  window.StudioCalendarThumbnailEventChip = Object.freeze({ create });
})();

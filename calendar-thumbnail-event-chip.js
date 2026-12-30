(() => {
  "use strict";

  // Self-contained 16:9 mountain-and-moon artwork. It deliberately does not
  // depend on another script loading first and contains no generic image icon.
  const MOUNTAIN_ART = '<svg class="sc-calendar-thumbnail-event-chip__mountain-art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mountain landscape beneath a moon" focusable="false">' +
    '<defs><linearGradient id="sc-calendar-mountain-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#24364A"/><stop offset="1" stop-color="#71879A"/></linearGradient><linearGradient id="sc-calendar-mountain-front" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#344C59"/><stop offset="1" stop-color="#172B35"/></linearGradient></defs>' +
    '<rect width="160" height="90" fill="url(#sc-calendar-mountain-sky)"/>' +
    '<circle class="sc-calendar-thumbnail-event-chip__moon" cx="119" cy="22" r="10" fill="#F4E8C8"/>' +
    '<path d="M0 61 27 31 43 48 69 18 99 53 119 34 160 67V90H0Z" fill="#526B78"/>' +
    '<path d="m27 31 8 10-8-3-8 8Zm42-13 12 15-12-5-10 8Zm50 16 9 11-9-4-8 7Z" fill="#D6DEE0" opacity=".88"/>' +
    '<path d="M0 70 34 46 57 67 91 38 123 69 145 52 160 63V90H0Z" fill="#344D59"/>' +
    '<path d="M0 82 29 61 51 76 82 55 109 77 136 60 160 75V90H0Z" fill="url(#sc-calendar-mountain-front)"/>' +
    '<path d="M0 84 29 67 51 80 82 61 109 82 136 66 160 80" fill="none" stroke="#A7B5B7" stroke-width="1.2" opacity=".55"/>' +
    '<path d="M0 87Q35 78 66 86T160 84V90H0Z" fill="#142630"/>' +
    '</svg>';

  const BADGE_ICONS = Object.freeze({
    calendar: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3" width="12" height="11" rx="1" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5 1.8v3M11 1.8v3M2 6h12" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    clock: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4v4l2.5 1.5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    eye: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1 8s2.4-4 7-4 7 4 7 4-2.4 4-7 4-7-4-7-4Z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="8" cy="8" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',
    check: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  });

  function createBadge(badge, index) {
    const item = typeof badge === "string" ? { label: badge } : (badge || {});
    const node = document.createElement("span");
    node.className = "sc-calendar-thumbnail-event-chip__catalog-badge vt-studio-split-left-spectrum-tag";
    node.dataset.badgeIndex = String(index);
    if (item.tone) node.dataset.tone = item.tone;
    if (item.icon && BADGE_ICONS[item.icon]) {
      const icon = document.createElement("span");
      icon.className = "sc-calendar-thumbnail-event-chip__badge-icon vt-studio-split-left-spectrum-tag__icon";
      icon.innerHTML = BADGE_ICONS[item.icon];
      node.append(icon);
    }
    const text = document.createElement("span");
    text.className = "sc-calendar-thumbnail-event-chip__badge-text vt-studio-split-left-spectrum-tag__text";
    text.textContent = item.label || "";
    node.append(text);
    return node;
  }

  function create({
    label = "CALENDAR EVENT",
    thumbnailSrc = "",
    thumbnailAlt = "",
    status = "",
    badges = [],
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
    const resolvedBadges = Array.isArray(badges) ? badges.slice() : [];
    if (!resolvedBadges.length && status) resolvedBadges.push({ label: status, icon: "check" });

    chip.className = "sc-calendar-thumbnail-event-chip";
    chip.dataset.elementId = "calendar-thumbnail-event-chip";
    chip.dataset.eventKind = kind;
    chip.dataset.selected = selected ? "true" : "false";
    chip.dataset.textStyle = catalogText ? "catalog-row" : "default";
    chip.dataset.sizeTierSupport = "all-eight";
    chip.dataset.geometryException = "thumbnail-media-16:9";
    chip.dataset.thumbnailRatio = "16:9";
    chip.setAttribute("aria-label", [label, ...resolvedBadges.map((badge) => typeof badge === "string" ? badge : badge?.label)].filter(Boolean).join(", "));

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
      media.setAttribute("aria-label", thumbnailAlt || label + " mountain thumbnail");
      media.innerHTML = MOUNTAIN_ART;
    }

    const body = document.createElement("span");
    body.className = "sc-calendar-thumbnail-event-chip__body";

    const title = document.createElement("span");
    title.className = catalogText
      ? "sc-calendar-thumbnail-event-chip__catalog-title sc-video-catalog-option__title"
      : "sc-calendar-thumbnail-event-chip__label";
    title.textContent = label;

    if (catalogText) {
      body.classList.add("sc-calendar-thumbnail-event-chip__catalog-surface");
      const badgeRow = document.createElement("span");
      badgeRow.className = "sc-calendar-thumbnail-event-chip__catalog-badges sc-video-catalog-option__tags";
      resolvedBadges.forEach((badge, index) => badgeRow.append(createBadge(badge, index)));
      body.append(title, badgeRow);
    } else {
      body.append(title);
      if (resolvedBadges.length) {
        const state = document.createElement("span");
        state.className = "sc-calendar-thumbnail-event-chip__status";
        state.textContent = resolvedBadges.map((badge) => typeof badge === "string" ? badge : badge?.label).filter(Boolean).join(" · ");
        body.append(state);
      }
    }

    chip.append(media, body);
    return chip;
  }

  window.StudioCalendarThumbnailEventChip = Object.freeze({ create });
})();

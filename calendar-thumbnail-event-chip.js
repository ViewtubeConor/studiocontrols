(() => {
  "use strict";

  // Self-contained 16:9 mountain-and-moon artwork. It deliberately does not
  // depend on another script loading first and contains no generic image icon.
  const MOUNTAIN_ART = '<svg class="sc-calendar-thumbnail-event-chip__mountain-art" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="160" height="90" fill="#FA618A"/><circle cx="124" cy="24" r="10" fill="#C0F240"/><path d="M0 90 L0 66 L34 38 L62 62 L92 34 L160 80 L160 90 Z" fill="#C0F240"/></svg>';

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

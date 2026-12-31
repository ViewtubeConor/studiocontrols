(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive-family="square-icon-badges"]')) return;

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);
  const icon = (name) => window.StudioIcon?.markup(name) || "";
  const rail = (name, side) => window.StudioRailElements.iconRailMarkup({
    iconMarkup: icon(name),
    side: side === "left" ? "start" : "end"
  });
  const faceMarkup = (label, subtitle = "") =>
    '<span class="sc-split-label sc-face" data-vt-studio-button-face data-text-base="' +
    escapeHTML(label) + '" data-text-subtitle="' + escapeHTML(subtitle) + '">' +
    escapeHTML(label) + '</span>';

  const splitBadgeMarkup = ({ label = "", split = "none", leftIcon = "layers", rightIcon = "check" } = {}) => {
    const left = split === "left" || split === "double" ? rail(leftIcon, "left") : "";
    const right = split === "right" || split === "double" ? rail(rightIcon, "right") : "";
    return '<span class="sc-control sc-split-shell sc-button sc-split-control sc-scope sc-studio-split-badge" ' +
      'data-primitive="StudioSplitBadge" data-vt-studio-control="true" data-vt-studio-split="' + split +
      '" data-split="' + split + '" data-size="standard" aria-label="' + escapeHTML(label) + '">' +
      left + faceMarkup(label) + right + '</span>';
  };

  function makeSection(title, family, description, body) {
    const section = document.createElement("section");
    section.className = "sc-section sc-badge-family sc-scope";
    section.dataset.size = "standard";
    section.dataset.primitiveFamily = family;
    section.innerHTML = '<div class="sc-section-head"><h2>' + title + '</h2><p>' + description + '</p></div>' + body;
    host.append(section);
    return section;
  }

  makeSection(
    "Square Icon Badges",
    "square-icon-badges",
    "INFORMATIONAL SQUARE ICON ELEMENTS · SHARED SQUARE BUTTON GEOMETRY",
    '<div class="sc-square-icon-family sc-badge-specimen-grid">' +
      ["bell", "check", "info", "settings", "refresh", "download"].map((name) =>
        '<span class="sc-control sc-button sc-square-icon-button sc-square-icon-badge sc-scope" ' +
        'data-primitive="StudioSquareIconBadge" data-vt-studio-control="true" data-size="standard" ' +
        'aria-label="' + name + '" role="img"><span class="sc-square-icon-stage">' + icon(name) +
        '</span></span>'
      ).join("") +
    '</div>'
  );

  makeSection(
    "Studio Split Badges",
    "studio-split-badges",
    "ONE INFORMATIONAL BADGE · NONE / LEFT / RIGHT / DOUBLE",
    '<div class="sc-badge-variant-list">' +
      ["none", "left", "right", "double"].map((split) =>
        '<div class="sc-badge-variant"><span class="sc-badge-caption">' + split.toUpperCase() +
        '</span>' + splitBadgeMarkup({ label: "PINNED", split }) + '</div>'
      ).join("") +
    '</div>'
  );

  // These three fixed 16px icon badges are copied from the Video Catalog open-row
  // treatment. The icons are decorative; the complete badge exposes one image name.
  const videoCatalogIconBadge = (iconName, value, accessibleName, size = "16px") =>
    '<span class="vt-studio-split-left-spectrum-tag' + (size === "20px" ? ' is-20px' : '') +
      '" data-catalog-tag-size="' + size + '" role="img" aria-label="' + escapeHTML(accessibleName) + '">' +
      '<span class="vt-studio-split-left-spectrum-tag__icon" aria-hidden="true">' + icon(iconName) + '</span>' +
      '<span class="vt-studio-split-left-spectrum-tag__text" aria-hidden="true">' + escapeHTML(value) + '</span>' +
    '</span>';

  const catalogBadgeValues = [
    ["eye", "128K", "128K views"],
    ["clock", "12:48", "Length 12:48"],
    ["calendar", "12/18/26", "Published 12/18/26"]
  ];
  const catalogBadgeRow = (size) =>
    '<div class="sc-badge-video-catalog-tags__row" data-catalog-tag-size="' + size + '">' +
      catalogBadgeValues.map(([iconName, value, accessibleName]) =>
        videoCatalogIconBadge(iconName, value, accessibleName, size)
      ).join("") +
    '</div>';

  makeSection(
    "Video Catalog Icon Badges",
    "video-catalog-icon-badges",
    "VIEWS · VIDEO LENGTH · PUBLISH DATE · 16PX AND 20PX BADGE BRACKETS",
    '<div class="sc-badge-video-catalog-tags" aria-label="Video catalog metadata badge specimens">' +
      catalogBadgeRow("16px") +
      catalogBadgeRow("20px") +
    '</div>'
  );

  // split-left-two-line remains a supported legacy alias; actual text format is global.
  const switchMarkup = ({
    label = "",
    secondaryLabel = "",
    variant = "split-left",
    checked = false,
    switchLabel = label,
    id = ""
  } = {}) => {
    const split = variant === "single" || variant === "two-line" ? "none" :
      variant === "split-right" ? "right" : "left";
    const left = split === "left" ? rail("check", "left") : "";
    const right = split === "right" ? rail("check", "right") : "";
    const switchButton =
      '<button class="sc-binary-control sc-binary-switch is-round is-color-swap' + (checked ? " is-on" : "") + ' sc-studio-badge-switch__toggle" ' +
      'type="button" data-vt-studio-control="true" data-size="compact" data-control-kind="switch" ' +
      'data-skin="color-swap" data-shape="round" role="switch" aria-label="' + escapeHTML(switchLabel) +
      '" aria-checked="' + String(checked) + '" aria-pressed="' + String(checked) +
      '" data-state="' + (checked ? "on" : "off") + '" data-badge-switch-id="' + escapeHTML(id) +
      '"><span class="sc-binary-switch-handle" aria-hidden="true"></span></button>';
    return '<div class="sc-control sc-split-shell sc-button sc-split-control sc-scope sc-studio-badge-switch" ' +
      'data-primitive="StudioBadgeSwitch" data-variant="' + variant + '" data-split="' + split +
      '" data-size="standard" role="group" aria-label="' + escapeHTML(label) + '">' +
      left + faceMarkup(label, secondaryLabel) + right + switchButton + '</div>';
  };

  const composition = makeSection(
    "Badge Switch",
    "badge-switch-composition",
    "INFORMATIONAL BADGE + INDEPENDENT COLOR-SWAP SWITCH",
    '<p class="sc-badge-intro">The badge is informational. Only the compact round switch changes state.</p>' +
    '<div class="sc-badge-switch-list">' +
      switchMarkup({ label:"NOTIFICATIONS", variant:"split-left", checked:true, id:"notifications" }) +
      switchMarkup({ label:"AUTO PUBLISH", secondaryLabel:"SHOWS AT THE TOP", variant:"split-left", checked:false, id:"auto-publish" }) +
      switchMarkup({ label:"SYNC STATUS", variant:"split-right", checked:true, id:"sync-status" }) +
      switchMarkup({ label:"SETTINGS + SOURCE", variant:"single", checked:false, id:"settings-source" }) +
      switchMarkup({ label:"PINNED", secondaryLabel:"SHOWS AT THE TOP", variant:"two-line", checked:true, id:"pinned" }) +
    '</div>'
  );

  composition.addEventListener("click", (event) => {
    const toggle = event.target.closest(".sc-studio-badge-switch__toggle");
    if (!toggle || toggle.disabled) return;
    const next = toggle.getAttribute("aria-checked") !== "true";
    toggle.classList.toggle("is-on", next);
    toggle.setAttribute("aria-checked", String(next));
    toggle.setAttribute("aria-pressed", String(next));
    toggle.dataset.state = next ? "on" : "off";
    toggle.dispatchEvent(new CustomEvent("studio-badge-switch-change", {
      bubbles: true,
      detail: { checked: next, id: toggle.dataset.badgeSwitchId }
    }));
  });

  function createBadgeSwitch({
    label = "",
    secondaryLabel = "",
    variant = "split-left",
    checked,
    defaultChecked = false,
    onCheckedChange = () => {},
    switchLabel = label,
    disabled = false
  } = {}) {
    const controlled = checked !== undefined;
    let localChecked = Boolean(defaultChecked);
    const wrapper = document.createElement("div");
    wrapper.innerHTML = switchMarkup({
      label, secondaryLabel, variant,
      checked: controlled ? Boolean(checked) : localChecked,
      switchLabel,
      id: "api"
    });
    const element = wrapper.firstElementChild;
    const toggle = element.querySelector(".sc-studio-badge-switch__toggle");
    toggle.disabled = Boolean(disabled);
    toggle.addEventListener("click", () => {
      const next = toggle.getAttribute("aria-checked") !== "true";
      if (!controlled) localChecked = next;
      onCheckedChange(next);
      if (!controlled) setChecked(next);
    });
    function setChecked(next) {
      const value = Boolean(next);
      if (!controlled) localChecked = value;
      toggle.classList.toggle("is-on", value);
      toggle.setAttribute("aria-checked", String(value));
      toggle.setAttribute("aria-pressed", String(value));
      toggle.dataset.state = value ? "on" : "off";
    }
    return {
      element,
      setChecked,
      get checked() { return toggle.getAttribute("aria-checked") === "true"; }
    };
  }

  // ── Split Stat Badges (content-width horizontal split composition) ──
  const splitStatBadgeMarkup = ({ label = "views", value = "1000", bottom = "white", top = "color", tone = "coral" } = {}) => {
    const attrs = [];
    if (bottom === "black") attrs.push('data-bottom="black"');
    if (top === "black") {
      attrs.push('data-top="black"');
      attrs.push('data-tone="' + escapeHTML(tone) + '"');
    }
    return '<span class="sc-split-stat-badge sc-scope" data-primitive="StudioSplitStatBadge" ' +
      'data-size="standard" role="img" aria-label="' + escapeHTML(label) + ': ' + escapeHTML(value) + '" ' +
      attrs.join(" ") + '>' +
      '<span class="sc-split-stat-badge__top">' + escapeHTML(label) + '</span>' +
      '<span class="sc-split-stat-badge__bottom">' + escapeHTML(value) + '</span>' +
      '</span>';
  };

  const segmentedStatBadgeMarkup = ({ bottom = "white", top = "color" } = {}) => {
    const attrs = [];
    if (bottom === "black") attrs.push('data-bottom="black"');
    if (top === "black") attrs.push('data-top="black"');
    const segs = [
      ["coral", "views", "1000"],
      ["yellow", "likes", "100"],
      ["cyan", "shares", "10"]
    ];
    return '<div class="sc-segmented-stat-badge sc-scope" data-primitive="StudioSegmentedStatBadge" ' +
      'data-size="standard" role="group" aria-label="Views 1000, Likes 100, Shares 10" ' +
      attrs.join(" ") + '>' +
      segs.map(([tone, label, value]) =>
        '<div class="sc-segmented-stat-badge__seg" data-tone="' + tone + '">' +
        '<span class="sc-segmented-stat-badge__top">' + label + '</span>' +
        '<span class="sc-segmented-stat-badge__bottom">' + value + '</span>' +
        '</div>'
      ).join("") +
      '</div>';
  };

  makeSection(
    "Split Stat Badges",
    "split-stat-badges",
    "CONTENT-WIDTH HORIZONTAL SPLIT · LABEL / NUMERICAL VALUE · CORAL · BLACK-BOTTOM · BLACK-TOP VARIANTS",
    '<div class="sc-split-stat-specimen-row">' +
      '<div class="sc-split-stat-specimen"><span class="sc-badge-caption">CORAL TOP / WHITE BOTTOM</span>' +
        splitStatBadgeMarkup({ label: "views", value: "1000" }) + '</div>' +
      '<div class="sc-split-stat-specimen"><span class="sc-badge-caption">BLACK BOTTOM</span>' +
        splitStatBadgeMarkup({ label: "views", value: "1000", bottom: "black" }) + '</div>' +
      '<div class="sc-split-stat-specimen"><span class="sc-badge-caption">BLACK TOP + CORAL TEXT</span>' +
        splitStatBadgeMarkup({ label: "views", value: "1000", top: "black", tone: "coral" }) + '</div>' +
    '</div>'
  );

  makeSection(
    "Segmented Split Stat Badges",
    "segmented-split-stat-badges",
    "VIEWS · LIKES · SHARES · CORAL / YELLOW / CYAN · WHITE-BOTTOM · BLACK-BOTTOM · BLACK-TOP",
    '<div class="sc-split-stat-specimen-row">' +
      '<div class="sc-split-stat-specimen"><span class="sc-badge-caption">COLORED TOPS / WHITE BOTTOM</span>' +
        segmentedStatBadgeMarkup() + '</div>' +
      '<div class="sc-split-stat-specimen"><span class="sc-badge-caption">COLORED TOPS / BLACK BOTTOM</span>' +
        segmentedStatBadgeMarkup({ bottom: "black" }) + '</div>' +
      '<div class="sc-split-stat-specimen"><span class="sc-badge-caption">BLACK TOPS + COLORED TEXT</span>' +
        segmentedStatBadgeMarkup({ top: "black" }) + '</div>' +
    '</div>'
  );

  window.StudioBadges = Object.freeze({ splitBadgeMarkup, createBadgeSwitch, splitStatBadgeMarkup, segmentedStatBadgeMarkup });
})();

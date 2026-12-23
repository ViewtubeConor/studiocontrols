/**
 * StudioButton — the single-face Studio button primitive.
 *
 * One native button owns the single outer perimeter. The face reuses the shared
 * split-control anatomy in `none` mode, so a plain action button and a split
 * button cannot drift apart: same perimeter, same primary face, same type scale,
 * same focus outline. Rails are never added, so the shell keeps one column.
 *
 * Label is a fixed face label. Pass a subtitle to use the shared two-line
 * button face; omit it for a single-line label.
 *
 *   const button = StudioButton.create({ label: "CREATE", type: "submit" });
 *   host.append(button);
 *
 * Markup-only consumers (template strings) can use StudioButton.markup.
 */
(() => {
  "use strict";

  const escapeHTML = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const attributeString = (attributes) => Object.entries(attributes && typeof attributes === "object" ? attributes : {})
    .filter(([, value]) => value !== false && value !== null && value !== undefined)
    .map(([name, value]) => (value === true || value === "" ? ` ${name}` : ` ${name}="${escapeHTML(value)}"`))
    .join("");

  function buttonMarkup({
    label = "",
    subtitle = "",
    type = "button",
    size = "standard",
    disabled = false,
    className = "",
    ariaLabel = "",
    attributes = {},
  } = {}) {
    const classes = ["sc-control", "sc-split-shell", "sc-split-control", "sc-button", "sc-studio-button", className]
      .filter(Boolean)
      .join(" ");
    const spoken = String(ariaLabel || [label, subtitle].filter(Boolean).join(" ")).trim();
    // data-studio-button-label is the stable hook: consumers may swap the visible
    // label (for example a pending "ADDING" state) without rebuilding the face.
    const face = subtitle
      ? `<span class="sc-split-label sc-face" data-vt-studio-button-face data-text-format="two-line"><span class="sc-text-title" data-studio-button-label>${escapeHTML(label)}</span><span class="sc-text-subtitle">${escapeHTML(subtitle)}</span></span>`
      : `<span class="sc-split-label sc-face" data-vt-studio-button-face><span data-studio-button-label>${escapeHTML(label)}</span></span>`;
    return `<button class="${classes}" type="${escapeHTML(type)}" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="none" data-split="none" data-size="${escapeHTML(size)}"${spoken ? ` aria-label="${escapeHTML(spoken)}"` : ""}${disabled ? " disabled" : ""}${attributeString(attributes)}>${face}</button>`;
  }

  function createButton(options = {}) {
    const template = document.createElement("template");
    template.innerHTML = buttonMarkup(options).trim();
    return template.content.firstElementChild;
  }

  globalThis.StudioButton = Object.freeze({ create: createButton, markup: buttonMarkup });
})();

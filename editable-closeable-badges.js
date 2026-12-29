/**
 * Editable closeable tag.
 * The existing Tags subgroup 2 closeable badge is the literal DOM/CSS template.
 * The pencil is inserted immediately before its existing X button and uses the
 * exact same .sc-closeable-badge__close class; no second circle style is defined.
 */
(() => {
  "use strict";
  if (typeof document === "undefined") return;

  const SOURCE_SELECTOR = '#direct-primitives [data-primitive="StudioCloseableBadge"] .sc-closeable-badge-slot:not([data-variant="editable"])';
  const PENCIL_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="m2 10 1.1-3.1L8.7 1.3a1.1 1.1 0 0 1 1.6 0l.1.1a1.1 1.1 0 0 1 0 1.6L4.8 9.6 2 10Z"/><path d="m7.8 2.2 2 2"/></svg>';

  const createEditableBadge = ({
    label = "EDITABLE TAG",
    onLabelChange = () => {},
    onRemove = () => {},
    className = ""
  } = {}) => {
    const sourceSlot = document.querySelector(SOURCE_SELECTOR);
    if (!sourceSlot) return null;

    // Clone subgroup 2's existing closeable badge. Its pill, label and X remain
    // the original production markup and inherit the original source stylesheet.
    const slot = sourceSlot.cloneNode(true);
    slot.dataset.variant = "editable";
    if (className) slot.classList.add(...String(className).split(/\s+/).filter(Boolean));

    const badge = slot.querySelector(".sc-closeable-badge");
    const labelNode = slot.querySelector(".sc-closeable-badge__label");
    const close = slot.querySelector(".sc-closeable-badge__close");
    if (!badge || !labelNode || !close) return null;

    const initialLabel = String(label ?? "").trim();
    badge.dataset.badge = initialLabel;
    labelNode.textContent = initialLabel;
    close.dataset.action = "remove";
    close.setAttribute("aria-label", `Remove ${initialLabel}`);

    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = close.className;
    edit.dataset.action = "edit";
    edit.setAttribute("aria-label", `Edit ${initialLabel}`);
    edit.innerHTML = PENCIL_ICON;
    close.before(edit);

    const setLabel = (nextLabel) => {
      const value = String(nextLabel ?? "").trim();
      if (!value) return false;
      const previousLabel = badge.dataset.badge;
      if (value === previousLabel) return true;
      badge.dataset.badge = value;
      labelNode.textContent = value;
      edit.setAttribute("aria-label", `Edit ${value}`);
      close.setAttribute("aria-label", `Remove ${value}`);
      badge.dispatchEvent(new CustomEvent("sc-badge-edit", {
        bubbles: true,
        detail: { previousLabel, label: value }
      }));
      onLabelChange(value, previousLabel);
      return true;
    };

    let input = null;
    const finishEditing = (save) => {
      if (!input) return;
      const current = input;
      input = null;
      if (save) setLabel(current.value);
      labelNode.hidden = false;
      current.remove();
    };

    const startEditing = () => {
      if (input || badge.dataset.fading === "true") return;
      input = document.createElement("input");
      input.type = "text";
      input.className = "sc-closeable-badge__input";
      input.value = badge.dataset.badge;
      input.setAttribute("aria-label", `Edit tag text: ${badge.dataset.badge}`);
      labelNode.hidden = true;
      labelNode.after(input);
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          event.preventDefault();
          finishEditing(true);
        } else if (event.key === "Escape") {
          event.preventDefault();
          finishEditing(false);
        }
      });
      input.addEventListener("blur", () => finishEditing(true), { once: true });
      input.focus();
      input.select();
    };

    // The base specimen delegates clicks from this section to its original X
    // class. Stop only the pencil click so the shared class cannot trigger removal.
    edit.addEventListener("click", (event) => {
      event.stopPropagation();
      startEditing();
    });
    close.addEventListener("click", () => onRemove(badge.dataset.badge));

    return {
      element: slot,
      setLabel,
      edit: startEditing,
      get label() { return badge.dataset.badge; }
    };
  };

  const mountEditableBadge = () => {
    const section = document.querySelector('#direct-primitives [data-primitive="StudioCloseableBadge"]');
    const row = section?.querySelector(".sc-closeable-badge-row");
    if (!row || row.querySelector('[data-variant="editable"]')) return null;
    const editable = createEditableBadge({ label: "EDITABLE TAG" });
    if (!editable) return null;
    row.append(editable.element);
    return editable;
  };

  globalThis.StudioCloseableBadges = Object.freeze({
    ...(globalThis.StudioCloseableBadges || {}),
    createEditableBadge,
    mountEditableBadge
  });

  const mount = () => mountEditableBadge();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

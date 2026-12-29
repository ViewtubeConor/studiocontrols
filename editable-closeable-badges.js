/**
 * Editable closeable badge variants.
 * Extends the canonical StudioCloseableBadges API without changing its original specimen.
 * The ranked variant accepts ViewTube's resolved rankColor, or uses the synchronized
 * standalone palette adapter when running inside the Studio Controls reference library.
 */
(() => {
  "use strict";
  if (typeof document === "undefined") return;
  const base = globalThis.StudioCloseableBadges;
  if (!base) return;

  const X_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>';
  const PENCIL_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 8.9 8.55 2.35a1.05 1.05 0 0 1 1.48 0l.22.22a1.05 1.05 0 0 1 0 1.48L3.7 10.6 1.7 11z"/><path d="m7.8 3.1 1.1 1.1M2 8.9l1.1 1.1"/></svg>';

  const makeAction = (action, label, markup) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = action === "edit"
      ? "sc-closeable-badge__close sc-closeable-badge__edit"
      : "sc-closeable-badge__close sc-closeable-badge__remove";
    button.setAttribute("aria-label", `${action === "edit" ? "Edit" : "Remove"} ${label}`);
    button.innerHTML = markup;
    return button;
  };

  const createBadge = ({ label, rank, rankColor, onLabelChange, onRemove, onRankChange, className, disabled }) => {
    const initialLabel = String(label ?? "");
    const slot = document.createElement("span");
    slot.className = `sc-closeable-badge-slot sc-closeable-badge-slot--editable ${className || ""}`.trim();
    slot.dataset.variant = rank === undefined ? "editable" : "ranked-editable";

    const badge = document.createElement("span");
    badge.className = "sc-closeable-badge sc-closeable-badge--editable";
    badge.dataset.badge = initialLabel;
    if (disabled) badge.dataset.disabled = "true";

    const labelNode = document.createElement("span");
    labelNode.className = "sc-closeable-badge__label";
    labelNode.textContent = initialLabel;
    badge.append(labelNode);

    const edit = makeAction("edit", initialLabel, PENCIL_ICON);
    const close = makeAction("remove", initialLabel, X_ICON);
    edit.disabled = close.disabled = Boolean(disabled);
    badge.append(edit, close);

    let rankNode = null;
    if (rank !== undefined) {
      rankNode = document.createElement("span");
      rankNode.className = "sc-closeable-badge__rank";
      rankNode.textContent = String(rank);
      rankNode.style.setProperty("--cb-rank-color", rankColor);
      rankNode.setAttribute("role", "img");
      rankNode.setAttribute("aria-label", `Tag rank ${rank}`);
      rankNode.title = `Tag rank #${rank}`;
      badge.append(rankNode);
    }
    slot.append(badge);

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
        bubbles: true, detail: { previousLabel, label: value }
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
      if (disabled || input) return;
      input = document.createElement("input");
      input.type = "text";
      input.className = "sc-closeable-badge__input";
      input.value = badge.dataset.badge;
      input.setAttribute("aria-label", `Edit badge label: ${badge.dataset.badge}`);
      labelNode.hidden = true;
      labelNode.after(input);
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") { event.preventDefault(); finishEditing(true); }
        if (event.key === "Escape") { event.preventDefault(); finishEditing(false); }
      });
      input.addEventListener("blur", () => finishEditing(true), { once: true });
      input.focus();
      input.select();
    };

    const remove = () => {
      if (disabled || badge.dataset.swapping === "true" || badge.dataset.fading === "true") return;
      const reduced = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      const finish = () => {
        badge.dataset.fading = "true";
        let removed = false;
        const detach = () => {
          if (removed) return;
          removed = true;
          badge.dispatchEvent(new CustomEvent("sc-badge-remove", {
            bubbles: true, detail: { label: badge.dataset.badge }
          }));
          try { onRemove(badge.dataset.badge); } finally { slot.remove(); }
        };
        if (reduced) { detach(); return; }
        badge.addEventListener("transitionend", (event) => {
          if (event.target === badge && event.propertyName === "opacity") detach();
        }, { once: true });
        setTimeout(detach, 1100);
      };
      if (reduced) { finish(); return; }
      badge.dataset.swapping = "true";
      close.dataset.swapping = "true";
      close.addEventListener("animationend", finish, { once: true });
    };

    edit.addEventListener("click", startEditing);
    close.addEventListener("click", remove);

    const setRank = (nextRank, nextColor) => {
      if (!rankNode) return false;
      const color = nextColor || globalThis.StudioTagRankColors?.getTagRankColor(nextRank);
      if (!Number.isInteger(nextRank) || nextRank < 1 || nextRank > 100 || !color) return false;
      rankNode.textContent = String(nextRank);
      rankNode.style.setProperty("--cb-rank-color", color);
      rankNode.setAttribute("aria-label", `Tag rank ${nextRank}`);
      rankNode.title = `Tag rank #${nextRank}`;
      onRankChange(nextRank, color);
      return true;
    };

    return {
      element: slot,
      setLabel,
      setRank,
      edit: startEditing,
      remove,
      get label() { return badge.dataset.badge; },
      get rank() { return rankNode ? Number(rankNode.textContent) : undefined; }
    };
  };

  const createEditableBadge = ({
    label = "", onLabelChange = () => {}, onRemove = () => {},
    className = "", disabled = false
  } = {}) => createBadge({ label, onLabelChange, onRemove, className, disabled });

  const createRankedEditableBadge = ({
    label = "", rank, rankColor, onLabelChange = () => {}, onRemove = () => {},
    onRankChange = () => {}, className = "", disabled = false
  } = {}) => {
    const color = rankColor || globalThis.StudioTagRankColors?.getTagRankColor(rank);
    if (!Number.isInteger(rank) || rank < 1 || rank > 100 || !color) {
      throw new RangeError("Ranked closeable badges require an integer rank from 1 to 100 and a valid rank color.");
    }
    return createBadge({ label, rank, rankColor: color, onLabelChange, onRemove, onRankChange, className, disabled });
  };

  const mountEditableBadgeShowcase = (host = document.querySelector("#direct-primitives")) => {
    if (!host || host.querySelector('[data-primitive="StudioEditableCloseableBadges"]')) return null;
    const section = document.createElement("section");
    section.className = "sc-section sc-closeable-badge-variants";
    section.dataset.primitive = "StudioEditableCloseableBadges";
    section.dataset.size = "standard";
    section.innerHTML = '<div class="sc-section-head"><h2>Editable Closeable Badges</h2><p>EDIT / REMOVE · OPTIONAL TAG RANK INDICATOR</p></div><div class="sc-closeable-badge-variants__body"><div class="sc-closeable-badge-variant"><span class="sc-badge-caption">EDITABLE · TWO ACTION CIRCLES</span><div class="sc-closeable-badge-variant__stage" data-example="editable"></div></div><div class="sc-closeable-badge-variant"><span class="sc-badge-caption">RANKED · THREE CIRCLES</span><div class="sc-closeable-badge-variant__stage" data-example="ranked"></div></div></div>';
    const editable = createEditableBadge({ label: "NAPOLEONIC HISTORY" });
    const ranked = createRankedEditableBadge({ label: "MILITARY STRATEGY", rank: 8 });
    section.querySelector('[data-example="editable"]').append(editable.element);
    section.querySelector('[data-example="ranked"]').append(ranked.element);
    host.append(section);
    return section;
  };

  globalThis.StudioCloseableBadges = Object.freeze({
    ...base,
    createEditableBadge,
    createRankedEditableBadge,
    mountEditableBadgeShowcase
  });
  const mount = () => mountEditableBadgeShowcase();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

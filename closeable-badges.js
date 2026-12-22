/**
 * Closeable badge: one specimen that inherits the currently selected global size tier.
 * Borderless primary pill, pale-primary label, secondary close circle with a primary X
 * (Library X2 ratios, all relative to the badge height). Clicking the circle swaps its
 * colors three times, then the badge fades out over 1s and is removed.
 * Label typography uses the same global tokens as a button, so a badge and a button with
 * the same text line up in size, weight and position.
 */
(() => {
  if (typeof document === "undefined") return;
  const LABEL = "CLOSEABLE";
  const X_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>';

  const badgeMarkup = () => `<span class="sc-closeable-badge-slot"><span class="sc-closeable-badge" data-badge="${LABEL}"><span class="sc-closeable-badge__label">${LABEL}</span><button class="sc-closeable-badge__close" type="button" aria-label="Remove ${LABEL}">${X_ICON}</button></span></span>`;
  const specimenMarkup = () => badgeMarkup();

  const removeBadge = (badge) => {
    const slot = badge.closest(".sc-closeable-badge-slot");
    badge.dispatchEvent(new CustomEvent("sc-badge-remove", { bubbles: true, detail: { label: badge.dataset.badge } }));
    slot?.remove();
  };

  const closeBadge = (close) => {
    const badge = close.closest(".sc-closeable-badge");
    if (!badge || badge.dataset.swapping === "true" || badge.dataset.fading === "true") return;
    const reduce = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    badge.dataset.swapping = "true";
    const fade = () => {
      badge.dataset.fading = "true";
      if (reduce) { removeBadge(badge); return; }
      let done = false;
      const finish = () => { if (!done) { done = true; removeBadge(badge); } };
      badge.addEventListener("transitionend", (event) => {
        if (event.target === badge && event.propertyName === "opacity") finish();
      });
      setTimeout(finish, 1300);
    };
    if (reduce) { fade(); return; }
    close.dataset.swapping = "true";
    close.addEventListener("animationend", fade, { once: true });
  };

  const mountCloseableBadges = (host = document.querySelector("#direct-primitives")) => {
    if (!host || host.querySelector('[data-primitive="StudioCloseableBadge"]')) return null;
    const section = document.createElement("section");
    section.className = "sc-section sc-closeable-badges";
    section.dataset.primitive = "StudioCloseableBadge";
    section.innerHTML = `
      <div class="sc-section-head">
        <h2>Closeable badges</h2>
      </div>
      <div class="sc-closeable-badges__body">
        <div class="sc-closeable-badge-row" data-size="standard">${specimenMarkup()}</div>
      </div>`;
    section.addEventListener("click", (event) => {
      const close = event.target.closest(".sc-closeable-badge__close");
      if (close && section.contains(close)) closeBadge(close);
    });
    host.append(section);
    return section;
  };

  globalThis.StudioCloseableBadges = Object.freeze({ LABEL, mountCloseableBadges });
  const mount = () => mountCloseableBadges();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

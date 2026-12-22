/**
 * Closeable badges: one design in each of the five size tiers.
 * Borderless primary pill, pale-primary label, secondary close circle with a primary X
 * (Library X2 ratios, all relative to the badge height). Clicking the circle swaps its
 * colors three times, then the badge fades out over 1s and is removed.
 * Label typography uses the same global tokens as a button, so a badge and a button with
 * the same text line up in size, weight and position.
 */
(() => {
  if (typeof document === "undefined") return;
  const TIERS = ["supreme", "standard", "compact", "mini", "micro"];
  const LABELS = ["Docs", "Video", "Content", "Favorites"];
  const X_ICON = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>';
  const SLOT_PX = { supreme: 60, standard: 44, compact: 28, mini: 20, micro: 12 };

  const badgeMarkup = (label) => `<span class="sc-closeable-badge-slot"><span class="sc-closeable-badge" data-badge="${label}"><span class="sc-closeable-badge__label">${label}</span><button class="sc-closeable-badge__close" type="button" aria-label="Remove ${label}">${X_ICON}</button></span></span>`;

  const specimenMarkup = () => TIERS.map((tier) => `
    <div class="sc-closeable-badges__tier">
      <div class="sc-closeable-badges__label">${tier.toUpperCase()} · SLOT ${SLOT_PX[tier]}PX</div>
      <div class="sc-closeable-badge-row" data-tier="${tier}">${LABELS.map(badgeMarkup).join("")}</div>
    </div>`).join("");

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
        <p>One design · five size tiers · borderless pill with a circle close button</p>
      </div>
      <div class="sc-family-versions">SUPREME · STANDARD · COMPACT · MINI · MICRO · CLICK THE CIRCLE TO REMOVE</div>
      <div class="sc-closeable-badges__body">${specimenMarkup()}</div>
      <div class="sc-closeable-badges__tools"><button type="button" class="sc-closeable-badges__reset" data-closeable-reset>RESET BADGES</button></div>`;
    section.addEventListener("click", (event) => {
      const close = event.target.closest(".sc-closeable-badge__close");
      if (close && section.contains(close)) { closeBadge(close); return; }
      if (event.target.closest("[data-closeable-reset]")) section.querySelector(".sc-closeable-badges__body").innerHTML = specimenMarkup();
    });
    host.append(section);
    return section;
  };

  globalThis.StudioCloseableBadges = Object.freeze({ TIERS, LABELS, mountCloseableBadges });
  const mount = () => mountCloseableBadges();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

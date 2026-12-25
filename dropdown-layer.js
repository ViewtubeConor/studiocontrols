/* Shared native top-layer behavior for every Studio Controls menu.
   CSS anchor positioning is the primary path: the browser keeps each menu fixed to its
   trigger without JS viewport measurements or scroll polling. Older browsers that support
   Popover but not CSS anchors use a frame-coalesced fixed-position fallback. */
(() => {
  "use strict";
  let sequence = 0;
  let fallbackFrame = 0;
  const fallbackAnchors = new Map();

  const supportsAnchors = () => Boolean(
    globalThis.CSS?.supports?.("position-anchor", "--sc-dropdown-anchor-test")
    && globalThis.CSS?.supports?.("top", "anchor(bottom)")
    && globalThis.CSS?.supports?.("width", "anchor-size(width)")
  );

  function positionFallback(menu, trigger) {
    if (!menu.matches(":popover-open")) return;
    const anchor = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const menuRect = menu.getBoundingClientRect();
    const width = Math.min(Math.max(anchor.width, menuRect.width), viewportWidth - 16);
    const left = Math.max(8, Math.min(anchor.left, viewportWidth - width - 8));
    const below = anchor.bottom + 4;
    const top = below + menuRect.height <= viewportHeight - 8
      ? below
      : Math.max(8, anchor.top - menuRect.height - 4);
    menu.style.left = left + "px";
    menu.style.top = top + "px";
    menu.style.width = width + "px";
  }

  function scheduleFallbackPosition() {
    if (fallbackFrame) return;
    fallbackFrame = requestAnimationFrame(() => {
      fallbackFrame = 0;
      fallbackAnchors.forEach((trigger, menu) => positionFallback(menu, trigger));
    });
  }

  function installFallbackListeners() {
    if (installFallbackListeners.installed) return;
    installFallbackListeners.installed = true;
    window.addEventListener("scroll", scheduleFallbackPosition, true);
    window.addEventListener("resize", scheduleFallbackPosition);
    window.visualViewport?.addEventListener("scroll", scheduleFallbackPosition);
    window.visualViewport?.addEventListener("resize", scheduleFallbackPosition);
  }

  function attach(trigger, menu) {
    if (!trigger || !menu || menu.dataset.scLayerAttached === "true") return;
    menu.dataset.scLayerAttached = "true";

    if (typeof menu.showPopover !== "function") {
      // Keep the best available fixed-position behavior; modern supported clients use Popover.
      menu.dataset.scLayerLegacyFallback = "true";
      menu.style.position = "fixed";
      menu.style.zIndex = "2147483000";
      return;
    }

    menu.setAttribute("popover", "manual");
    menu.dataset.scNativeTopLayer = "true";
    menu.style.position = "fixed";
    menu.style.inset = "auto";
    menu.style.margin = "4px 0 0";
    menu.style.maxWidth = "calc(100vw - 16px)";

    if (supportsAnchors()) {
      const anchorName = "--sc-dropdown-anchor-" + (++sequence);
      trigger.style.setProperty("anchor-name", anchorName);
      menu.style.setProperty("position-anchor", anchorName);
      menu.style.top = "anchor(bottom)";
      menu.style.left = "anchor(left)";
      menu.style.width = "anchor-size(width)";
      menu.dataset.scAnchorPositioned = "true";
      return;
    }

    // Do not remove the Popover attribute when anchor positioning is unavailable:
    // that was the path that left Legend and playlist menus clipped by their modules.
    fallbackAnchors.set(menu, trigger);
    installFallbackListeners();
  }

  function open(menu) {
    if (!menu) return;
    menu.hidden = false;
    if (menu.dataset.scNativeTopLayer === "true" && !menu.matches(":popover-open")) {
      menu.showPopover();
      const trigger = fallbackAnchors.get(menu);
      if (trigger) positionFallback(menu, trigger);
    }
  }

  function close(menu) {
    if (!menu) return;
    if (menu.dataset.scNativeTopLayer === "true" && menu.matches(":popover-open")) menu.hidePopover();
    menu.hidden = true;
  }

  globalThis.StudioDropdownLayer = Object.freeze({ attach, open, close });
})();

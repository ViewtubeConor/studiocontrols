/* Shared native top-layer behavior for every Studio Controls menu.
   CSS anchor positioning is the primary path: the browser keeps each menu fixed to its
   trigger without JS viewport measurements or scroll polling. Popover-capable browsers
   without CSS anchors use a frame-coalesced fixed-position fallback. */
(() => {
  "use strict";
  let sequence = 0;
  let fallbackFrame = 0;
  const fallbackMenus = new Set();
  const fallbackTriggers = new WeakMap();

  const supportsAnchors = () => Boolean(
    globalThis.CSS?.supports?.("position-anchor", "--sc-dropdown-anchor-test")
    && globalThis.CSS?.supports?.("top", "anchor(bottom)")
    && globalThis.CSS?.supports?.("width", "anchor-size(width)")
  );

  function positionFallback(menu, trigger) {
    if (!menu.matches(":popover-open") || !trigger.isConnected) return;
    const anchor = trigger.getBoundingClientRect();
    const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
    const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
    const maxHeight = Math.max(0, viewportHeight - 16);
    menu.style.maxHeight = maxHeight + "px";
    menu.style.overflowY = "auto";

    const menuRect = menu.getBoundingClientRect();
    const widthMode = menu.dataset.scLayerWidth || "trigger";
    const desiredWidth = widthMode === "content"
      ? Math.max(anchor.width, menu.scrollWidth, menuRect.width)
      : anchor.width;
    const width = Math.min(desiredWidth, Math.max(0, viewportWidth - 16));
    const left = Math.max(8, Math.min(anchor.left, viewportWidth - width - 8));
    menu.style.left = left + "px";
    menu.style.width = width + "px";

    const measuredHeight = menu.getBoundingClientRect().height;
    const below = anchor.bottom + 4;
    const above = anchor.top - measuredHeight - 4;
    const top = below + measuredHeight <= viewportHeight - 8
      ? below
      : Math.max(8, above);
    menu.style.top = top + "px";
  }

  function scheduleFallbackPosition() {
    if (fallbackFrame) return;
    fallbackFrame = requestAnimationFrame(() => {
      fallbackFrame = 0;
      fallbackMenus.forEach((menu) => {
        const trigger = fallbackTriggers.get(menu);
        if (!menu.isConnected || !trigger?.isConnected || !menu.matches(":popover-open")) {
          fallbackMenus.delete(menu);
          return;
        }
        positionFallback(menu, trigger);
      });
    });
  }

  function installFallbackListeners() {
    if (installFallbackListeners.installed) return;
    installFallbackListeners.installed = true;
    window.addEventListener("scroll", scheduleFallbackPosition, true);
    window.addEventListener("resize", scheduleFallbackPosition);
    window.visualViewport?.addEventListener("scroll", scheduleFallbackPosition);
    window.visualViewport?.addEventListener("resize", scheduleFallbackPosition);
    if (typeof MutationObserver === "function" && document.documentElement) {
      const observer = new MutationObserver(() => {
        fallbackMenus.forEach((menu) => {
          if (!menu.isConnected) fallbackMenus.delete(menu);
        });
      });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  }

  function attach(trigger, menu) {
    if (!trigger || !menu || menu.dataset.scLayerAttached === "true") return;
    menu.dataset.scLayerAttached = "true";

    if (typeof menu.showPopover !== "function") {
      // Without Popover, retain each menu family's existing ancestor-relative CSS
      // positioning. Fixed positioning here would interpret top:100% against the viewport.
      menu.dataset.scLayerLegacyFallback = "true";
      menu.style.zIndex = "2147483000";
      return;
    }

    menu.setAttribute("popover", "manual");
    menu.dataset.scNativeTopLayer = "true";
    menu.dataset.scLayerWidth = menu.classList.contains("pb-panel") ? "content" : "trigger";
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

    // Keep Popover even without CSS anchors so menus still escape clipping ancestors.
    fallbackTriggers.set(menu, trigger);
    installFallbackListeners();
  }

  function open(menu) {
    if (!menu) return;
    menu.hidden = false;
    if (menu.dataset.scNativeTopLayer === "true" && !menu.matches(":popover-open")) {
      menu.showPopover();
      const trigger = fallbackTriggers.get(menu);
      if (trigger) {
        fallbackMenus.add(menu);
        positionFallback(menu, trigger);
      }
    }
  }

  function close(menu) {
    if (!menu) return;
    fallbackMenus.delete(menu);
    if (menu.dataset.scNativeTopLayer === "true" && menu.matches(":popover-open")) menu.hidePopover();
    menu.hidden = true;
  }

  function detach(menu) {
    if (!menu) return;
    close(menu);
    fallbackTriggers.delete(menu);
    menu.removeAttribute("data-sc-layer-attached");
  }

  globalThis.StudioDropdownLayer = Object.freeze({ attach, open, close, detach });
})();

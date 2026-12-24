(() => {
  "use strict";

  const MENU_SELECTOR = [
    ".sc-menu",
    ".sc-video-menu",
    ".sc-tagdd-menu",
    ".sc-legend-menu",
    "[data-legend-menu]",
    ".sc-video-catalog-menu",
    "[data-vc-menu]"
  ].join(",");

  const openMenus = new Set();
  const supportsPopover = typeof HTMLElement !== "undefined" &&
    typeof HTMLElement.prototype.showPopover === "function";

  function triggerFor(menu) {
    const root = menu.closest(".sc-dropdown");
    if (root) return root.querySelector("[data-dropdown-trigger], .sc-dropdown-trigger");
    const catalog = menu.closest(".sc-video-catalog");
    if (catalog) return catalog.querySelector("[data-video-trigger], [data-vc-trigger]");
    const tagDropdown = menu.closest(".sc-tagdd");
    if (tagDropdown) return tagDropdown.querySelector(".sc-tagdd-trigger");
    const playlist = menu.closest(".sc-playlist, [data-legend-root]");
    if (playlist) return playlist.querySelector("[data-legend-trigger]");
    const generic = menu.parentElement;
    return generic?.querySelector(":scope > [aria-haspopup], :scope > button");
  }

  function position(menu) {
    const trigger = triggerFor(menu);
    if (!trigger || !menu.matches(":popover-open")) return;
    const rect = trigger.getBoundingClientRect();
    const viewportWidth = document.documentElement.clientWidth;
    const viewportHeight = document.documentElement.clientHeight;
    const width = Math.min(Math.max(rect.width, menu.scrollWidth), viewportWidth - 16);
    const left = Math.max(8, Math.min(rect.left, viewportWidth - width - 8));
    const estimatedHeight = Math.min(menu.scrollHeight || 320, Math.floor(viewportHeight * 0.7));
    const below = viewportHeight - rect.bottom - 8;
    const above = rect.top - 8;
    const placeAbove = below < Math.min(estimatedHeight, 180) && above > below;
    const maxHeight = Math.max(120, Math.min(Math.floor(viewportHeight * 0.7), placeAbove ? above : below));
    menu.style.left = left + "px";
    menu.style.width = width + "px";
    menu.style.maxHeight = maxHeight + "px";
    menu.style.top = placeAbove
      ? Math.max(8, rect.top - Math.min(estimatedHeight, maxHeight) - 4) + "px"
      : Math.min(viewportHeight - 8, rect.bottom + 4) + "px";
  }

  function isOpen(menu) {
    if (menu.hidden) return false;
    const dropdown = menu.closest(".sc-dropdown, .sc-video-catalog");
    if (dropdown) return dropdown.dataset.open === "true";
    const tagDropdown = menu.closest(".sc-tagdd");
    if (tagDropdown) return tagDropdown.querySelector(".sc-tagdd-trigger")?.getAttribute("aria-expanded") === "true";
    const playlist = menu.closest(".sc-playlist, [data-legend-root]");
    if (playlist) return playlist.dataset.open === "true" || playlist.querySelector("[data-legend-trigger]")?.getAttribute("aria-expanded") === "true";
    return !menu.hidden;
  }

  function sync(menu) {
    if (!supportsPopover || !menu.isConnected) return;
    if (!menu.hasAttribute("popover")) menu.setAttribute("popover", "manual");
    if (!isOpen(menu)) {
      if (menu.matches(":popover-open")) menu.hidePopover();
      openMenus.delete(menu);
      return;
    }
    if (!menu.matches(":popover-open")) {
      try { menu.showPopover(); } catch { return; }
    }
    openMenus.add(menu);
    position(menu);
  }

  function scan(node) {
    if (!(node instanceof Element)) return;
    if (node.matches(MENU_SELECTOR)) sync(node);
    node.querySelectorAll?.(MENU_SELECTOR).forEach(sync);
  }

  function reposition() {
    openMenus.forEach((menu) => {
      if (!menu.isConnected || !isOpen(menu) || !menu.matches(":popover-open")) {
        openMenus.delete(menu);
        return;
      }
      position(menu);
    });
  }

  function start() {
    scan(document.documentElement);
    const observer = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === "attributes" && record.target instanceof Element) {
          if (record.target.matches(MENU_SELECTOR)) sync(record.target);
          else if (record.target.matches(".sc-dropdown, .sc-video-catalog")) {
            record.target.querySelectorAll(MENU_SELECTOR).forEach(sync);
          } else scan(record.target);
        }
        for (const node of record.addedNodes) scan(node);
      }
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["hidden", "data-open"]
    });
    window.addEventListener("resize", reposition, { passive: true });
    window.addEventListener("scroll", reposition, { passive: true, capture: true });
    document.addEventListener("toggle", (event) => scan(event.target), true);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
})();

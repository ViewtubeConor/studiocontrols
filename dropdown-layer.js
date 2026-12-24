/* Shared native top-layer behavior for every Studio Controls menu.
   CSS anchor positioning keeps menus attached to their triggers without JS viewport
   measurement, scrolling, zooming, or coordinate-based repositioning. */
(() => {
  "use strict";
  let sequence = 0;
  function attach(trigger, menu) {
    if (!trigger || !menu || menu.dataset.scLayerAttached === "true") return;
    menu.dataset.scLayerAttached = "true";
    if (typeof menu.showPopover !== "function" || !globalThis.CSS?.supports?.("position-anchor", "--sc-dropdown-anchor-test") || !globalThis.CSS?.supports?.("top", "anchor(bottom)") || !globalThis.CSS?.supports?.("width", "anchor-size(width)")) { menu.removeAttribute("popover"); return; }
    const anchorName = "--sc-dropdown-anchor-" + (++sequence);
    trigger.style.setProperty("anchor-name", anchorName);
    menu.style.setProperty("position-anchor", anchorName);
    menu.setAttribute("popover", "manual");
    menu.style.position = "fixed";
    menu.style.inset = "auto";
    menu.style.top = "anchor(bottom)";
    menu.style.left = "anchor(left)";
    menu.style.width = "anchor-size(width)";
    menu.style.margin = "4px 0 0";
    menu.style.maxWidth = "calc(100vw - 16px)";
    menu.dataset.scNativeTopLayer = "true";
  }
  function open(menu) {
    if (!menu) return;
    menu.hidden = false;
    if (menu.dataset.scNativeTopLayer === "true" && !menu.matches(":popover-open")) menu.showPopover();
  }
  function close(menu) {
    if (!menu) return;
    if (menu.dataset.scNativeTopLayer === "true" && menu.matches(":popover-open")) menu.hidePopover();
    menu.hidden = true;
  }
  globalThis.StudioDropdownLayer = Object.freeze({ attach, open, close });
})();
(() => {
  "use strict";

  const VISIBLE_SLOTS = 5;
  let sequence = 0;

  const pinIcon = () => (typeof icon === "function"
    ? icon("pin")
    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6l-1 7 3 3H7l3-3-1-7zM12 13v8"/></svg>');

  const createScrollbar = ({ id, controls, label = "Scroll" } = {}) => {
    const bar = document.createElement("div");
    bar.className = "sc-scroll-strip__bar";
    bar.dataset.scrollStripBar = "";
    bar.id = id || "";
    bar.setAttribute("role", "scrollbar");
    bar.setAttribute("aria-orientation", "horizontal");
    if (controls) bar.setAttribute("aria-controls", controls);
    bar.setAttribute("aria-label", label);
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "100");
    bar.setAttribute("aria-valuenow", "0");
    bar.tabIndex = 0;
    bar.innerHTML = "<i data-scroll-strip-thumb></i>";
    return bar;
  };

  const createStrip = ({ id, label = "Thumbnail strip", visibleSlots = VISIBLE_SLOTS, mode = "strip" } = {}) => {
    const uid = id || ("scroll-strip-" + (++sequence));
    const root = document.createElement("div");
    root.className = "sc-scroll-strip";
    root.dataset.scrollStrip = "";
    root.dataset.scrollStripMode = mode;
    root.style.setProperty("--sc-scroll-strip-per", String(visibleSlots));
    const track = document.createElement("div");
    track.className = "sc-scroll-strip__track";
    track.id = uid + "-track";
    track.dataset.scrollStripTrack = "";
    track.setAttribute("role", "listbox");
    track.setAttribute("aria-label", label);
    root.append(track, createScrollbar({ id: uid + "-bar", controls: track.id, label: "Scroll " + label.toLowerCase() }));
    return root;
  };

  const bind = (root) => {
    if (!root || root.dataset.scrollStripBound === "true") return root;
    const track = root.querySelector("[data-scroll-strip-track]");
    const bar = root.querySelector("[data-scroll-strip-bar]");
    const thumb = root.querySelector("[data-scroll-strip-thumb]");
    if (!track || !bar || !thumb) return root;
    const visibleSlots = Number.parseInt(getComputedStyle(root).getPropertyValue("--sc-scroll-strip-per"), 10) || VISIBLE_SLOTS;

    const metrics = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      return { maxScroll, hasOverflow: maxScroll > 1 };
    };
    const update = () => {
      const { maxScroll, hasOverflow } = metrics();
      const thumbWidth = hasOverflow ? (track.clientWidth / Math.max(track.scrollWidth, 1)) * 100 : 100;
      const travel = Math.max(0, 100 - thumbWidth);
      const value = hasOverflow ? Math.round((track.scrollLeft / maxScroll) * 100) : 0;
      bar.dataset.overflow = String(hasOverflow);
      bar.dataset.disabled = String(!hasOverflow);
      bar.setAttribute("aria-disabled", String(!hasOverflow));
      bar.setAttribute("aria-valuenow", String(value));
      bar.tabIndex = hasOverflow ? 0 : -1;
      thumb.style.width = thumbWidth + "%";
      thumb.style.left = (hasOverflow ? (track.scrollLeft / maxScroll) * travel : 0) + "%";
    };
    const scrollToRatio = (ratio) => {
      const { maxScroll, hasOverflow } = metrics();
      if (!hasOverflow) return;
      track.scrollLeft = Math.max(0, Math.min(maxScroll, ratio * maxScroll));
    };
    const scrollFromBarX = (clientX, grabOffset) => {
      const rect = bar.getBoundingClientRect();
      const thumbWidth = thumb.getBoundingClientRect().width;
      const travel = Math.max(1, rect.width - thumbWidth);
      const x = Math.max(0, Math.min(travel, clientX - rect.left - grabOffset));
      scrollToRatio(x / travel);
    };

    track.addEventListener("scroll", update, { passive: true });

    let barPointer = null;
    let barGrabOffset = 0;
    bar.addEventListener("pointerdown", (event) => {
      if (bar.getAttribute("aria-disabled") === "true") return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      const thumbRect = thumb.getBoundingClientRect();
      const onThumb = event.clientX >= thumbRect.left && event.clientX <= thumbRect.right;
      barGrabOffset = onThumb ? event.clientX - thumbRect.left : thumbRect.width / 2;
      if (!onThumb) scrollFromBarX(event.clientX, barGrabOffset);
      barPointer = event.pointerId;
      bar.setPointerCapture(event.pointerId);
      root.classList.add("is-dragging");
    });
    bar.addEventListener("pointermove", (event) => {
      if (event.pointerId !== barPointer) return;
      event.preventDefault();
      scrollFromBarX(event.clientX, barGrabOffset);
    });
    const stopBarDrag = (event) => {
      if (event.pointerId !== barPointer) return;
      if (bar.hasPointerCapture(event.pointerId)) bar.releasePointerCapture(event.pointerId);
      barPointer = null;
      root.classList.remove("is-dragging");
      update();
    };
    bar.addEventListener("pointerup", stopBarDrag);
    bar.addEventListener("pointercancel", stopBarDrag);
    bar.addEventListener("lostpointercapture", stopBarDrag);
    bar.addEventListener("keydown", (event) => {
      if (bar.getAttribute("aria-disabled") === "true") return;
      const { maxScroll, hasOverflow } = metrics();
      if (!hasOverflow) return;
      const page = Math.max(1, track.clientWidth);
      const step = Math.max(1, page / visibleSlots);
      if (event.key === "ArrowRight" || event.key === "ArrowDown") track.scrollLeft = Math.min(maxScroll, track.scrollLeft + step);
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") track.scrollLeft = Math.max(0, track.scrollLeft - step);
      else if (event.key === "Home") track.scrollLeft = 0;
      else if (event.key === "End") track.scrollLeft = maxScroll;
      else if (event.key === "PageDown") track.scrollLeft = Math.min(maxScroll, track.scrollLeft + page);
      else if (event.key === "PageUp") track.scrollLeft = Math.max(0, track.scrollLeft - page);
      else return;
      event.preventDefault();
      update();
    });

    let dragPointer = null;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let mouseDragged = false;
    let suppressClick = false;
    track.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      if (event.target.closest("a,input,select,textarea,[data-no-drag]")) return;
      dragPointer = event.pointerId;
      dragStartX = event.clientX;
      dragStartScroll = track.scrollLeft;
      mouseDragged = false;
      track.setPointerCapture(event.pointerId);
      track.classList.add("is-dragging");
      root.classList.add("is-dragging");
    });
    track.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || event.pointerId !== dragPointer) return;
      const delta = event.clientX - dragStartX;
      if (Math.abs(delta) > 3) mouseDragged = true;
      if (!mouseDragged) return;
      event.preventDefault();
      track.scrollLeft = dragStartScroll - delta;
    });
    const stopTrackDrag = (event) => {
      if (event.pointerId !== dragPointer) return;
      if (mouseDragged) suppressClick = true;
      if (track.hasPointerCapture(event.pointerId)) track.releasePointerCapture(event.pointerId);
      dragPointer = null;
      track.classList.remove("is-dragging");
      root.classList.remove("is-dragging");
    };
    track.addEventListener("pointerup", stopTrackDrag);
    track.addEventListener("pointercancel", stopTrackDrag);
    track.addEventListener("lostpointercapture", stopTrackDrag);
    track.addEventListener("click", (event) => {
      if (!suppressClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);
    track.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const { maxScroll, hasOverflow } = metrics();
      if (!hasOverflow) return;
      event.preventDefault();
      const step = Math.max(1, track.clientWidth / visibleSlots);
      track.scrollLeft = event.key === "ArrowRight" ? Math.min(maxScroll, track.scrollLeft + step) : Math.max(0, track.scrollLeft - step);
      update();
    });

    if (typeof ResizeObserver !== "undefined") new ResizeObserver(update).observe(root);
    root._updateScrollStrip = update;
    root.dataset.scrollStripBound = "true";
    update();
    return root;
  };

  const demoFrame = (tone, label) => {
    const frame = document.createElement("button");
    frame.type = "button";
    frame.className = "sc-scroll-strip__frame";
    frame.setAttribute("role", "option");
    frame.setAttribute("aria-label", label);
    if (window.StudioThumbnailContainer?.createPlaceholder) frame.innerHTML = window.StudioThumbnailContainer.createPlaceholder(tone);
    else frame.style.background = "var(--sc-secondary)";
    return frame;
  };

  const mountSection = (primitive, title, description, preview) => {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="' + primitive + '"]')) return;
    const section = document.createElement("section");
    section.className = "sc-section";
    section.dataset.primitive = primitive;
    section.innerHTML = '<div class="sc-section-head"><h2>' + title + "</h2><p>" + description + "</p></div>";
    section.append(preview);
    host.append(section);
  };

  const mountSpecimens = () => {
    const strip = bind(createStrip({ id: "element-thumbnail-strip", label: "Thumbnail strip", visibleSlots: VISIBLE_SLOTS }));
    for (let index = 0; index < 8; index += 1) strip.querySelector("[data-scroll-strip-track]").append(demoFrame(index, "THUMBNAIL " + (index + 1)));
    strip._updateScrollStrip?.();
    mountSection("StudioThumbnailStrip", "Thumbnail strip", "PINNED THUMBNAIL ROW · SHARED SCROLLBAR", strip);

    const barOnly = bind(createStrip({ id: "element-scrollbar", label: "Scrollbar", visibleSlots: VISIBLE_SLOTS, mode: "bar" }));
    for (let index = 0; index < 8; index += 1) barOnly.querySelector("[data-scroll-strip-track]").append(demoFrame(index + 3, "SCROLLBAR ITEM " + (index + 1)));
    barOnly._updateScrollStrip?.();
    mountSection("StudioScrollbar", "Scrollbar", "HORIZONTAL THUMBNAIL SCROLLBAR", barOnly);
  };

  globalThis.StudioScrollStrip = Object.freeze({
    VISIBLE_SLOTS,
    createStrip,
    createScrollbar,
    bind,
    mountSpecimens,
    pinIcon
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountSpecimens, { once: true });
  else mountSpecimens();
})();

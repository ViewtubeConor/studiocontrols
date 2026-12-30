(() => {
  "use strict";
  const FORMATS = ["ALL VIDEOS", "SHORTS ONLY", "LONG FORM ONLY"];
  const SORTS = ["DATE", "VIEWS", "LENGTH", "TITLE"];
  const VIDEOS = [
    { id: "video-01", title: "NAPOLEONIC MILITARY AESTHETICS", viewCount: "128K", duration: "12:48", publishedAt: "2026-12-18", format: "long" },
    { id: "video-02", title: "SPLINE \u00b7 AMBIENT GEOMETRY STUDY", viewCount: "42.6K", duration: "0:58", publishedAt: "2026-12-12", format: "short" },
    { id: "video-03", title: "THE VISUAL HISTORY OF THE EMPIRE", viewCount: "9.4K", duration: "08:16", publishedAt: "2026-11-29", format: "long" },
    { id: "video-04", title: "MOTION DESIGN PROCESS / STUDY 04", viewCount: "3.2K", duration: "1:24", publishedAt: "2026-11-21", format: "short" },
    { id: "video-05", title: "CAVALRY CHARGE EXPLAINED", viewCount: "21.8K", duration: "14:02", publishedAt: "2026-11-15", format: "long" },
    { id: "video-06", title: "WINTER CAMPAIGN MYTH BUSTED", viewCount: "64.1K", duration: "0:47", publishedAt: "2026-11-09", format: "short" },
    { id: "video-07", title: "SUPPLY LINES DEEP DIVE", viewCount: "5.6K", duration: "22:31", publishedAt: "2026-11-02", format: "long" },
    { id: "video-08", title: "GENERALS RANKED IN 60 SECONDS", viewCount: "88.3K", duration: "0:59", publishedAt: "2026-10-27", format: "short" },
    { id: "video-09", title: "THE FINAL RETREAT DEEP DIVE", viewCount: "17.2K", duration: "31:15", publishedAt: "2026-10-19", format: "long" },
    { id: "video-10", title: "SIEGE WARFARE FAST FACT", viewCount: "2.4K", duration: "0:33", publishedAt: "2026-10-11", format: "short" },
    { id: "video-11", title: "NAVAL TACTICS THE FULL STORY", viewCount: "11.9K", duration: "27:44", publishedAt: "2026-10-03", format: "long" },
    { id: "video-12", title: "FORTRESS DESIGN EXPLAINED", viewCount: "7.7K", duration: "18:09", publishedAt: "2026-09-25", format: "long" },
  ];
  const MAX_PINS = 5;
  const VISIBLE_PIN_SLOTS = 3;
  const PINS_KEY = "sc-video-catalog-pins";
  if (typeof ICONS === "object") {
    Object.assign(ICONS, {
      x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
      eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
      clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
      pin: '<path d="M9 3h6l-1 7 3 3H7l3-3-1-7zM12 13v8"/>',
    });
  }

  // Pinned videos persist across reloads; storage may be unavailable, so every access is guarded.
  const loadPins = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(PINS_KEY) || "[]");
      return Array.isArray(saved) ? saved.filter((id) => VIDEOS.some((video) => video.id === id)).slice(0, MAX_PINS) : [];
    } catch (error) { return []; }
  };
  const savePins = (pins) => {
    try { window.localStorage.setItem(PINS_KEY, JSON.stringify(pins)); } catch (error) { /* storage unavailable */ }
  };

  // Formatting helpers, ported from StudioVideoCatalogDropdown.tsx.
  const parseSeconds = (duration) => (duration ? duration.split(":").reduce((total, part) => total * 60 + (Number.parseFloat(part) || 0), 0) : 0);
  const parseViews = (views) => {
    if (!views) return 0;
    const numeric = Number.parseFloat(views.replace(/[^0-9.]/g, ""));
    if (!Number.isFinite(numeric)) return 0;
    return /m/i.test(views) ? numeric * 1000000 : /k/i.test(views) ? numeric * 1000 : numeric;
  };
  const formatViewCount = (raw) => {
    const numeric = parseViews(raw);
    if (!Number.isFinite(numeric) || numeric <= 0) return "0";
    const trim = (value) => (value >= 10 ? String(Math.round(value)) : value.toFixed(1));
    if (numeric < 1000) return String(Math.round(numeric)).slice(0, 3);
    if (numeric < 1000000) return trim(numeric / 1000) + "K";
    if (numeric < 1000000000) return trim(numeric / 1000000) + "M";
    return trim(numeric / 1000000000) + "B";
  };
  const formatDate = (iso) => {
    const [year, month, day] = String(iso || "").split("-").map(Number);
    if (!year || !month || !day) return "--/--/--";
    return month + "/" + day + "/" + String(year).slice(2);
  };
  const formatClock = (raw) => {
    if (!raw) return "-:--";
    const numbers = raw.split(":").map((part) => Number(part.trim()));
    if (numbers.some(Number.isNaN)) return raw;
    const pad = (value) => String(value).padStart(2, "0");
    const [hours, minutes, seconds] = numbers.length >= 3 ? numbers : numbers.length === 2 ? [0, numbers[0], numbers[1]] : [0, 0, numbers[0]];
    return hours > 0 ? hours + ":" + pad(minutes) + ":" + pad(seconds) : minutes + ":" + pad(seconds);
  };

  const standIn = (tone) => window.StudioThumbnailContainer.createPlaceholder(tone);
  const tag = (iconKind, label, ariaLabel, size = "16px") => {
    const expanded = size === "20px";
    const classes = "vt-studio-split-left-spectrum-tag" + (expanded ? " is-20px" : "");
    return '<span class="' + classes + '" role="img" aria-label="' + ariaLabel + '"><span class="vt-studio-split-left-spectrum-tag__icon" aria-hidden="true">' + icon(iconKind) + '</span><span class="vt-studio-split-left-spectrum-tag__text" aria-hidden="true">' + label + '</span></span>';
  };

  // Fixed double-split search input: X (clear) on the left rail, magnifier on the right rail.
  const searchField = (id) => inputField(id, "simple", "double")
    .replace(rail("search", "start"), '<button class="sc-rail sc-split-rail" type="button" data-rail="start" data-vc-clear aria-label="Clear search">' + icon("x") + '</button>')
    .replace(rail("scan-search", "end"), '<button class="sc-rail sc-split-rail" type="button" data-rail="end" data-vc-search aria-label="Search">' + icon("search") + '</button>')
    .replace('value="STUDIO UI"', 'value=""')
    .replace('placeholder=" "', 'placeholder="SEARCH BY TITLE" autocomplete="off"')
    .replace('aria-label="STUDIO UI"', 'aria-label="Search videos"');

  let sequence = 0;
  const create = () => {
    const uid = "video-catalog-" + (++sequence);
    const state = { open: false, query: "", selected: VIDEOS[0].id, format: FORMATS[0], sort: SORTS[0], pins: loadPins(), message: "" };
    const root = document.createElement("div");
    root.className = "sc-video-catalog sc-scope";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtStudioControlFamily = "dropdown";
    root.dataset.vtStudioDropdownVariant = "video-catalog";
    root.dataset.vtLibraryComponent = "StudioVideoCatalogDropdown";
    root.dataset.size = document.documentElement.dataset.size || "standard";
    root.dataset.open = "false";
    root.innerHTML =
      '<button class="sc-control sc-split-shell sc-split-control sc-video-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="double" data-split="double" data-end-rail="true" data-vc-trigger aria-label="Video catalog" aria-haspopup="listbox" aria-expanded="false" aria-controls="' + uid + '-list">' +
        '<span class="sc-video-thumb-rail" aria-hidden="true" data-vc-trigger-thumb></span>' +
        '<span class="sc-split-label sc-face"><span class="sc-video-trigger-title" data-vc-title></span></span>' +
        rail("chevron", "end", 'data-chevron-rail="true"') +
      '</button>' +
      '<div class="sc-video-catalog-menu" data-vc-menu popover="manual" hidden>' +
        '<div class="sc-video-catalog-menu__search">' + searchField(uid + "-search") + '<div class="sc-video-catalog-menu__filters" data-vc-filters></div>' +
          '<div class="sc-video-catalog-reel" data-vc-reelbox><div class="sc-video-catalog-reel__track" id="' + uid + '-reel" data-vc-reel role="listbox" aria-label="Film strip"></div><div class="sc-video-catalog-reel__bar" data-vc-bar-track role="scrollbar" aria-orientation="horizontal" aria-controls="' + uid + '-reel" aria-label="Scroll pinned videos" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><i data-vc-bar></i></div></div>' +
        '</div>' +
        '<div class="sc-video-catalog-menu__list" id="' + uid + '-list" role="listbox" aria-label="Video catalog" data-vc-list></div>' +
        '<div class="sc-video-catalog-menu__footer" data-vc-footer></div>' +
      '</div>';
    const $ = (selector) => root.querySelector(selector);
    const trigger = $("[data-vc-trigger]");
    const menu = $("[data-vc-menu]");
    globalThis.StudioDropdownLayer?.attach(trigger, menu);
    const list = $("[data-vc-list]");
    const reel = $("[data-vc-reel]");
    const reelBar = $("[data-vc-bar]");
    const reelBarTrack = $("[data-vc-bar-track]");
    reel.addEventListener("scroll", updateBar, { passive: true });
    const reelMetrics = () => {
      const maxScroll = Math.max(0, reel.scrollWidth - reel.clientWidth);
      return { maxScroll, hasOverflow: maxScroll > 1 };
    };
    const scrollReelToRatio = (ratio) => {
      const { maxScroll, hasOverflow } = reelMetrics();
      if (!hasOverflow) return;
      reel.scrollLeft = Math.max(0, Math.min(maxScroll, ratio * maxScroll));
    };
    const scrollReelFromBarX = (clientX, grabOffset) => {
      const rect = reelBarTrack.getBoundingClientRect();
      const thumbWidth = reelBar.getBoundingClientRect().width;
      const travel = Math.max(1, rect.width - thumbWidth);
      const x = Math.max(0, Math.min(travel, clientX - rect.left - grabOffset));
      scrollReelToRatio(x / travel);
    };
    let barPointer = null;
    let barGrabOffset = 0;
    reelBarTrack.addEventListener("pointerdown", (event) => {
      if (reelBarTrack.getAttribute("aria-disabled") === "true") return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      event.preventDefault();
      event.stopPropagation();
      const thumbRect = reelBar.getBoundingClientRect();
      const onThumb = event.clientX >= thumbRect.left && event.clientX <= thumbRect.right;
      barGrabOffset = onThumb ? event.clientX - thumbRect.left : thumbRect.width / 2;
      if (!onThumb) scrollReelFromBarX(event.clientX, barGrabOffset);
      barPointer = event.pointerId;
      reelBarTrack.setPointerCapture(event.pointerId);
      reel.classList.add("is-mouse-dragging");
    });
    reelBarTrack.addEventListener("pointermove", (event) => {
      if (event.pointerId !== barPointer) return;
      event.preventDefault();
      scrollReelFromBarX(event.clientX, barGrabOffset);
    });
    const stopBarDrag = (event) => {
      if (event.pointerId !== barPointer) return;
      if (reelBarTrack.hasPointerCapture(event.pointerId)) reelBarTrack.releasePointerCapture(event.pointerId);
      barPointer = null;
      reel.classList.remove("is-mouse-dragging");
      updateBar();
    };
    reelBarTrack.addEventListener("pointerup", stopBarDrag);
    reelBarTrack.addEventListener("pointercancel", stopBarDrag);
    reelBarTrack.addEventListener("lostpointercapture", stopBarDrag);
    reelBarTrack.addEventListener("keydown", (event) => {
      if (reelBarTrack.getAttribute("aria-disabled") === "true") return;
      const { maxScroll, hasOverflow } = reelMetrics();
      if (!hasOverflow) return;
      const page = Math.max(1, reel.clientWidth);
      const step = Math.max(1, page / VISIBLE_PIN_SLOTS);
      if (event.key === "ArrowRight" || event.key === "ArrowDown") reel.scrollLeft = Math.min(maxScroll, reel.scrollLeft + step);
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") reel.scrollLeft = Math.max(0, reel.scrollLeft - step);
      else if (event.key === "Home") reel.scrollLeft = 0;
      else if (event.key === "End") reel.scrollLeft = maxScroll;
      else if (event.key === "PageDown") reel.scrollLeft = Math.min(maxScroll, reel.scrollLeft + page);
      else if (event.key === "PageUp") reel.scrollLeft = Math.max(0, reel.scrollLeft - page);
      else return;
      event.preventDefault();
      updateBar();
    });
    let dragPointer = null;
    let dragStartX = 0;
    let dragStartScroll = 0;
    let mouseDragged = false;
    let suppressReelClick = false;
    reel.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      if (event.target.closest("a,input,select,textarea,[data-no-drag]")) return;
      dragPointer = event.pointerId;
      dragStartX = event.clientX;
      dragStartScroll = reel.scrollLeft;
      mouseDragged = false;
      reel.setPointerCapture(event.pointerId);
      reel.classList.add("is-mouse-dragging");
    });
    reel.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse" || event.pointerId !== dragPointer) return;
      const delta = event.clientX - dragStartX;
      if (Math.abs(delta) > 3) mouseDragged = true;
      if (!mouseDragged) return;
      event.preventDefault();
      reel.scrollLeft = dragStartScroll - delta;
    });
    const stopMouseDrag = (event) => {
      if (event.pointerId !== dragPointer) return;
      if (mouseDragged) suppressReelClick = true;
      if (reel.hasPointerCapture(event.pointerId)) reel.releasePointerCapture(event.pointerId);
      dragPointer = null;
      reel.classList.remove("is-mouse-dragging");
    };
    reel.addEventListener("pointerup", stopMouseDrag);
    reel.addEventListener("pointercancel", stopMouseDrag);
    reel.addEventListener("lostpointercapture", stopMouseDrag);
    reel.addEventListener("click", (event) => {
      if (!suppressReelClick) return;
      event.preventDefault();
      event.stopPropagation();
      suppressReelClick = false;
    }, true);
    const footer = $("[data-vc-footer]");
    const title = $("[data-vc-title]");
    const input = $(".sc-input");
    const filterToggle = window.StudioWordToggles.labeledDoubleSideToggle({
      id: uid + "-filter",
      centerLabel: "SORT BY:",
      centerSecondaryLabel: ":VIDEOS",
      left: { label: "Filter videos by format", options: FORMATS, value: FORMATS[0] },
      right: { label: "Sort videos", options: SORTS, value: SORTS[0] },
    });
    filterToggle.classList.add("sc-video-catalog-filter-toggle", "sc-scope");
    filterToggle.dataset.size = "compact";
    filterToggle.dataset.fixedSize = "compact";
    filterToggle.addEventListener("wordchange", (event) => {
      const controlId = event.target?.dataset?.controlId || "";
      if (controlId === uid + "-filter-left") {
        state.format = event.detail.value;
        renderAll(true);
      } else if (controlId === uid + "-filter-right") {
        state.sort = event.detail.value;
        renderAll(true);
      }
    });
    $("[data-vc-filters]").append(filterToggle);

    const visible = () => {
      const needle = state.query.trim().toLocaleLowerCase();
      return VIDEOS
        .filter((video) => !needle || video.title.toLocaleLowerCase().includes(needle))
        .filter((video) => (state.format === "SHORTS ONLY" ? video.format === "short" : state.format === "LONG FORM ONLY" ? video.format === "long" : true))
        .sort((a, b) => {
          if (state.sort === "VIEWS") return parseViews(b.viewCount) - parseViews(a.viewCount);
          if (state.sort === "LENGTH") return parseSeconds(b.duration) - parseSeconds(a.duration);
          if (state.sort === "TITLE") return a.title.localeCompare(b.title);
          return String(b.publishedAt).localeCompare(String(a.publishedAt));
        });
    };
    const toneOf = (video) => VIDEOS.indexOf(video);
    const isPinned = (id) => state.pins.includes(id);

    // Film strip: flush 16:9 thumbnails, only the selected one carries the primary border.
    function renderReel() {
      const pinned = state.pins.map((id) => VIDEOS.find((video) => video.id === id)).filter(Boolean);
      const selected = pinned.some((video) => video.id === state.selected) ? state.selected : pinned[0]?.id;
      const frames = pinned.map((video) =>
        '<button type="button" role="option" class="sc-video-catalog-reel__frame" tabindex="' + (video.id === selected ? "0" : "-1") + '" aria-selected="' + (video.id === state.selected) + '" aria-label="' + video.title + '" data-vc-frame="' + video.id + '"' + (video.id === state.selected ? ' data-selected="true"' : "") + '>' + standIn(toneOf(video)) + '</button>');
      const emptySlots = Array.from({ length: Math.max(0, VISIBLE_PIN_SLOTS - pinned.length) }, () =>
        '<div class="sc-video-catalog-reel__frame sc-video-catalog-reel__placeholder" aria-hidden="true">' + icon("pin") + '</div>');
      reel.innerHTML = frames.concat(emptySlots).join("");
      updateBar();
    }
    function updateBar() {
      const { maxScroll, hasOverflow } = reelMetrics();
      const thumbWidth = hasOverflow ? (reel.clientWidth / Math.max(reel.scrollWidth, 1)) * 100 : 100;
      const travel = Math.max(0, 100 - thumbWidth);
      const value = hasOverflow ? Math.round((reel.scrollLeft / maxScroll) * 100) : 0;
      reelBarTrack.dataset.overflow = String(hasOverflow);
      reelBarTrack.dataset.disabled = String(!hasOverflow);
      reelBarTrack.setAttribute("aria-disabled", String(!hasOverflow));
      reelBarTrack.setAttribute("aria-valuenow", String(value));
      reelBarTrack.tabIndex = hasOverflow ? 0 : -1;
      reelBar.style.width = thumbWidth + "%";
      reelBar.style.left = (hasOverflow ? (reel.scrollLeft / maxScroll) * travel : 0) + "%";
    }
    function renderList() {
      const rows = visible();
      list.innerHTML = rows.length
        ? rows.map((video, index) => {
            const pinned = isPinned(video.id);
            return '<button type="button" role="option" class="sc-video-catalog-option" aria-selected="' + (video.id === state.selected) + '" data-video-option="' + video.id + '"' + (video.id === state.selected ? ' data-selected="true"' : "") + '>' +
              '<span class="sc-video-catalog-option__thumb">' + standIn(toneOf(video)) + '<span class="sc-video-catalog-option__index" aria-hidden="true">' + (index + 1) + '</span></span>' +
              '<span class="sc-video-catalog-option__title">' + video.title + '</span>' +
              '<span class="sc-video-catalog-option__tags">' +
                tag("eye", formatViewCount(video.viewCount), formatViewCount(video.viewCount) + " views") +
                tag("clock", formatClock(video.duration), "Length " + formatClock(video.duration)) +
                tag("calendar", formatDate(video.publishedAt), "Published " + formatDate(video.publishedAt)) +
                '<span class="sc-video-catalog-pin" role="button" tabindex="0" data-vc-pin="' + video.id + '" aria-pressed="' + pinned + '" aria-label="' + (pinned ? "Unpin " : "Pin ") + video.title + '">' + icon("pin") + '</span>' +
              '</span>' +
            '</button>';
          }).join("")
        : '<div class="sc-video-catalog-menu__status" role="status">NO VIDEOS FOUND</div>';
    }
    function renderFooter() {
      footer.innerHTML = (state.message ? '<div class="sc-video-catalog-menu__message" role="status">' + state.message + '</div>' : "") +
        '<div class="sc-video-catalog-menu__count">' + visible().length + " OF " + VIDEOS.length + " VIDEOS \u00b7 " + state.pins.length + "/" + MAX_PINS + " PINNED</div>";
    }
    function renderAll(resetScroll) {
      renderReel();
      renderList();
      renderFooter();
    }
    const renderTrigger = () => {
      const selected = VIDEOS.find((video) => video.id === state.selected);
      $("[data-vc-trigger-thumb]").innerHTML = standIn(selected ? toneOf(selected) : 0);
      title.textContent = selected ? selected.title : "SELECT A VIDEO";
      measureTitle();
    };
    // Keep the complete title visible: use the full trigger label height (up to four rows),
    // reducing type size only as much as needed when a title wraps beyond the available space.
    function measureTitle() {
      const label = title.parentElement;
      if (!label || !title.textContent) return;
      const lineCount = () => {
        const range = document.createRange();
        range.selectNodeContents(title);
        return range.getClientRects().length;
      };
      let scale = 1;
      title.style.setProperty("--sc-vc-title-scale", String(scale));
      while (scale > 0.28 && (lineCount() > 4 || title.scrollHeight > label.clientHeight + 1 || title.scrollWidth > label.clientWidth + 1)) {
        scale = Math.max(0.28, Number((scale - 0.04).toFixed(2)));
        title.style.setProperty("--sc-vc-title-scale", String(scale));
      }
    }
    const setOpen = (open, restoreFocus) => {
      state.open = open;
      root.dataset.open = String(open);
      if (open) globalThis.StudioDropdownLayer?.open(menu);
      else globalThis.StudioDropdownLayer?.close(menu);
      trigger.setAttribute("aria-expanded", String(open));
      if (open) updateBar();
      else {
        if (state.query) { state.query = ""; input.value = ""; renderAll(true); }
        if (restoreFocus) trigger.focus({ preventScroll: true });
      }
    };
    menu.addEventListener("studio-dropdown-dismiss", () => {
      if (state.open) setOpen(false, false);
    });
    const choose = (id) => { state.selected = id; renderTrigger(); renderAll(false); setOpen(false, true); };
    const togglePin = (id) => {
      const at = state.pins.indexOf(id);
      if (at > -1) { state.pins.splice(at, 1); state.message = ""; }
      else if (state.pins.length < MAX_PINS) { state.pins.push(id); state.message = ""; }
      else state.message = MAX_PINS + " OF " + MAX_PINS + " PINNED. UNPIN ONE FIRST.";
      savePins(state.pins);
      renderReel();
      renderList();
      renderFooter();
    };

    // The reel is user-scrollable through native touch/trackpad gestures only.
    // No scripted drag, wheel conversion, snapping, or viewport movement is installed.

    // Stop clicks here so the library's delegated dropdown handlers never see these options.
    root.addEventListener("click", (event) => {
      event.stopPropagation();
      if (event.target.closest("[data-vc-trigger]")) { setOpen(!state.open, false); return; }
      if (event.target.closest("[data-vc-clear]")) { state.query = ""; input.value = ""; renderAll(true); input.focus(); return; }
      if (event.target.closest("[data-vc-search]")) { input.focus(); return; }
      const pin = event.target.closest("[data-vc-pin]");
      if (pin) { togglePin(pin.dataset.vcPin); return; }
      const frame = event.target.closest("[data-vc-frame]");
      if (frame) { choose(frame.dataset.vcFrame); return; }
      const option = event.target.closest("[data-video-option]");
      if (option) choose(option.dataset.videoOption);
    });
    input.addEventListener("input", () => { state.query = input.value; renderAll(true); });
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") { event.preventDefault(); if (!state.open) setOpen(true, false); }
    });
    menu.addEventListener("keydown", (event) => {
      const target = event.target;
      if (event.key === "Escape") { event.preventDefault(); setOpen(false, true); return; }
      if (target.matches("[data-vc-pin]") && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); event.stopPropagation(); togglePin(target.dataset.vcPin); return; }
      if ((event.key === "p" || event.key === "P") && target.matches("[data-video-option],[data-vc-frame]")) { event.preventDefault(); togglePin(target.dataset.videoOption || target.dataset.vcFrame); return; }
      if ((event.key === "ArrowLeft" || event.key === "ArrowRight") && target.closest("[data-vc-reel]")) {
        const { maxScroll, hasOverflow } = reelMetrics();
        if (!hasOverflow) return;
        event.preventDefault();
        const step = Math.max(1, reel.clientWidth / VISIBLE_PIN_SLOTS);
        reel.scrollLeft = event.key === "ArrowRight" ? Math.min(maxScroll, reel.scrollLeft + step) : Math.max(0, reel.scrollLeft - step);
        updateBar();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      if (target.closest(".sc-word-control")) return;
      const rows = [...list.querySelectorAll("[role=option]")];
      const index = rows.indexOf(document.activeElement);
      event.preventDefault();
      if (event.key === "ArrowDown") rows[Math.min(rows.length - 1, index + 1)]?.focus({ preventScroll: true });
      else if (index > 0) rows[index - 1]?.focus({ preventScroll: true });
    });

    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => { measureTitle(); updateBar(); }).observe(root);
    renderAll(true);
    renderTrigger();
    return root;
  };

  const legacy = document.querySelector('[data-vt-library-component="StudioVideoCatalogDropdown"]');
  if (legacy) {
    const catalog = create();
    legacy.replaceWith(catalog);
  } else {
    const host = document.querySelector("#direct-primitives");
    if (!host) return;
    const section = document.createElement("section");
    section.className = "sc-section";
    section.innerHTML = '<div class="sc-section-head"><h2>VIDEO CATALOG DROPDOWN</h2><p>StudioVideoCatalogDropdown</p></div>';
    section.append(create());
    host.append(section);
  }
})();

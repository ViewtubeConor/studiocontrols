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
  const PINS_KEY = "sc-video-catalog-pins";
  const FALLBACK_PALETTE = ["#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47", "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6", "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"];
  const palette = typeof PALETTE !== "undefined" ? PALETTE : FALLBACK_PALETTE;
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

  const standIn = (tone) => {
    const base = palette[((tone % 12) + 12) % 12];
    const accent = palette[(((tone + 4) % 12) + 12) % 12];
    return '<svg class="sc-video-catalog-standin" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="160" height="90" fill="' + base + '"/><circle cx="124" cy="24" r="10" fill="' + accent + '"/><path d="M0 90 L0 66 L34 38 L62 62 L92 34 L160 80 L160 90 Z" fill="' + accent + '"/><circle cx="80" cy="45" r="17" fill="#fff"/><path d="M75 37 L90 45 L75 53 Z" fill="#000"/></svg>';
  };
  const tag = (iconKind, label, ariaLabel) => '<span class="vt-studio-split-left-spectrum-tag" role="img" aria-label="' + ariaLabel + '"><span class="vt-studio-split-left-spectrum-tag__icon" aria-hidden="true">' + icon(iconKind) + '</span><span class="vt-studio-split-left-spectrum-tag__text" aria-hidden="true">' + label + '</span></span>';

  // Holds the shared interaction-focus state for the same 1500ms as the other value toggles.
  const holdFocus = (node) => {
    let timer = null;
    const pulse = () => {
      node.dataset.vtInteractionFocus = "true";
      if (timer !== null) window.clearTimeout(timer);
      timer = window.setTimeout(() => { delete node.dataset.vtInteractionFocus; timer = null; }, 1500);
    };
    node.addEventListener("pointerdown", pulse, true);
    node.addEventListener("click", pulse, true);
    node.addEventListener("focusin", pulse);
  };

  // Side toggle with the same DOM contract as createWordControl({ layout: "side" }) in word-toggles.js.
  const glyph = (direction) => '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + (direction === "up" ? "m18 15-6-6-6 6" : "m6 9 6 6 6-6") + '"/></svg>';
  const sideToggle = ({ id, label, options, value, arrowSide, onChange }) => {
    let current = Math.max(0, options.indexOf(value));
    const root = document.createElement("div");
    root.className = "sc-word-control";
    root.dataset.layout = "side";
    root.dataset.arrowSide = arrowSide;
    root.dataset.controlId = id;
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", label);
    const face = document.createElement("span");
    face.className = "sc-word-face";
    face.setAttribute("aria-live", "polite");
    face.setAttribute("aria-atomic", "true");
    const paint = (direction) => {
      const text = document.createElement("span");
      text.textContent = options[current];
      face.replaceChildren(text);
      face.title = options[current];
      root.dataset.value = options[current];
      face.dataset.motion = direction > 0 ? "next" : direction < 0 ? "previous" : "rest";
    };
    const step = (direction) => {
      current = (current + direction + options.length) % options.length;
      paint(direction);
      onChange(options[current]);
    };
    const rail = document.createElement("span");
    rail.className = "sc-word-rail sc-split-rail";
    rail.dataset.rail = arrowSide === "left" ? "start" : "end";
    ["up", "down"].forEach((direction) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "sc-side-action";
      button.setAttribute("aria-label", direction === "up" ? "Previous option" : "Next option");
      button.innerHTML = glyph(direction);
      button.addEventListener("click", () => step(direction === "up" ? -1 : 1));
      rail.append(button);
    });
    paint(0);
    if (arrowSide === "left") root.append(rail, face); else root.append(face, rail);
    root.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") { event.preventDefault(); step(-1); }
      if (event.key === "ArrowRight" || event.key === "ArrowDown") { event.preventDefault(); step(1); }
    });
    holdFocus(root);
    return root;
  };

  // [left word toggle] | SORT BY: / :VIDEOS | [right word toggle], at the compact tier.
  const labeledFilterToggle = ({ id, onFormat, onSort }) => {
    const root = document.createElement("div");
    root.className = "sc-double-side-toggle sc-labeled-double-side-toggle sc-video-catalog-filter-toggle sc-scope";
    root.dataset.controlId = id;
    root.dataset.size = "compact";
    root.dataset.fixedSize = "compact";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtStudioValueToggle = "double";
    root.dataset.variant = "v1";
    root.dataset.rightAppearance = "primary";
    root.setAttribute("role", "group");
    root.setAttribute("aria-label", "Filter and sort videos");
    const left = document.createElement("div");
    left.className = "sc-double-side";
    left.append(sideToggle({ id: id + "-left", label: "Filter videos by format", options: FORMATS, value: FORMATS[0], arrowSide: "left", onChange: onFormat }));
    const label = document.createElement("span");
    label.className = "sc-labeled-double-side-toggle__label";
    label.setAttribute("aria-hidden", "true");
    label.innerHTML = '<span class="sc-labeled-double-side-toggle__label-line">SORT BY:</span><span class="sc-labeled-double-side-toggle__label-line">:VIDEOS</span>';
    const right = document.createElement("div");
    right.className = "sc-double-side";
    right.append(sideToggle({ id: id + "-right", label: "Sort videos", options: SORTS, value: SORTS[0], arrowSide: "right", onChange: onSort }));
    root.append(left, label, right);
    holdFocus(root);
    return root;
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
        '<span class="sc-rail sc-split-rail sc-video-thumb-rail" data-rail="start" aria-hidden="true" data-vc-trigger-thumb></span>' +
        '<span class="sc-split-label sc-face"><span class="sc-video-trigger-title" data-vc-title></span></span>' +
        rail("chevron", "end", 'data-chevron-rail="true"') +
      '</button>' +
      '<div class="sc-video-catalog-menu" data-vc-menu hidden>' +
        '<div class="sc-video-catalog-menu__search">' + searchField(uid + "-search") + '<div class="sc-video-catalog-menu__filters" data-vc-filters></div>' +
          '<div class="sc-video-catalog-reel" data-vc-reelbox><div class="sc-video-catalog-reel__track" data-vc-reel role="listbox" aria-label="Film strip"></div><div class="sc-video-catalog-reel__bar" aria-hidden="true"><i data-vc-bar></i></div></div>' +
        '</div>' +
        '<div class="sc-video-catalog-menu__list" id="' + uid + '-list" role="listbox" aria-label="Video catalog" data-vc-list></div>' +
        '<div class="sc-video-catalog-menu__footer" data-vc-footer></div>' +
      '</div>';
    const $ = (selector) => root.querySelector(selector);
    const trigger = $("[data-vc-trigger]");
    const menu = $("[data-vc-menu]");
    const list = $("[data-vc-list]");
    const reel = $("[data-vc-reel]");
    const reelBar = $("[data-vc-bar]");
    const footer = $("[data-vc-footer]");
    const title = $("[data-vc-title]");
    const input = $(".sc-input");
    $("[data-vc-filters]").append(labeledFilterToggle({
      id: uid + "-filter",
      onFormat: (value) => { state.format = value; renderAll(true); },
      onSort: (value) => { state.sort = value; renderAll(true); },
    }));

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
    function renderReel(resetScroll) {
      const rows = visible();
      const keep = reel.scrollLeft;
      const stop = rows.some((video) => video.id === state.selected) ? state.selected : rows[0]?.id;
      reel.innerHTML = rows.length
        ? rows.map((video) =>
            '<button type="button" role="option" class="sc-video-catalog-reel__frame" tabindex="' + (video.id === stop ? "0" : "-1") + '" aria-selected="' + (video.id === state.selected) + '" aria-label="' + video.title + '" data-vc-frame="' + video.id + '"' + (video.id === state.selected ? ' data-selected="true"' : "") + '>' + standIn(toneOf(video)) + '</button>').join("")
        : '<div class="sc-video-catalog-reel__empty">NO VIDEOS FOUND</div>';
      reel.scrollLeft = resetScroll ? 0 : keep;
      updateBar();
    }
    function updateBar() {
      const total = reel.scrollWidth || 1;
      reelBar.style.width = Math.min(100, (reel.clientWidth / total) * 100) + "%";
      reelBar.style.left = (reel.scrollLeft / total) * 100 + "%";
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
      const listTop = list.scrollTop;
      renderReel(Boolean(resetScroll));
      renderList();
      renderFooter();
      list.scrollTop = resetScroll ? 0 : listTop;
    }
    const renderTrigger = () => {
      const selected = VIDEOS.find((video) => video.id === state.selected);
      $("[data-vc-trigger-thumb]").innerHTML = standIn(selected ? toneOf(selected) : 0);
      title.textContent = selected ? selected.title : "SELECT A VIDEO";
      measureTitle();
    };
    // One line at full size; when the title does not fit, switch to the two-line row typography.
    function measureTitle() {
      title.removeAttribute("data-two-line");
      if (title.scrollWidth > title.clientWidth + 1) title.setAttribute("data-two-line", "true");
    }
    const setOpen = (open, restoreFocus) => {
      state.open = open;
      root.dataset.open = String(open);
      menu.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
      if (open) { input.focus(); updateBar(); }
      else {
        if (state.query) { state.query = ""; input.value = ""; renderAll(true); }
        if (restoreFocus) trigger.focus();
      }
    };
    const choose = (id) => { state.selected = id; renderTrigger(); renderAll(false); setOpen(false, true); };
    const togglePin = (id) => {
      const at = state.pins.indexOf(id);
      if (at > -1) { state.pins.splice(at, 1); state.message = ""; }
      else if (state.pins.length < MAX_PINS) { state.pins.push(id); state.message = ""; }
      else state.message = MAX_PINS + " OF " + MAX_PINS + " PINNED. UNPIN ONE FIRST.";
      savePins(state.pins);
      renderList();
      renderFooter();
    };

    // Reel input. Touch and pen scroll natively (momentum plus CSS scroll snap); only a mouse drags by script.
    const stepWidth = () => {
      const first = reel.firstElementChild;
      return first ? first.getBoundingClientRect().width + (Number.parseFloat(getComputedStyle(reel).columnGap) || 0) : 1;
    };
    let frameRequest = 0;
    reel.addEventListener("scroll", () => {
      if (frameRequest) return;
      frameRequest = window.requestAnimationFrame(() => { frameRequest = 0; updateBar(); });
    }, { passive: true });
    let drag = null;
    let suppressClick = false;
    const endDrag = () => {
      if (!drag) return;
      drag = null;
      reel.classList.remove("is-dragging");
      const width = stepWidth();
      reel.style.scrollSnapType = "none";
      reel.scrollTo({ left: Math.round(reel.scrollLeft / width) * width, behavior: "smooth" });
      window.setTimeout(() => { reel.style.scrollSnapType = ""; }, 350);
      window.removeEventListener("pointermove", onDragMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
    function onDragMove(event) {
      if (!drag) return;
      const delta = event.clientX - drag.x;
      if (Math.abs(delta) > 4) suppressClick = true;
      reel.scrollLeft = drag.left - delta;
    }
    reel.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      drag = { x: event.clientX, left: reel.scrollLeft };
      suppressClick = false;
      reel.classList.add("is-dragging");
      window.addEventListener("pointermove", onDragMove);
      window.addEventListener("pointerup", endDrag);
      window.addEventListener("pointercancel", endDrag);
    });
    reel.addEventListener("click", (event) => {
      if (suppressClick) { event.stopPropagation(); event.preventDefault(); suppressClick = false; }
    }, true);
    reel.addEventListener("dragstart", (event) => event.preventDefault());
    // A vertical mouse wheel scrolls the reel sideways until it reaches an end, then the page takes over.
    reel.addEventListener("wheel", (event) => {
      if (!event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const atStart = event.deltaY < 0 && reel.scrollLeft <= 0;
      const atEnd = event.deltaY > 0 && reel.scrollLeft >= reel.scrollWidth - reel.clientWidth - 1;
      if (atStart || atEnd) return;
      event.preventDefault();
      reel.scrollLeft += event.deltaY;
    }, { passive: false });
    reel.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      const frames = [...reel.querySelectorAll("[data-vc-frame]")];
      const index = frames.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      event.stopPropagation();
      const next = frames[Math.max(0, Math.min(frames.length - 1, index + (event.key === "ArrowRight" ? 1 : -1)))];
      frames.forEach((frame) => { frame.tabIndex = frame === next ? 0 : -1; });
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "smooth" });
    });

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
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      if (target.closest(".sc-word-control")) return;
      const rows = [...list.querySelectorAll("[role=option]")];
      const index = rows.indexOf(document.activeElement);
      event.preventDefault();
      if (event.key === "ArrowDown") rows[Math.min(rows.length - 1, index + 1)]?.focus();
      else if (index <= 0) input.focus();
      else rows[index - 1]?.focus();
    });
    document.addEventListener("pointerdown", (event) => { if (state.open && !root.contains(event.target)) setOpen(false, false); });
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(() => { measureTitle(); updateBar(); }).observe(root);
    renderAll(true);
    renderTrigger();
    return root;
  };

  const legacy = document.querySelector('[data-vt-library-component="StudioVideoCatalogDropdown"]');
  if (legacy) {
    legacy.replaceWith(create());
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

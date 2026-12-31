(() => {
  "use strict";

  const DEFAULT_PROGRESS = 50;
  const DURATION_MS = 3000;

  // One component family: the variants change only the split anatomy and its
  // rail contents. The center face is always the same progress-bar primitive.
  const VARIANTS = Object.freeze([
    { id: "standard", title: "STANDARD FILL BAR", layout: "plain", split: "none" },
    { id: "standard-inline-value", title: "STANDARD FILL BAR · INLINE VALUE", layout: "plain-value", split: "none", inlineValue: true },
    { id: "double-split", title: "DOUBLE SPLIT · ICON / VALUE", layout: "icon-value", split: "double", icon: "chart" },
    { id: "reverse-double-split", title: "REVERSE DOUBLE SPLIT · VALUE / ICON", layout: "value-icon", split: "double", icon: "layers" },
    { id: "split-left", title: "SPLIT LEFT", layout: "icon-left", split: "left", icon: "download" },
    { id: "split-right", title: "SPLIT RIGHT", layout: "icon-right", split: "right", icon: "check" },
    { id: "download", title: "DOWNLOAD · INTERACTIVE", layout: "download", split: "left", icon: "download", download: true }
  ]);

  const escapeHTML = value => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  function iconRail(icon, side) {
    if (icon === "download") {
      return '<span class="sc-rail sc-split-rail sc-rail-element sc-rail-element--icon" data-rail="' + side + '" data-fillbar-icon="download" aria-hidden="true"><svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path data-fillbar-arrow d="m7 10 5 5 5-5"/><path data-fillbar-arrow d="M12 15V3"/></svg></span>';
    }
    if (globalThis.StudioIcon?.rail) return globalThis.StudioIcon.rail(icon, side, 'data-fillbar-icon="' + icon + '"');
    const fallback = {
      chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
      check: '<path d="m5 12 4 4L19 6"/>'
    };
    return '<span class="sc-rail sc-split-rail sc-rail-element sc-rail-element--icon" data-rail="' + side + '" data-fillbar-icon="' + icon + '" aria-hidden="true"><svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round">' + (fallback[icon] || fallback.chart) + '</svg></span>';
  }

  function playRail(side) {
    return '<span class="sc-rail sc-split-rail sc-rail-element sc-rail-element--icon" data-rail="' + side + '" data-fillbar-play-icon aria-hidden="true">' +
      '<svg class="sc-icon" data-fillbar-icon-state="play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.8a1 1 0 0 1 1.5-.86l11 7.2a1 1 0 0 1 0 1.72l-11 7.2A1 1 0 0 1 7 19.2z"/></svg>' +
      '<svg class="sc-icon" data-fillbar-icon-state="pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>' +
      '<svg class="sc-icon" data-fillbar-icon-state="replay" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11a9 9 0 1 1 2.6 6.4"/><path d="M3 4v7h7"/></svg>' +
      '</span>';
  }

  function valueRail(side, value = DEFAULT_PROGRESS) {
    // Match the exact native output Element contract used by Slider Split Left/Right.
    const readout = document.createElement("output");
    readout.className = "sc-slider-readout sc-fillbar-value-rail";
    readout.setAttribute("aria-live", "off");
    readout.setAttribute("aria-label", "Progress current value");
    readout.dataset.studioElement = "slider-value-readout";
    readout.dataset.geometryException = "wide-readout-1-75";
    readout.dataset.rail = side;
    readout.dataset.fillbarValue = "";
    readout.textContent = String(value);
    return readout;
  }

  function progressTrack({ download = false, inlineValue = false, initialProgress = DEFAULT_PROGRESS } = {}) {
    const inlineValueMarkup = inlineValue
      ? '<span class="sc-fillbar-inline-value" data-fillbar-value data-fillbar-value-region="filled" aria-hidden="true">' + initialProgress + '</span>' +
        '<span class="sc-fillbar-inline-value" data-fillbar-value data-fillbar-value-region="empty" aria-hidden="true">' + initialProgress + '</span>'
      : '';
    return '<span class="sc-fillbar-track" data-fillbar-progress role="progressbar" aria-label="' + (download ? "Download progress" : "Progress") + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + initialProgress + '" style="--sc-fillbar-value-progress:' + initialProgress + '%">' +
      '<span class="sc-fillbar-progress" data-fillbar-fill style="width:' + initialProgress + '%"></span>' +
      inlineValueMarkup +
      (download ? '<span class="sc-fillbar-label" data-fillbar-label>DOWNLOAD</span>' : '') +
      '</span>';
  }

  function createControl(variant, bindGlossyEvents = true) {
    const button = document.createElement("button");
    const initialProgress = variant.glossy ? 0 : DEFAULT_PROGRESS;
    button.type = "button";
    button.className = "sc-control sc-split-shell sc-split-control sc-button sc-fillbar-control";
    button.dataset.vtStudioControl = "true";
    button.dataset.vtStudioButton = "true";
    button.dataset.vtStudioSplit = variant.split;
    button.dataset.split = variant.split;
    button.setAttribute("data-fillbar-variant", variant.id);
    button.setAttribute("data-fillbar-layout", variant.layout);
    button.dataset.progress = String(initialProgress);
    if (variant.glossy) {
      button.dataset.fillbarTreatment = variant.treatment;
      button.dataset.fillbarState = "idle";
    }
    button.setAttribute("aria-label", variant.download
      ? "Download. Activate to start downloading."
      : variant.glossy
        ? variant.title + ", 0 percent. Activate to start."
        : variant.title + ", 50 percent. Activate to fill.");
    if (variant.download) button.setAttribute("data-fillbar-download", "true");

    const pieces = [];
    if (variant.glossy) pieces.push(playRail("start"));
    else if (variant.layout === "icon-value" || variant.layout === "icon-left" || variant.layout === "download") {
      pieces.push(iconRail(variant.icon, "start"));
    }
    if (variant.layout === "value-icon") pieces.push(valueRail("start"));

    pieces.push(progressTrack({
      download: Boolean(variant.download),
      inlineValue: Boolean(variant.inlineValue),
      initialProgress
    }));

    if (variant.layout === "icon-value") pieces.push(valueRail("end", initialProgress));
    if (variant.layout === "value-icon" || variant.layout === "icon-right") {
      pieces.push(iconRail(variant.icon, "end"));
    }

    pieces.forEach(piece => {
      if (typeof piece === "string") button.insertAdjacentHTML("beforeend", piece);
      else button.append(piece);
    });
    if (!variant.glossy) button.addEventListener("click", () => animateProgress(button, Boolean(variant.download)));
    else if (bindGlossyEvents) {
      button.dataset.glossyDirectBound = "true";
      button.addEventListener("click", () => toggleGlossyProgress(button));
    }
    return button;
  }

  const GLOSSY_TREATMENTS = Object.freeze(["prism", "segmented", "liquid", "sweep"]);
  const GLOSSY_TREATMENT_LABELS = Object.freeze({ prism:"Prism", segmented:"Segmented", liquid:"Liquid Glass", sweep:"Sweep" });

  function createGlossyControl(treatment, bindEvents = true) {
    const id = String(treatment || "").toLowerCase();
    if (!GLOSSY_TREATMENTS.includes(id)) throw new TypeError("Unsupported glossy fill-bar treatment: " + id);
    return createControl({
      id: "glossy-" + id,
      title: GLOSSY_TREATMENT_LABELS[id].toUpperCase() + " GLOSSY FILL BAR",
      layout: "icon-value",
      split: "double",
      glossy: true,
      treatment: id
    }, bindEvents);
  }

  function updateGlossyProgress(button, progress) {
    const track = button.querySelector("[data-fillbar-progress]");
    const readout = button.querySelector("[data-fillbar-value]");
    if (!track) return;
    const value = Math.max(0, Math.min(100, Math.round(progress)));
    button.dataset.progress = String(value);
    track.setAttribute("aria-valuenow", String(value));
    track.style.setProperty("--sc-fillbar-value-progress", value + "%");
    if (readout) readout.textContent = String(value);
  }

  function toggleGlossyProgress(button) {
    const fill = button.querySelector("[data-fillbar-fill]");
    if (!fill) return;
    const state = button.dataset.fillbarState || "idle";
    const current = Number(button.dataset.progress || 0);

    if (state === "running") {
      if (button._fillbarFrame !== undefined) window.cancelAnimationFrame(button._fillbarFrame);
      button._fillbarFrame = undefined;
      delete button.dataset.animating;
      button.dataset.fillbarState = "paused";
      fill.style.transition = "none";
      fill.style.width = current + "%";
      void fill.offsetWidth;
      button.setAttribute("aria-label", "Glossy fill bar paused at " + current + " percent. Activate to resume.");
      return;
    }

    const startProgress = state === "done" ? 0 : current;
    if (state === "done") updateGlossyProgress(button, 0);
    const start = state === "done" ? 0 : startProgress;
    const remaining = DURATION_MS * (100 - start) / 100;
    button.dataset.fillbarState = "running";
    button.dataset.animating = "true";
    button.setAttribute("aria-label", "Glossy fill bar running. Activate to pause.");

    fill.style.transition = "none";
    fill.style.width = start + "%";
    void fill.offsetWidth;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches === true;
    fill.style.transition = reducedMotion ? "none" : "width " + remaining + "ms linear";
    fill.style.width = "100%";
    if (reducedMotion) {
      delete button.dataset.animating;
      button.dataset.fillbarState = "done";
      updateGlossyProgress(button, 100);
      button.setAttribute("aria-label", "Glossy fill bar complete. Activate to replay.");
      return;
    }

    let beganAt;
    const update = timestamp => {
      if (beganAt === undefined) beganAt = timestamp;
      const elapsed = timestamp - beganAt;
      const progress = remaining <= 0 ? 100 : start + (elapsed / remaining) * (100 - start);
      updateGlossyProgress(button, Math.min(100, progress));
      if (progress < 100) {
        button._fillbarFrame = window.requestAnimationFrame(update);
        return;
      }
      button._fillbarFrame = undefined;
      delete button.dataset.animating;
      button.dataset.fillbarState = "done";
      updateGlossyProgress(button, 100);
      button.setAttribute("aria-label", "Glossy fill bar complete. Activate to replay.");
    };
    button._fillbarFrame = window.requestAnimationFrame(update);
  }

  function animateProgress(button, download = false) {
    const track = button.querySelector("[data-fillbar-progress]");
    const fill = button.querySelector("[data-fillbar-fill]");
    const values = button.querySelectorAll("[data-fillbar-value]");
    const label = button.querySelector("[data-fillbar-label]");
    if (!track || !fill) return;

    if (button._fillbarFrame !== undefined) window.cancelAnimationFrame(button._fillbarFrame);
    button.dataset.animating = "true";
    button.dataset.progress = "0";
    track.setAttribute("aria-valuenow", "0");
    values.forEach(value => { value.textContent = "0"; });
    track.style.setProperty("--sc-fillbar-value-progress", "0%");
    if (download && label) {
      label.textContent = "DOWNLOADING…";
      button.setAttribute("aria-label", "Downloading");
    }

    fill.style.transition = "none";
    fill.style.width = "0%";
    // Paint the empty state before beginning the synchronized fill/value motion.
    void fill.offsetWidth;
    window.requestAnimationFrame(startedAt => {
      fill.style.transition = "";
      fill.style.width = "100%";
      const updateProgress = timestamp => {
        const progress = Math.min(100, Math.round(((timestamp - startedAt) / DURATION_MS) * 100));
        button.dataset.progress = String(progress);
        track.setAttribute("aria-valuenow", String(progress));
        track.style.setProperty("--sc-fillbar-value-progress", progress + "%");
        values.forEach(value => { value.textContent = String(progress); });
        if (progress < 100) {
          button._fillbarFrame = window.requestAnimationFrame(updateProgress);
          return;
        }

        delete button.dataset.animating;
        button._fillbarFrame = undefined;
        if (download && label) {
          label.textContent = "DOWNLOADED";
          button.setAttribute("aria-label", "Downloaded");
        } else {
          button.setAttribute("aria-label", button.dataset.fillbarVariant + ", 100. Activate to fill again.");
        }
      };
      button._fillbarFrame = window.requestAnimationFrame(updateProgress);
    });
  }

  function mount() {
    const host = document.querySelector("#direct-primitives");
    if (!host) return null;

    if (host.dataset.glossyFillbarEventsBound !== "true") {
      host.dataset.glossyFillbarEventsBound = "true";
      host.addEventListener("click", event => {
        const control = event.target.closest("[data-fillbar-treatment]");
        if (!control || !host.contains(control) || control.dataset.glossyDirectBound === "true") return;
        event.preventDefault();
        toggleGlossyProgress(control);
      });
    }

    host.querySelectorAll("[data-glossy-fillbar-host]").forEach(target => {
      if (target.dataset.glossyFillbarMounted === "true") return;
      target.innerHTML = GLOSSY_TREATMENTS.map(treatment =>
        '<div class="sc-fillbar-specimen-card" data-fillbar-specimen="glossy-' + treatment + '">' +
          '<div class="sc-label-base sc-fillbar-specimen-label">' + GLOSSY_TREATMENT_LABELS[treatment] + '</div>' +
          '<div class="sc-stage-base sc-fillbar-stage">' + createGlossyControl(treatment, false).outerHTML + '</div>' +
        '</div>'
      ).join("");
      target.dataset.glossyFillbarMounted = "true";
    });

    // Reuse an existing specimen shell, but do not mistake a heading-only
    // placeholder for a mounted gallery. This is important when another
    // initializer has created the section before this renderer runs.
    let section = host.querySelector('[data-primitive="StudioFillBar"]');
    if (!section) {
      section = document.createElement("section");
      section.className = "sc-section sc-studio-fillbar-specimen";
      section.setAttribute("data-primitive", "StudioFillBar");
    }

    const galleryIsComplete = VARIANTS.every(variant =>
      section.querySelector('[data-fillbar-stage="' + variant.id + '"] [data-fillbar-variant="' + variant.id + '"]')
    );
    if (galleryIsComplete) return section;

    section.className = "sc-section sc-studio-fillbar-specimen";
    section.innerHTML =
      '<div class="sc-section-head"><h2>STUDIO FILL BAR</h2><p>PROGRESS BAR · SHARED SPLIT-BUTTON FOUNDATION · EIGHT GLOBAL SIZE TIERS</p></div>' +
      '<div class="sc-variants sc-fillbar-variants">' +
      VARIANTS.map(variant =>
        '<div class="sc-fillbar-specimen-card" data-fillbar-specimen="' + escapeHTML(variant.id) + '">' +
          '<div class="sc-label-base sc-fillbar-specimen-label">' + escapeHTML(variant.title) + '</div>' +
          '<div class="sc-stage-base sc-fillbar-stage" data-fillbar-stage="' + escapeHTML(variant.id) + '"></div>' +
        '</div>'
      ).join("") +
      '</div>';

    VARIANTS.forEach(variant => {
      const stage = section.querySelector('[data-fillbar-stage="' + variant.id + '"]');
      stage.append(createControl(variant));
    });

    if (!section.isConnected) host.append(section);
    return section;
  }

  globalThis.StudioFillBar = Object.freeze({
    create: id => {
      const variant = VARIANTS.find(item => item.id === id);
      if (!variant) throw new TypeError("Unsupported StudioFillBar variant: " + id);
      return createControl(variant);
    },
    createGlossy: treatment => createGlossyControl(treatment),
    renderGlossy: treatment => createGlossyControl(treatment, false).outerHTML,
    glossyTreatments: GLOSSY_TREATMENTS,
    variants: VARIANTS.map(({ id, title, split, layout, inlineValue }) => Object.freeze({ id, title, split, layout, inlineValue: Boolean(inlineValue) })),
    duration: DURATION_MS,
    defaultProgress: DEFAULT_PROGRESS,
    mount
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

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

  function valueRail(side) {
    // Match the exact native output Element contract used by Slider Split Left/Right.
    const readout = document.createElement("output");
    readout.className = "sc-slider-readout sc-fillbar-value-rail";
    readout.setAttribute("aria-live", "off");
    readout.setAttribute("aria-label", "Progress current value");
    readout.dataset.studioElement = "slider-value-readout";
    readout.dataset.geometryException = "wide-readout-1-75";
    readout.dataset.rail = side;
    readout.dataset.fillbarValue = "";
    readout.textContent = String(DEFAULT_PROGRESS);
    return readout;
  }

  function progressTrack({ download = false, inlineValue = false } = {}) {
    const inlineValueMarkup = inlineValue
      ? '<span class="sc-fillbar-inline-value" data-fillbar-value data-fillbar-value-region="filled" aria-hidden="true">' + DEFAULT_PROGRESS + '</span>' +
        '<span class="sc-fillbar-inline-value" data-fillbar-value data-fillbar-value-region="empty" aria-hidden="true">' + DEFAULT_PROGRESS + '</span>'
      : '';
    return '<span class="sc-fillbar-track" data-fillbar-progress role="progressbar" aria-label="' + (download ? "Download progress" : "Progress") + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + DEFAULT_PROGRESS + '" style="--sc-fillbar-value-progress:' + DEFAULT_PROGRESS + '%">' +
      '<span class="sc-fillbar-progress" data-fillbar-fill style="width:' + DEFAULT_PROGRESS + '%"></span>' +
      inlineValueMarkup +
      (download ? '<span class="sc-fillbar-label" data-fillbar-label>DOWNLOAD</span>' : '') +
      '</span>';
  }

  function createControl(variant) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sc-control sc-split-shell sc-split-control sc-button sc-fillbar-control";
    button.dataset.vtStudioControl = "true";
    button.dataset.vtStudioButton = "true";
    button.dataset.vtStudioSplit = variant.split;
    button.dataset.split = variant.split;
    button.setAttribute("data-fillbar-variant", variant.id);
    button.setAttribute("data-fillbar-layout", variant.layout);
    button.dataset.progress = String(DEFAULT_PROGRESS);
    button.setAttribute("aria-label", variant.download
      ? "Download. Activate to start downloading."
      : variant.title + ", 50 percent. Activate to fill.");
    if (variant.download) button.setAttribute("data-fillbar-download", "true");

    const pieces = [];
    if (variant.layout === "icon-value" || variant.layout === "icon-left" || variant.layout === "download") {
      pieces.push(iconRail(variant.icon, "start"));
    }
    if (variant.layout === "value-icon") pieces.push(valueRail("start"));

    pieces.push(progressTrack({ download: Boolean(variant.download), inlineValue: Boolean(variant.inlineValue) }));

    if (variant.layout === "icon-value") pieces.push(valueRail("end"));
    if (variant.layout === "value-icon" || variant.layout === "icon-right") {
      pieces.push(iconRail(variant.icon, "end"));
    }

    pieces.forEach(piece => {
      if (typeof piece === "string") button.insertAdjacentHTML("beforeend", piece);
      else button.append(piece);
    });
    button.addEventListener("click", () => animateProgress(button, Boolean(variant.download)));
    return button;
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
    variants: VARIANTS.map(({ id, title, split, layout, inlineValue }) => Object.freeze({ id, title, split, layout, inlineValue: Boolean(inlineValue) })),
    duration: DURATION_MS,
    defaultProgress: DEFAULT_PROGRESS,
    mount
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

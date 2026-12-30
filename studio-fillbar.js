(() => {
  "use strict";

  const DEFAULT_PROGRESS = 50;
  const DURATION_MS = 3000;

  // One component family: the variants change only the split anatomy and its
  // rail contents. The center face is always the same progress-bar primitive.
  const VARIANTS = Object.freeze([
    { id: "standard", title: "STANDARD FILL BAR", layout: "plain", split: "none" },
    { id: "double-split", title: "SLIDER SPLIT LEFT · VALUE", layout: "slider-left", sliderLayout: "left", split: "left" },
    { id: "reverse-double-split", title: "SLIDER SPLIT RIGHT · VALUE", layout: "slider-right", sliderLayout: "right", split: "right" },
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
    if (globalThis.StudioIcon?.rail) return globalThis.StudioIcon.rail(icon, side, 'data-fillbar-icon="' + icon + '"');
    const fallback = {
      chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
      check: '<path d="m5 12 4 4L19 6"/>'
    };
    return '<span class="sc-rail sc-split-rail sc-rail-element sc-rail-element--icon" data-rail="' + side + '" data-fillbar-icon="' + icon + '" aria-hidden="true"><svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round">' + (fallback[icon] || fallback.chart) + '</svg></span>';
  }


  function progressTrack({ download = false } = {}) {
    const action = document.createElement("button");
    action.type = "button";
    action.className = "sc-slider-track sc-fillbar-track";
    action.setAttribute("aria-label", download ? "Start download" : "Animate progress to full");
    action.dataset.fillbarAction = "true";

    const meter = document.createElement("span");
    meter.className = "sc-fillbar-meter";
    meter.dataset.fillbarProgress = "true";
    meter.setAttribute("role", "progressbar");
    meter.setAttribute("aria-label", download ? "Download progress" : "Progress");
    meter.setAttribute("aria-valuemin", "0");
    meter.setAttribute("aria-valuemax", "100");
    meter.setAttribute("aria-valuenow", String(DEFAULT_PROGRESS));

    const fill = document.createElement("span");
    fill.className = "sc-fillbar-progress";
    fill.dataset.fillbarFill = "true";
    fill.style.width = DEFAULT_PROGRESS + "%";
    meter.append(fill);

    if (download) {
      const label = document.createElement("span");
      label.className = "sc-fillbar-label";
      label.dataset.fillbarLabel = "true";
      label.textContent = "DOWNLOAD";
      meter.append(label);
    }
    action.append(meter);
    return action;
  }

  function syncProgress(control, value) {
    const numeric = Math.max(0, Math.min(100, Number(value) || 0));
    const meter = control.querySelector("[data-fillbar-progress]");
    const fill = control.querySelector("[data-fillbar-fill]");
    if (!meter || !fill) return;
    control.dataset.progress = String(numeric);
    meter.setAttribute("aria-valuenow", String(numeric));
    fill.style.width = numeric + "%";
  }

  function createControl(variant) {
    const control = document.createElement("div");
    const isSliderSplit = variant.sliderLayout === "left" || variant.sliderLayout === "right";
    control.className = "sc-control sc-split-shell sc-split-control sc-button sc-fillbar-control" + (isSliderSplit ? " sc-slider-control" : "");
    control.dataset.vtStudioControl = "true";
    control.dataset.vtStudioSplit = variant.split;
    control.dataset.split = variant.split;
    control.dataset.size = "standard";
    control.setAttribute("data-fillbar-variant", variant.id);
    control.setAttribute("data-fillbar-layout", variant.layout);
    control.dataset.progress = String(DEFAULT_PROGRESS);
    control.setAttribute("role", "group");
    control.setAttribute("aria-label", variant.download
      ? "Download progress control"
      : variant.title + ", " + DEFAULT_PROGRESS + " percent");
    if (isSliderSplit) {
      control.dataset.layout = variant.sliderLayout;
      control.dataset.vtStudioSlider = "split-" + variant.sliderLayout;
    }
    if (variant.download) control.setAttribute("data-fillbar-download", "true");

    const action = progressTrack({ download: Boolean(variant.download) });
    action.addEventListener("click", () => animateProgress(control, Boolean(variant.download)));

    if (isSliderSplit) {
      if (!window.StudioSlider?.createValueSplit) {
        throw new Error("StudioSlider.createValueSplit must load before StudioFillBar.");
      }
      const valueSplit = window.StudioSlider.createValueSplit({
        layout: variant.sliderLayout,
        value: DEFAULT_PROGRESS,
        min: 0,
        max: 100,
        step: 1,
        precision: 0,
        label: "Progress",
        onChange: value => syncProgress(control, value)
      });
      control._fillbarValueSplit = valueSplit;
      if (variant.sliderLayout === "left") {
        control.append(valueSplit.rail, action, valueSplit.readout);
      } else {
        control.append(valueSplit.readout, action, valueSplit.rail);
      }
    } else {
      if (variant.layout === "icon-left" || variant.layout === "download") {
        control.append(parseIconRail(variant.icon, "start"));
      }
      control.append(action);
      if (variant.layout === "icon-right") {
        control.append(parseIconRail(variant.icon, "end"));
      }
    }
    return control;
  }

  function parseIconRail(icon, side) {
    const template = document.createElement("template");
    template.innerHTML = iconRail(icon, side).trim();
    return template.content.firstElementChild;
  }

  function animateProgress(control, download = false) {
    const meter = control.querySelector("[data-fillbar-progress]");
    const fill = control.querySelector("[data-fillbar-fill]");
    const label = control.querySelector("[data-fillbar-label]");
    if (!meter || !fill) return;

    if (control._fillbarTimer !== undefined) window.clearTimeout(control._fillbarTimer);
    control.dataset.animating = "true";
    if (control._fillbarValueSplit) control._fillbarValueSplit.setValue(0);
    else syncProgress(control, 0);
    if (download && label) {
      label.textContent = "DOWNLOADING…";
      control.setAttribute("aria-label", "Downloading");
    }

    fill.style.transition = "none";
    fill.style.width = "0%";
    void fill.offsetWidth;
    window.requestAnimationFrame(() => {
      fill.style.transition = "";
      fill.style.width = "100%";
    });

    control._fillbarTimer = window.setTimeout(() => {
      if (control._fillbarValueSplit) control._fillbarValueSplit.setValue(100);
      else syncProgress(control, 100);
      delete control.dataset.animating;
      if (download && label) {
        label.textContent = "DOWNLOADED";
        control.setAttribute("aria-label", "Downloaded");
      } else {
        control.setAttribute("aria-label", control.dataset.fillbarVariant + ", 100 percent");
      }
      control._fillbarTimer = undefined;
    }, DURATION_MS);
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
        '<div class="sc-card-base sc-fillbar-specimen-card" data-fillbar-specimen="' + escapeHTML(variant.id) + '">' +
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
    variants: VARIANTS.map(({ id, title, split, layout }) => Object.freeze({ id, title, split, layout })),
    duration: DURATION_MS,
    defaultProgress: DEFAULT_PROGRESS,
    mount
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

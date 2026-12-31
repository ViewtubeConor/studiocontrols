(() => {
  "use strict";

  const METRICS = Object.freeze([
    Object.freeze({ id:"views", label:"Views", shortLabel:"Views", compactLabel:"V", icon:"eye", value:"128K" }),
    Object.freeze({ id:"engaged-views", label:"Engaged Views", shortLabel:"Eng.", compactLabel:"ENG", icon:"heart", value:"81K" }),
    Object.freeze({ id:"watch-time", label:"Watch Time", shortLabel:"Watch", compactLabel:"WT", icon:"video", value:"1.8K h" }),
    Object.freeze({ id:"subscribers", label:"Subscribers", shortLabel:"Subs", compactLabel:"SUB", icon:"folder", value:"2.1K" }),
    Object.freeze({ id:"revenue", label:"Revenue", shortLabel:"Rev.", compactLabel:"REV", icon:"database", value:"$426" }),
    Object.freeze({ id:"comments", label:"Comments", shortLabel:"Cmts", compactLabel:"CMT", icon:"info", value:"184" }),
    Object.freeze({ id:"average-percent-viewed", label:"Average % Viewed", shortLabel:"Avg. %", compactLabel:"AVP", icon:"chart", value:"47.8%" }),
    Object.freeze({ id:"average-view-duration", label:"Average View Duration", shortLabel:"Avg. Dur.", compactLabel:"AVD", icon:"calendar", value:"8:42" }),
    Object.freeze({ id:"likes", label:"Likes", shortLabel:"Likes", compactLabel:"LIK", icon:"thumbs-up", value:"6.2K" }),
    Object.freeze({ id:"rpm", label:"RPM", shortLabel:"RPM", compactLabel:"RPM", icon:"chart", value:"$3.42" }),
    Object.freeze({ id:"shares", label:"Shares", shortLabel:"Shares", compactLabel:"SHR", icon:"download", value:"312" }),
    Object.freeze({ id:"playlist-saves", label:"Playlist Saves", shortLabel:"Saves", compactLabel:"SAV", icon:"folder", value:"1.4K" })
  ]);
  const VARIANTS = Object.freeze(["spectrum", "accent", "glass"]);
  const TIER_ORDER = Object.freeze(["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]);

  const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[character]);

  function paletteSource() {
    const palette = window.StudioSpectrumTag?.VT_SPECTRUM_PALETTE_06;
    if (!Array.isArray(palette) || palette.length !== 12) {
      throw new Error("Spectrum Stat Rail requires the canonical 12-color Studio spectrum palette.");
    }
    return palette;
  }

  function sizingSource() {
    const sizing = window.StudioChecklistSizing;
    if (!sizing?.resolveCompositionTier || !sizing?.resolveChildTier) {
      throw new Error("Spectrum Stat Rail requires the canonical Studio composition sizing resolver.");
    }
    return sizing;
  }

  function labelForTier(metric, tier) {
    if (tier === "titanic" || tier === "macro" || tier === "supreme" || tier === "standard") return metric.label;
    if (tier === "medium" || tier === "compact") return metric.shortLabel;
    return metric.compactLabel;
  }

  function createSegment(metric, index, value, palette, childTier, variant) {
    const segment = document.createElement("div");
    segment.className = "sc-control sc-button sc-split-control sc-scope sc-spectrum-stat-segment";
    segment.dataset.size = childTier;
    segment.dataset.sizeTierOrigin = "standard";
    segment.dataset.sizeTierScaling = "preserve-ratio";
    segment.dataset.metric = metric.id;
    segment.dataset.metricIndex = String(index);
    segment.dataset.variant = variant;
    segment.style.setProperty("--sc-primary", palette[index]);
    segment.style.setProperty("--sc-secondary", palette[(index + 6) % palette.length]);
    segment.style.setProperty("--sc-spectrum-stat-color", palette[index]);
    segment.setAttribute("role", "img");
    segment.setAttribute("aria-label", metric.label + ": " + value);

    const iconRail = document.createRange().createContextualFragment(
      window.StudioIcon.rail(metric.icon, "start")
    );
    const face = document.createElement("span");
    face.className = "sc-spectrum-stat-face";
    const label = document.createElement("span");
    label.className = "sc-spectrum-stat-label";
    label.textContent = labelForTier(metric, childTier);
    label.dataset.fullLabel = metric.label;
    label.dataset.shortLabel = metric.shortLabel;
    label.dataset.compactLabel = metric.compactLabel;
    const number = document.createElement("span");
    number.className = "sc-spectrum-stat-value";
    number.textContent = value;
    face.append(label, number);
    segment.append(iconRail, face);
    new MutationObserver(() => { label.textContent = labelForTier(metric, segment.dataset.size); })
      .observe(segment, { attributes: true, attributeFilter: ["data-size"] });
    return segment;
  }

  function create({ stats = METRICS, size = "standard", variant = "spectrum", title = "12-Metric Spectrum Rail" } = {}) {
    if (!VARIANTS.includes(variant)) throw new RangeError("Spectrum Stat Rail variant must be spectrum, accent, or glass.");
    if (!Array.isArray(stats) || stats.length !== 12) throw new RangeError("Spectrum Stat Rail requires exactly twelve metric values.");
    const palette = paletteSource();
    const sizing = sizingSource();
    const selectedTier = sizing.resolveCompositionTier(size);
    const childTier = sizing.resolveChildTier("standard", selectedTier);
    if (!window.StudioIcon?.rail) throw new Error("Spectrum Stat Rail requires the canonical Studio icon rail factory.");

    const section = document.createElement("section");
    section.className = "sc-section sc-tier-scope sc-spectrum-stat-family";
    section.dataset.primitiveFamily = "segmented-split-stat-badges";
    section.dataset.size = selectedTier;
    section.dataset.sizeTierScope = "composition";
    section.dataset.sizeTierBase = "standard";
    section.dataset.sizeTierPolicy = "preserve-ratios";
    section.dataset.compositionReferenceTier = "standard";
    section.dataset.spectrumStatVariant = variant;
    section.setAttribute("aria-label", title + " " + variant + " treatment");
    section.innerHTML =
      '<div class="sc-section-head"><h2>' + escapeHTML(title) + '</h2>' +
      '<p>12 METRICS · CANONICAL SPECTRUM ORDER · ' + variant.toUpperCase() +
      ' · STANDARD REFERENCE · GLOBAL EIGHT-TIER SCALE</p></div>' +
      '<div class="sc-spectrum-stat-shell" data-spectrum-stat-shell>' +
        '<div class="sc-spectrum-stat-viewport" data-spectrum-stat-viewport role="group" tabindex="0" aria-label="Scrollable twelve-metric statistics rail">' +
          '<div class="sc-spectrum-stat-track" data-spectrum-stat-track></div>' +
        '</div>' +
        '<button class="sc-spectrum-stat-arrow is-left" type="button" data-spectrum-stat-left aria-label="Scroll metrics left" hidden>' +
          window.StudioIcon.markup("chevron-left") + '</button>' +
        '<button class="sc-spectrum-stat-arrow is-right" type="button" data-spectrum-stat-right aria-label="Scroll metrics right" hidden>' +
          window.StudioIcon.markup("chevron-right") + '</button>' +
      '</div>' +
      '<p class="sc-spectrum-stat-note">DEMO VALUES · SWIPE OR SCROLL HORIZONTALLY · EACH SEGMENT RETAINS ITS METRIC COLOR</p>';

    const track = section.querySelector("[data-spectrum-stat-track]");
    stats.forEach((stat, index) => {
      const metric = METRICS[index];
      const value = typeof stat === "string" || typeof stat === "number"
        ? String(stat)
        : String(stat?.value ?? metric.value);
      track.append(createSegment(metric, index, value, palette, childTier, variant));
    });

    const viewport = section.querySelector("[data-spectrum-stat-viewport]");
    const shell = section.querySelector("[data-spectrum-stat-shell]");
    const left = section.querySelector("[data-spectrum-stat-left]");
    const right = section.querySelector("[data-spectrum-stat-right]");
    const reducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const step = () => {
      const first = track.firstElementChild;
      return first ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : viewport.clientWidth;
    };
    const updateEdges = () => {
      const max = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
      const overflow = max > 1;
      shell.classList.toggle("has-overflow", overflow);
      left.hidden = !overflow;
      right.hidden = !overflow;
      left.disabled = !overflow || viewport.scrollLeft <= 1;
      right.disabled = !overflow || viewport.scrollLeft >= max - 1;
      shell.classList.toggle("at-start", !overflow || viewport.scrollLeft <= 1);
      shell.classList.toggle("at-end", !overflow || viewport.scrollLeft >= max - 1);
    };
    const scrollOne = (direction) => viewport.scrollBy({
      left: direction * step(),
      behavior: reducedMotion() ? "auto" : "smooth"
    });
    left.addEventListener("click", () => scrollOne(-1));
    right.addEventListener("click", () => scrollOne(1));
    viewport.addEventListener("scroll", updateEdges, { passive: true });
    viewport.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        scrollOne(event.key === "ArrowRight" ? 1 : -1);
      } else if (event.key === "Home") {
        event.preventDefault();
        viewport.scrollTo({ left: 0, behavior: reducedMotion() ? "auto" : "smooth" });
      } else if (event.key === "End") {
        event.preventDefault();
        viewport.scrollTo({ left: viewport.scrollWidth, behavior: reducedMotion() ? "auto" : "smooth" });
      }
    });

    let dragging = false;
    let startX = 0;
    let startScroll = 0;
    viewport.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      dragging = true;
      startX = event.clientX;
      startScroll = viewport.scrollLeft;
      viewport.classList.add("is-dragging");
      viewport.setPointerCapture(event.pointerId);
    });
    viewport.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      viewport.scrollLeft = startScroll - (event.clientX - startX);
    });
    const stopDragging = () => {
      dragging = false;
      viewport.classList.remove("is-dragging");
    };
    viewport.addEventListener("pointerup", stopDragging);
    viewport.addEventListener("pointercancel", stopDragging);
    viewport.addEventListener("lostpointercapture", stopDragging);

    if (typeof ResizeObserver !== "undefined") new ResizeObserver(updateEdges).observe(viewport);
    requestAnimationFrame(updateEdges);
    return section;
  }

  function mount(root = document.querySelector("#direct-primitives")) {
    if (!root || root.querySelector('[data-spectrum-stat-mounted="true"]')) return null;
    const host = document.createElement("div");
    host.dataset.spectrumStatMounted = "true";
    host.className = "sc-spectrum-stat-versions";
    const labels = [
      ["spectrum", "Spectrum Split"],
      ["accent", "Spectrum Accent"],
      ["glass", "Spectrum Glass"]
    ];
    labels.forEach(([variant, title]) => host.append(create({ variant, title })));
    root.append(host);
    return host;
  }

  window.StudioSegmentedSpectrumStatBadges = Object.freeze({
    create,
    mount,
    metrics: METRICS,
    variants: VARIANTS,
    referenceTier: "standard",
    scalingPolicy: "preserve-ratios"
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", () => mount(), { once: true });
  else mount();
})();

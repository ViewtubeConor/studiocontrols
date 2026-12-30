/**
 * Standalone classic-script port of ViewTube's StudioSpectrumTag and
 * alphabetical spectrum resolver. Keep the palette and interpolation in sync
 * with ViewTube/src/styles/toolboxPalette.ts.
 */
(() => {
  const VT_SPECTRUM_PALETTE_06 = Object.freeze([
    "#FA618A", // Rose
    "#FF7F6B", // Coral
    "#FFA85C", // Orange
    "#FFDA47", // Yellow
    "#C0F240", // Lime
    "#3FEE56", // Green
    "#4EE4BE", // Teal
    "#36E0F6", // Cyan
    "#528FFA", // Royal
    "#A467F4", // Purple
    "#F55EFC", // Magenta
    "#FF7AC8", // Pink
  ]);

  /**
   * Continuous alphabetical rank for A–Z labels. Each suffix letter subdivides
   * the preceding interval in base 27 (A–Z plus the string terminator), so
   * alphabetically inserted labels receive interpolated colors.
   */
  const resolveAlphabeticalSpectrumPosition = (label) => {
    const letters = String(label ?? "").trim().toUpperCase().match(/[A-Z]/g) ?? [];
    if (letters.length === 0) return 0;

    const firstLetter = letters[0];
    if (!firstLetter) return 0;
    const firstIndex = firstLetter.charCodeAt(0) - 65;
    const suffixPosition = letters.slice(1).reduce(
      (position, letter, index) => position + (letter.charCodeAt(0) - 64) / Math.pow(27, index + 1),
      0,
    );
    return Math.max(0, Math.min(1, (firstIndex + suffixPosition) / 26));
  };

  const interpolateSpectrumColor = (position) => {
    const scaledPosition = Math.max(0, Math.min(1, position)) * (VT_SPECTRUM_PALETTE_06.length - 1);
    const startIndex = Math.floor(scaledPosition);
    const endIndex = Math.min(startIndex + 1, VT_SPECTRUM_PALETTE_06.length - 1);
    const blend = scaledPosition - startIndex;
    const start = Number.parseInt(VT_SPECTRUM_PALETTE_06[startIndex].slice(1), 16);
    const end = Number.parseInt(VT_SPECTRUM_PALETTE_06[endIndex].slice(1), 16);
    const channel = (shift) => {
      const from = (start >> shift) & 0xff;
      const to = (end >> shift) & 0xff;
      return Math.round(from + (to - from) * blend).toString(16).padStart(2, "0");
    };
    return `#${channel(16)}${channel(8)}${channel(0)}`.toUpperCase();
  };

  /** Returns the donor's continuous, interpolated color for an alphabetic label. */
  const getAlphabeticalSpectrumColor = (label) =>
    interpolateSpectrumColor(resolveAlphabeticalSpectrumPosition(label));

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));

  const normalizeLabel = (value) => String(value ?? "").trim().toUpperCase();

  /**
   * Render the standalone equivalent of StudioSpectrumTag.
   * Static tags are spans; interactive tags are native buttons.
   */
  const createStudioSpectrumTag = ({
    label = "",
    spectrumKey,
    selected = false,
    className = "",
    size = "16px",
    interactive = false,
    ariaLabel,
  } = {}) => {
    const normalized = normalizeLabel(label);
    const identity = normalizeLabel(spectrumKey ?? label);
    const color = getAlphabeticalSpectrumColor(identity);
    const resolvedSize = size === "20px" ? "20px" : "16px";
    const classes = [
      "vt-studio-spectrum-tag",
      resolvedSize === "20px" && "is-20px",
      selected && "is-selected",
      className,
    ].filter(Boolean).join(" ");
    const safeClasses = escapeHtml(classes);
    const safeIdentity = escapeHtml(identity);
    const safeLabel = escapeHtml(normalized);
    const style = `--vt-spectrum-tag-color: ${color}`;

    if (!interactive) {
      return `<span class="${safeClasses}" data-vt-studio-exception="vault-spectrum-tag" data-size="${resolvedSize}" data-tag="${safeIdentity}" style="${style}">${safeLabel}</span>`;
    }

    return `<button type="button" class="${safeClasses}" data-vt-studio-exception="vault-spectrum-tag" data-size="${resolvedSize}" data-tag="${safeIdentity}" aria-label="${escapeHtml(ariaLabel ?? normalized)}" aria-pressed="${Boolean(selected)}" style="${style}">${safeLabel}</button>`;
  };

  const SPECTRUM_DEMO_LABELS =   [
      "ACCESSIBILITY",
      "ANALYTICS",
      "ANIMATION",
      "ART",
      "ASSETS",
      "AUDIO",
      "BACKGROUND",
      "BRANDING",
      "CAMERA",
      "CAPTIONS",
      "CHAPTERS",
      "COLOR",
      "CONTENT",
      "DESIGN",
      "DOCUMENTARY",
      "EDITING",
      "EFFECTS",
      "EXPORT",
      "FONTS",
      "FRAMES",
      "GRAPHICS",
      "HISTORY",
      "ILLUSTRATION",
      "IMAGES",
      "INTRO",
      "LIGHTING",
      "MATERIALS",
      "MOTION",
      "MUSIC",
      "NARRATION",
      "OVERLAYS",
      "PALETTE",
      "PHOTOGRAPHY",
      "POSTER",
      "PRESETS",
      "PROJECTS",
      "PUBLISHING",
      "RENDER",
      "RESEARCH",
      "SCENES",
      "SCRIPTS",
      "SOUND",
      "STORYBOARD",
      "SUBTITLES",
      "TEXTURES",
      "THUMBNAILS",
      "TITLES",
      "TRANSITIONS",
      "VIDEO",
      "VISUALS"
  ];

  /** Toggle a rendered tag's pressed state and matching selected treatment. */
  const toggleStudioSpectrumTag = (tag) => {
    if (!tag) return false;
    const selected = tag.getAttribute("aria-pressed") !== "true";
    tag.setAttribute("aria-pressed", String(selected));
    tag.classList.toggle("is-selected", selected);
    return selected;
  };

  /** Append the source-backed specimen family to the direct primitive catalog. */
  const mountStudioSpectrumTagFamily = (root = globalThis.document?.querySelector("#direct-primitives")) => {
    if (!root || root.querySelector('[data-primitive="StudioSpectrumTag"]')) return null;

    const family = root.ownerDocument.createElement("section");
    family.className = "sc-section sc-spectrum-tags-family";
    family.dataset.primitive = "StudioSpectrumTag";
    family.innerHTML = `
      <div class="sc-section-head">
        <h2>StudioSpectrumTag / 50 ALPHABETICAL TAGS</h2>
        <p>Vault donor · continuous alphabetical color identity · tap to select</p>
      </div>
      <div class="sc-family-versions">50 ORDERED TAGS · TAP TO SELECT · TAP AGAIN TO RESET</div>
      <div class="sc-spectrum-tag-specimen">
        <div class="sc-spectrum-tag-specimen__label">A–Z · ALPHABETICAL SPECTRUM · 16PX DEFAULT</div>
        <div class="sc-spectrum-tag-row" data-spectrum-size="16px" aria-label="50 selectable 16px alphabetical spectrum tags">
          ${SPECTRUM_DEMO_LABELS.map((label) => createStudioSpectrumTag({
            label,
            interactive: true,
            ariaLabel: `Toggle ${label} 16px tag`,
          })).join("")}
        </div>
        <div class="sc-spectrum-tag-specimen__label">A–Z · ALPHABETICAL SPECTRUM · 20PX EXPANDED</div>
        <div class="sc-spectrum-tag-row" data-spectrum-size="20px" aria-label="50 selectable 20px alphabetical spectrum tags">
          ${SPECTRUM_DEMO_LABELS.map((label) => createStudioSpectrumTag({
            label,
            size: "20px",
            interactive: true,
            ariaLabel: `Toggle ${label} 20px tag`,
          })).join("")}
        </div>
        <p class="sc-spectrum-tag-note">Tap any tag to apply its fully saturated spectrum color with black text. Tap it again to restore the default 35%-white fill. Both size variants share the same alphabetical spectrum identity and selection behavior.</p>
      </div>`;

    family.addEventListener("click", (event) => {
      const tag = event.target.closest("button.vt-studio-spectrum-tag");
      if (!tag || !family.contains(tag)) return;
      toggleStudioSpectrumTag(tag);
    });

    root.append(family);
    return family;
  };

  globalThis.StudioSpectrumTag = Object.freeze({
    VT_SPECTRUM_PALETTE_06,
    resolveAlphabeticalSpectrumPosition,
    getAlphabeticalSpectrumColor,
    createStudioSpectrumTag,
    toggleStudioSpectrumTag,
    SPECTRUM_DEMO_LABELS,
    mountStudioSpectrumTagFamily,
  });

  if (typeof document !== "undefined") {
    const mount = () => mountStudioSpectrumTagFamily();
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", mount, { once: true });
    } else {
      mount();
    }
  }
})();

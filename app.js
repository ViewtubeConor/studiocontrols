const SPLITS = ["none", "left", "right", "double"];
const SPLIT_LAYOUT_CODES = Object.freeze({ A:"none", B:"left", C:"right", D:"double" });
const GLASS_BUTTON_SELECTION = Object.freeze(["1B","2B","3A","3B","3D","4B","5B","6B","7B","8D","9A","10A","10B","10D"]);
// Lucide icon paths are embedded locally: no runtime CDN or icon-font dependency.
const ICONS = {
  "sliders-horizontal": '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  eyedropper: '<path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m14 6 4 4"/><path d="m16 4 4 4"/><path d="M18 2l4 4-8 8-4-4z"/>',
  "panel-top": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
  "scan-search": '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><circle cx="11" cy="11" r="3"/><path d="m16 16-2.2-2.2"/>',
  "list-filter": '<path d="M3 6h18"/><path d="M6 12h12"/><path d="M10 18h4"/>',
  layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
  "layout-dashboard": '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  "folder-tree": '<path d="M20 10V5a2 2 0 0 0-2-2H9l-2 3H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h5"/><path d="M8 12h5"/><path d="M13 12v7"/><path d="M13 19h5"/><circle cx="20" cy="19" r="2"/><circle cx="15" cy="12" r="2"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  refresh: '<path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.8-2L20 12M4 12l2.6 5a7 7 0 0 0 11.8-2"/>',
  "thumbs-up": '<path d="M7 10v12H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3Z"/><path d="M7 10 12 2a3 3 0 0 1 3 3l-1 5h5a3 3 0 0 1 3 3l-2 7a3 3 0 0 1-3 2H7"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  "thumbs-up": '<path d="M7 10v12H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h3Z"/><path d="M7 10 12 2a3 3 0 0 1 3 3l-1 5h5a3 3 0 0 1 3 3l-2 7a3 3 0 0 1-3 2H7"/>',

  "image": '<rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  "video": '<rect x="3" y="5" width="13" height="14" rx="1"/><path d="m16 10 5-3v10l-5-3"/>',
  "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  "music": '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  "file": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  "folder": '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  "chevron-left": '<path d="m15 18-6-6 6-6"/>',
  "chevron-right": '<path d="m9 18 6-6-6-6"/>',
  "shapes": '<circle cx="8" cy="8" r="3"/><rect x="13" y="4" width="7" height="7" rx="1"/><path d="m5 20 4-7 4 7H5Z"/>',
  settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/>'
};
const icon = (kind) => {
  const paths = ICONS[kind] || ICONS["panel-top"];
  return `<svg class="sc-icon ${kind === "chevron" ? "sc-chevron" : ""}" data-library-icon="${kind}" data-icon-source="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
};
const rail = (kind, side, extra = "") => kind === "chevron"
  ? window.StudioRailElements.disclosureRailMarkup({side, extra: extra || 'data-chevron-rail="true"'})
  : window.StudioRailElements.iconRailMarkup({kind:"icon",iconMarkup:icon(kind),side,extra});
const innerRail = (kind, side) => {
  const markup = rail(kind, side);
  return kind === "chevron"
    ? markup.replace("sc-rail-element--disclosure", "sc-inner-section-rail sc-rail-element--disclosure")
    : markup.replace("sc-rail-element--icon", "sc-inner-section-rail sc-rail-element--icon");
};

globalThis.StudioIcon = Object.freeze({ markup: icon, rail, innerRail });
const splitLabel = (extra = "") => `<span class="sc-split-label sc-face" data-vt-studio-button-face data-vt-studio-split-label data-text-base="STUDIO UI" ${extra}>STUDIO UI</span>`;

const GLASS_BUTTON_VARIANTS = Object.freeze([
  { id: "01", label: "01 · VOL IV CANON", ariaName: "INTRO.MP4", content: '<span class="sc-glass-primary sc-face" data-text-base="INTRO.MP4">INTRO.MP4</span>' },
  { id: "02", label: "02 · DARK TRIM PRO", ariaName: "B-ROLL", content: '<span class="sc-glass-primary sc-face" data-text-base="B-ROLL">B-ROLL</span><small class="sc-glass-meta">00:08.4</small>' },
  { id: "03", label: "03 · SPECTRUM MONTAGE", ariaName: "MONTAGE", content: '<span class="sc-glass-primary sc-face" data-text-base="MONTAGE">MONTAGE</span><small class="sc-glass-meta sc-glass-meta-rail">12 SHOTS · 08.2s</small>' },
  { id: "04", label: "04 · AUDIO WAVE", ariaName: "MUSIC", content: '<small class="sc-glass-meta sc-glass-top-label">MUSIC</small><span class="sc-glass-wave" aria-hidden="true">' + Array.from({length: 42}, () => '<i></i>').join("") + '</span>' },
  { id: "05", label: "05 · CHAPTER CLIP", ariaName: "PRATZEN HEIGHTS", content: '<span class="sc-glass-chapter">03</span><span class="sc-glass-primary sc-face" data-text-base="PRATZEN HEIGHTS">PRATZEN HEIGHTS</span>' },
  { id: "06", label: "06 · THUMBNAIL CLIP", ariaName: "PRIMARY SHOT", content: '<span class="sc-glass-thumb" aria-hidden="true"></span><span class="sc-glass-primary sc-face" data-text-base="PRIMARY SHOT">PRIMARY SHOT</span>' },
  { id: "07", label: "07 · STATUS CLIP", ariaName: "APPROVED", content: '<span class="sc-glass-status" aria-hidden="true"></span><span class="sc-glass-primary sc-face" data-text-base="APPROVED">APPROVED</span><small class="sc-glass-meta">12.6s</small>' },
  { id: "08", label: "08 · RANGE CLIP", ariaName: "INTERVIEW", content: '<small class="sc-glass-range">01:14</small><span class="sc-glass-primary sc-face" data-text-base="INTERVIEW">INTERVIEW</span><small class="sc-glass-range sc-glass-range-out">01:27</small>' },
  { id: "09", label: "09 · KEYFRAME CLIP", ariaName: "CAMERA MOVE", content: '<span class="sc-glass-primary sc-face" data-text-base="CAMERA MOVE">CAMERA MOVE</span><span class="sc-glass-keys" aria-hidden="true"><i></i><i></i><i></i></span>' },
  { id: "10", label: "10 · MINIMAL GLASS", ariaName: "MINIMAL", content: '<span class="sc-glass-primary sc-face" data-text-base="MINIMAL">MINIMAL</span>' },
]);

const glassButtonFace = (glassVariant) => {
  const variant = GLASS_BUTTON_VARIANTS.find((item) => item.id === String(glassVariant)) || GLASS_BUTTON_VARIANTS[0];
  return `<span class="sc-split-label sc-face sc-glass-button-face" data-vt-studio-button-face data-vt-studio-split-label>${variant.content}<span class="sc-glass-trim sc-glass-trim-start" aria-hidden="true"></span><span class="sc-glass-trim sc-glass-trim-end" aria-hidden="true"></span></span>`;
};

const StudioSplitButton = (split, glassVariant = null) => {
  const left = split === "left" || split === "double" ? rail("sliders-horizontal", "start") : "";
  const right = split === "right" || split === "double" ? rail("panel-top", "end") : "";
  const variant = glassVariant == null ? null : (GLASS_BUTTON_VARIANTS.find((item) => item.id === String(glassVariant)) || GLASS_BUTTON_VARIANTS[0]);
  const face = variant ? glassButtonFace(variant.id) : splitLabel();
  const variantAttrs = variant ? ` data-glass-variant="${variant.id}" data-glass-name="${variant.label}"` : "";
  const label = variant ? variant.ariaName : "STUDIO UI";
  return `<button class="sc-control sc-split-shell sc-button sc-split-control" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="${split}" data-split="${split}"${variantAttrs} data-size="standard" aria-label="${label}"${variant ? ` aria-description="${variant.label}"` : ""} aria-pressed="false" data-selected="false">${left}${face}${right}</button>`;
};

const inputField = (id, variant, split) => {
  const left = split === "left" || split === "double" ? rail("search", "start") : "";
  const right = split === "right" || split === "double" ? rail("scan-search", "end") : "";
  const input = `<input id="${id}" class="sc-input" data-variant="${variant}" data-vt-studio-control="true" data-size="standard" aria-label="STUDIO UI" placeholder=" " value="${variant === "simple" ? "STUDIO UI" : ""}">`;
  const content = `<span class="sc-split-field sc-input-face">${input}</span>`;
  return `<label class="sc-control sc-split-shell sc-split-control sc-input-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" data-input-split="${split}">${left}${content}${right}</label>`;
};

const editableBadgeInputField = (id, split) => {
  const left = split === "left" || split === "double" ? rail("search", "start") : "";
  const right = split === "right" || split === "double" ? rail("scan-search", "end") : "";
  return `<label class="sc-control sc-split-shell sc-split-control sc-input-shell sc-editable-badge-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" data-input-split="${split}" data-variant-group="editable-badge">
    ${left}<span class="sc-split-field sc-input-face"><input id="${id}" class="sc-input sc-editable-badge-input" data-vt-studio-control="true" data-size="standard" data-editable-badge-input aria-label="STUDIO UI" value="STUDIO UI" autocomplete="off" spellcheck="false"></span>${right}
  </label>`;
};

const StudioGlossyEditableInput = (id) => {
  const door = (variant, suffix, title, hint, smoke = false) => `
    <div class="sc-input-variant-group sc-glossy-editable-input-group" data-variant-group="glossy-editable-input-${variant}">
      <div class="sc-family-versions">${title}</div>
      <div class="sc-glass-input-shell sc-control sc-split-shell sc-split-control" data-geometry="shared-split" data-glass-input-shell data-glass-input-variant="${variant}" data-glass-input-revealed="false" data-vt-studio-control="true" data-split="left">
        ${innerRail("search","start")}
        <span class="sc-glass-input-underlay"><input id="${id}-${suffix}-field" class="sc-input" data-glass-editable-input data-vt-studio-control="true" aria-label="Editable badge text" value="EDIT" autocomplete="off" spellcheck="false"></span>
        ${smoke ? '<span class="sc-glass-input-smoke" data-glass-input-smoke aria-hidden="true"><span class="sc-glass-input-smoke-puff puff-a"></span><span class="sc-glass-input-smoke-puff puff-b"></span><span class="sc-glass-input-smoke-puff puff-c"></span><span class="sc-glass-input-smoke-puff puff-d"></span><span class="sc-glass-input-smoke-puff puff-e"></span><span class="sc-glass-input-smoke-puff puff-f"></span></span>' : ""}
        <button class="sc-glass-input-cover" type="button" data-glass-input-cover aria-label="Reveal badge text field to edit">
          <span class="sc-glass-input-cover-face" data-text-base="EDIT">EDIT</span>
          <span class="sc-glass-input-led" data-glass-input-led aria-hidden="true"></span>
        </button>
      </div>
      <div class="sc-family-versions sc-glass-input-hint">${hint}</div>
    </div>`;
  return `
    <div class="sc-glossy-editable-input-family">
      ${door("standard", "standard", "GLOSSY DOOR · TAP TO EDIT", "PAUSES, FLASHES, THEN OPENS.")}
      ${door("smoke", "smoke", "SMOKE DOOR", "OPAQUE, OUTLINED PUFFS RISE AS IT OPENS.", true)}
    </div>`;
};


const StudioTextInput = (id) => `
  <div class="sc-text-family" data-primitive="StudioTextInput">
    <div class="sc-input-variant-group" data-variant-group="standard-input">
      <div class="sc-family-versions">STANDARD TEXT INPUT · NONE · LEFT · RIGHT · DOUBLE</div>
      <div class="sc-input-variants">
        ${SPLITS.map((split) => `<div class="sc-input-row" data-split="${split}">${inputField(`${id}-${split}-simple`, "simple", split)}</div>`).join("")}
      </div>
    </div>
    <div class="sc-input-variant-group" data-variant-group="editable-badge">
      <div class="sc-family-versions">EDITABLE BADGE · NONE · LEFT · RIGHT · DOUBLE</div>
      <div class="sc-input-variants">
        ${SPLITS.map((split) => `<div class="sc-input-row" data-split="${split}">${editableBadgeInputField(`${id}-editable-badge-${split}`, split)}</div>`).join("")}
      </div>
    </div>
    ${StudioGlossyEditableInput(id)}
  </div>`;


/* Shared DOM form of the canonical text-input primitive. Slider numeric entry
   composes this exact shell and field instead of creating a parallel input. */
function createStudioInputPrimitive({
  id, label = "STUDIO UI", value = "", inputMode = "text", disabled = false
} = {}) {
  if (!id) throw new TypeError("StudioInputPrimitive requires an id.");
  const template = document.createElement("template");
  template.innerHTML = inputField(id, "simple", "none").trim();
  const root = template.content.firstElementChild;
  const field = root?.querySelector(".sc-input");
  if (!root || !field) throw new Error("Canonical Studio text-input markup could not be created.");

  root.classList.add("sc-input-primitive");
  root.removeAttribute("data-size");
  field.removeAttribute("data-size");
  field.value = String(value);
  field.inputMode = inputMode;
  field.autocomplete = "off";
  field.spellcheck = false;
  field.disabled = Boolean(disabled);
  field.setAttribute("aria-label", label);
  return { root, field };
}

window.StudioInputPrimitive = Object.freeze({
  create: createStudioInputPrimitive
});


const StudioTextArea = (id) => `<div class="sc-textarea-family" data-primitive="StudioTextArea"><div class="sc-family-versions">SIMPLE</div><div class="sc-textarea-variants"><div class="sc-textarea-specimen"><textarea id="${id}-simple" class="sc-textarea" data-vt-studio-control="true" data-vt-studio-field-kind="textarea" data-size="standard" rows="4" spellcheck="false" autocorrect="off" autocapitalize="off" placeholder="TYPE HERE" aria-label="STUDIO UI"></textarea></div></div></div>`;


const StudioDropdown = (split, id) => {
  const left = split === "left" || split === "double" ? rail("list-filter", "start") : "";
  const right = rail("chevron", "end", 'data-chevron-rail="true"');
  const option = (value, label, selected) => `<button class="sc-option" type="button" role="option" aria-selected="${selected}" data-value="${value}"><span class="sc-option-label" data-text-base="${label}">${label}</span></button>`;
  return `
    <div class="sc-dropdown" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-open="false" data-size="standard" data-split="${split}">
      <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-end-rail="true" data-dropdown-trigger aria-label="STUDIO UI" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
        ${left}${splitLabel('data-vt-studio-dropdown-value')}${right}
      </button>
      <div class="sc-menu" id="${id}-menu" role="listbox" aria-label="Sort items" data-menu-split="${split}">
        ${option("recent", "STUDIO UI", "true")}
        ${option("name", "STUDIO UI", "false")}
        ${option("created", "STUDIO UI", "false")}
      </div>
    </div>`;
};


window.StudioDropdownPrimitive = Object.freeze({
  create: (split = "right", id = "studio-dropdown-menu") => StudioDropdown(split, id)
});



const LEGEND_MULTI_OPTIONS = [
  { value:"a",label:"SERIES A" },
  { value:"b",label:"SERIES B" },
  { value:"c",label:"SERIES C" }
];
const StudioTopSplitModule = (split) => {
  const left = split === "left" || split === "double" ? rail("layers", "start") : "";
  const right = split === "right" || split === "double" ? rail("layout-dashboard", "end") : "";
  return `
    <section class="sc-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-size="standard" data-tone="default">
      <div class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard">${left}${splitLabel()}${right}</div>
      <div class="sc-module-body"><div class="sc-module-body-content"><strong class="sc-module-body-title">STUDIO UI</strong><p class="sc-module-body-subtitle">Studio control text and supporting detail.</p></div></div>
    </section>`;
};



const StudioTopSplitInputModule = (split, id) => {
  const header = inputField(id, "simple", split).replace(
    'class="sc-control sc-split-shell sc-split-control sc-input-shell"',
    'class="sc-control sc-split-shell sc-split-control sc-input-shell sc-module-head sc-module-head-input"'
  );
  return `
    <section class="sc-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-vt-studio-top-split-input-module="true" data-size="standard" data-tone="default">
      ${header}
      <div class="sc-module-body"><div class="sc-module-body-content"><strong class="sc-module-body-title">STUDIO UI</strong><p class="sc-module-body-subtitle">Studio control text and supporting detail.</p></div></div>
    </section>`;
};

const StudioTopSplitTextAreaModule = (split, id) => {
  const left = split === "left" || split === "double" ? rail("layers", "start") : "";
  const right = split === "right" || split === "double" ? rail("layout-dashboard", "end") : "";
  return `
    <section class="sc-module sc-top-split-textarea-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-vt-studio-top-split-textarea-module="true" data-size="standard" data-tone="default">
      <div class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard">${left}${splitLabel()}${right}</div>
      <textarea id="${id}-body" class="sc-module-body-textarea sc-textarea" data-vt-studio-control="true" data-vt-studio-field-kind="textarea" data-size="standard" rows="4" spellcheck="false" autocorrect="off" autocapitalize="off" placeholder="TYPE HERE" aria-label="STUDIO UI"></textarea>
    </section>`;
};

const StudioCollapsingTopSplitModule = (split) => {
  const left = split === "left" || split === "double" ? rail("folder-tree", "start") : "";
  const splitRight = split === "right" || split === "double" ? rail("layout-dashboard", "end", 'data-vt-split-right="true"') : "";
  const right = rail("chevron", "end", 'data-chevron-rail="true"');
  return `
    <details class="sc-module sc-collapsing" data-vt-studio-control="true" data-vt-studio-collapsing-split-module="true" data-size="standard" data-tone="default" data-open="false">
      <summary class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-end-rail="true" data-size="standard">${left}${splitLabel()}${splitRight}${right}</summary>
      <div class="sc-module-body">
        <div class="sc-module-body-content">
          <strong class="sc-module-body-title">MODULE CONTENT</strong>
          <p class="sc-module-body-subtitle">Supporting content sits in the outer module body before the nested section. It demonstrates the spacing and reading flow between the module header and its inner section.</p>
        </div>
        <details class="sc-inner-section" data-vt-studio-inner-section="true" data-size="standard" open>
          <summary class="sc-inner-section-head">
            ${innerRail("layers", "start")}
            <span class="sc-inner-section-title">INNER SECTION</span>
            ${innerRail("layout-dashboard", "end")}
          </summary>
          <div class="sc-inner-section-body">
            <div class="sc-inner-section-content">
              <strong class="sc-module-body-title">INNER SECTION CONTENT</strong>
              <p class="sc-module-body-subtitle">This body belongs to the nested collapsible section. Its content remains inside the full-width section perimeter and is revealed or hidden by its own header.</p>
            </div>
          </div>
        </details>
      </div>
    </details>`;
};







const StudioMultiSectionModule = (id, customSections) => {
  const defaultSections = [
    { key:"overview", label:"OVERVIEW", icon:"layers", body:"OVERVIEW CONTENT\nA persistent section header with an independently expanding content area." },
    { key:"schedule", label:"SCHEDULE", icon:"calendar", body:"SCHEDULE CONTENT\nEach section can remain open while another section is expanded." },
    { key:"metadata", label:"METADATA", icon:"database", body:"METADATA CONTENT\nThe section list stays visible in both open and collapsed states." }
  ];
  const sections = Array.isArray(customSections) && customSections.length ? customSections : defaultSections;
  const renderSection = (section,index) => {
    const key = String(section.key || index);
    const label = String(section.label || "SECTION");
    const open = section.defaultOpen === false ? false : (index === 0 || section.defaultOpen === true);
    return '<section class="sc-ms-section" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base" data-open="' + String(open) + '" data-section-index="' + index + '">' +
      '<button class="sc-ms-header" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base" type="button" aria-expanded="' + String(open) + '" aria-controls="' + id + '-panel-' + key + '" id="' + id + '-header-' + key + '">' +
        '<span class="sc-ms-rail" data-size="standard" aria-hidden="true">' + icon(section.icon || "layers") + '</span><span class="sc-ms-label" data-size="standard">' + label + '</span>' +
      '</button><div class="sc-ms-panel" data-size="standard" id="' + id + '-panel-' + key + '" role="region" aria-labelledby="' + id + '-header-' + key + '" aria-hidden="' + String(!open) + '">' +
        '<div class="sc-ms-panel-inner" data-size="standard">' + (section.content ?? (
          '<div class="sc-module-body-content"><strong class="sc-module-body-title">' +
          label + ' CONTENT</strong><p class="sc-module-body-subtitle">' +
          String(section.body || "").split("\\n")[1] + '</p></div>'
        )) + '</div>' +
      '</div></section>';
  };
  return '<div class="sc-multi-section" data-vt-studio-control="true" data-vt-studio-control-kind="studio-multi-section-module" data-vt-studio-control-family="module" data-vt-library-component="StudioMultiSectionModule" data-size="standard" role="region" aria-label="Multi section module">' +
    sections.map(renderSection).join("") + '</div>';
};

window.StudioModuleCompositions = Object.freeze({
  topSplit: StudioTopSplitModule,
  collapsingTopSplit: StudioCollapsingTopSplitModule,
  topSplitTextArea: StudioTopSplitTextAreaModule,
  multiSection: StudioMultiSectionModule
});

const StudioSquareIconButton = ({icon:kind,label,variant="v1",effect="standard",preset=kind,badge="",tooltip="",counter=false}) => `
  <button class="sc-control sc-button sc-square-icon-button" type="button"
    data-vt-studio-control="true" data-vt-studio-control-family="icon-button" data-vt-library-component="StudioSquareIconButton"
    data-vt-studio-square-icon-button="true" data-icon-variant="${variant}" data-icon-effect="${effect}"
    data-icon-preset="${preset}" data-base-label="${label}" data-vt-studio-button="true" data-selected="false"
    data-pop="false" data-counter-enabled="${counter}" data-success="false"
    aria-label="${label}" aria-pressed="false">
    <span class="sc-square-icon-stage" data-vt-square-icon-stage>
      <span data-vt-square-icon-current>${preset==="asset-pin-star" ? '<svg class="sc-icon" data-icon-source="vault-asset-grid" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 2.8 2.85 5.78 6.38.93-4.62 4.5 1.09 6.36L12 17.37l-5.7 3 1.09-6.36-4.62-4.5 6.38-.93z"/></svg>' : icon(kind)}</span>
      ${effect==="download-success" ? `<span class="sc-square-icon-alternate">${icon("check")}</span>` : ""}
    </span>
    ${effect==="bell-ring" ? `<span class="sc-square-alert-dot" data-vt-square-alert-dot aria-hidden="true"></span>` : ""}
    ${badge!=="" ? `<span class="sc-square-badge" data-vt-square-badge aria-hidden="true"><span class="sc-square-badge-content">${badge}</span></span>` : ""}
    ${counter ? `<span class="sc-square-badge" data-vt-square-badge aria-hidden="true"><span class="sc-square-badge-content">0</span></span>` : ""}
    ${tooltip ? `<span class="sc-square-tooltip" data-vt-square-tooltip role="tooltip">${tooltip}</span>` : ""}
    ${effect==="download-success" ? `<span class="sc-square-success-label" data-vt-square-success-label role="status" aria-live="polite">DOWNLOADED</span>` : ""}
  </button>`;

globalThis.StudioSquareIconButton = StudioSquareIconButton;
const StudioSquareIconButtons = () => {
  const skins = [{variant:"v1",icon:"search"},{variant:"v2",icon:"list-filter"},{variant:"v3",icon:"layers"},{variant:"v4",icon:"settings"}];
  return `<div class="sc-square-icon-family" role="group" aria-label="Square icon button variants and effects"><div class="sc-square-icon-family-title">STUDIO UI</div>
    <div class="sc-square-icon-row" aria-label="Visual variants">
      ${skins.map((skin)=>StudioSquareIconButton({icon:skin.icon,label:skin.icon.toUpperCase()+" "+skin.variant.toUpperCase(),variant:skin.variant,effect:skin.variant==="v3"?"toggle":"standard",preset:skin.icon})).join("")}
    </div>
    <div class="sc-square-icon-row" aria-label="Activation effects">
      ${StudioSquareIconButton({icon:"heart",label:"HEART POP WITH RIPPLE",preset:"heart",effect:"heart-pop",tooltip:"FAVORITE"})}
      ${StudioSquareIconButton({icon:"bell",label:"BELL RING WITH ALERT COUNTER",preset:"bell",effect:"bell-ring",counter:true,tooltip:"NOTIFICATIONS"})}
      ${StudioSquareIconButton({icon:"refresh",label:"SPINNING REFRESH",preset:"refresh",effect:"refresh",tooltip:"REFRESH"})}
      ${StudioSquareIconButton({icon:"thumbs-up",label:"LIKE WITH LIVE COUNTER",preset:"like",effect:"like",counter:true,tooltip:"LIKE"})}
      ${StudioSquareIconButton({icon:"download",label:"DOWNLOAD TO CHECK SUCCESS DEMO",preset:"download-check",effect:"download-success",tooltip:"DOWNLOAD"})}
    </div>
    <div class="sc-square-icon-row" aria-label="Vault Asset Grid star variant">
      ${StudioSquareIconButton({icon:"star",label:"VAULT ASSET GRID STAR",variant:"v3",effect:"toggle",preset:"asset-pin-star",tooltip:"PIN ASSET"})}
    </div>
    <div class="sc-square-icon-row" aria-label="Tooltip and badge variants">
      ${StudioSquareIconButton({icon:"info",label:"TOOLTIP ON HOVER OR FOCUS",preset:"info",effect:"tooltip",tooltip:"EDIT ITEM"})}
      ${StudioSquareIconButton({icon:"bell",label:"NOTIFICATION BADGE",preset:"bell",effect:"notification",badge:"3",tooltip:"3 NEW"})}
      ${StudioSquareIconButton({icon:"check",label:"ACTIVATION POP",preset:"check",effect:"pop-on-activation",tooltip:"ACTIVATED"})}
    </div>
  </div>`;
};

const StudioPanelModule = (id) => {
  const items = [
    { label:"INFO", icon:"info", content:"INFORMATION PANEL\nThe selected panel fills the remaining width beside the square icon rail." },
    { label:"ANALYTICS", icon:"chart", content:"ANALYTICS PANEL\nSwitching rails replaces the active read-only display surface." },
    { label:"SETTINGS", icon:"settings", content:"SETTINGS PANEL\nThe icon rail remains a consistent one-to-one square at every global tier." }
  ];
  return `<section class="sc-panel-module" data-vt-studio-control="true" data-vt-studio-control-kind="panel-module" data-vt-studio-control-family="module" data-vt-library-component="StudioPanelModule" data-size="standard" data-active-index="0">
    <div class="sc-panel-rails" role="group" aria-label="Choose panel">
      ${items.map((item,index)=>`<button class="sc-panel-rail" type="button" aria-label="${item.label}" aria-expanded="${index===0}" aria-pressed="${index===0}" aria-controls="${id}-content" data-active="${index===0}" data-panel-index="${index}">
        <span class="sc-panel-icon" aria-hidden="true">${icon(item.icon)}</span><span class="sc-panel-tooltip" aria-hidden="true">${item.label}</span>
      </button>`).join("")}
    </div>
    <div class="sc-panel-content" id="${id}-content" role="region" aria-label="INFO">
      <div class="sc-text-box" data-vt-studio-control="true" data-vt-studio-text-box="true" data-vt-library-component="StudioTextBox" data-size="standard" contenteditable="false" aria-readonly="true">${items[0].content}</div>
    </div>
  </section>`;
};


/** Empty, content-sized grid with a canonical split-rail icon header cell. */
const StudioSplitRailIconGrid = () => {
  const headings = ["THUMBNAIL", "TITLE", "TAGS", "PROJECTS"];
  const header = '<div class="sc-split-rail-icon-grid__icon" role="columnheader" aria-label="Grid">' + rail("layout-grid", "start") + '</div>' + headings.map(label => '<div class="sc-split-rail-icon-grid__heading" role="columnheader">' + label + '</div>').join("");
  const rows = Array.from({length:3},(_,row)=>Array.from({length:5},(_,column)=> '<div class="sc-split-rail-icon-grid__cell" role="gridcell" data-grid-empty-cell aria-label="Empty ' + (row+1) + '-' + (column+1) + '"></div>').join("")).join("");
  return '<div class="sc-split-rail-icon-grid" data-vt-studio-control="true" data-vt-studio-control-family="module" data-vt-library-component="StudioSplitRailIconGrid" data-size="standard" data-size-tier-scope="composition" data-size-tier-base="standard" data-size-tier-policy="largest" role="grid" aria-label="Split rail icon grid">' + header + rows + '</div>';
};
/** Thumbnail preview paired with the canonical responsive segmented control. */
const THUMBNAIL_ASSET_TAGS = ["ANALYTICS","ART","AUDIO","DOCUMENTARY","HISTORY","MOTION","RESEARCH","THUMBNAIL","VIDEO","VISUALS"];
const thumbnailSpectrumColor = (index) => GLOBAL_PALETTE_HEX[index % GLOBAL_PALETTE_HEX.length];
const thumbnailTagMarkup = () => THUMBNAIL_ASSET_TAGS.map((label,index) => `
  <button class="vt-studio-spectrum-tag sc-thumbnail-spectrum-tag" type="button" data-thumbnail-tag="${label}"
    aria-pressed="false" style="--vt-spectrum-tag-color:${thumbnailSpectrumColor(index)}">${label}</button>`).join("");

const thumbnailInfoBadgeMarkup = () => [
  { icon:"info", label:"ASSET · THUMBNAIL_FINAL.PNG" },
  { icon:"database", label:"TYPE · IMAGE / PNG" },
  { icon:"chart", label:"DIMENSIONS · 1280 × 720" },
  { icon:"layers", label:"FILE SIZE · 2.4 MB" },
  { icon:"calendar", label:"UPDATED · DEC 22, 2026" },
].map((item,index) => `
  <span class="vt-studio-split-left-spectrum-tag" data-thumbnail-info-badge
    style="--vt-spectrum-tag-color:${thumbnailSpectrumColor(index)}">
    <span class="vt-studio-split-left-spectrum-tag__icon" aria-hidden="true">${icon(item.icon)}</span>
    <span class="vt-studio-split-left-spectrum-tag__text">${item.label}</span>
  </span>`).join("");

const StudioThumbnailSegmentedModule = (id, headerVariant = "standard") => {
  const options = [
    { value:"info", label:"INFO" },
    { value:"tags", label:"TAGS" },
    { value:"notes", label:"NOTES" }
  ];
  const optionMarkup = options.map((option,index)=>`
    <button class="sc-segment-option" type="button" data-segment-option="${option.value}" data-thumbnail-panel-switch
      aria-pressed="${index===0}" aria-label="${option.label}">
      <span class="sc-segment-label">${option.label}</span>
    </button>`).join("");
  const header = headerVariant === "text-input"
    ? inputField(`${id}-header`, "simple", "double")
        .replace("<label class=", "<summary class=")
        .replace("</label>", "</summary>")
        .replace(
          'class="sc-control sc-split-shell sc-split-control sc-input-shell"',
          'class="sc-control sc-split-shell sc-split-control sc-input-shell sc-module-head sc-module-head-input sc-thumbnail-module-head"'
        )
        .replace(
          'value="STUDIO UI"',
          'value="THUMBNAIL TITLE"'
        )
        .replace('class="sc-input"', 'class="sc-input" data-thumbnail-title-input')
        .replace('aria-label="STUDIO UI"', 'aria-label="Thumbnail title"')
        .replace(
          rail("scan-search", "end"),
          '<button class="sc-rail sc-split-rail sc-binary-choice is-x-checkbox is-color-swap" type="button" data-vt-studio-split-rail data-vt-split-icon-section data-rail="end" data-thumbnail-x-checkbox role="checkbox" aria-checked="false" aria-label="Select thumbnail" data-state="off"><svg class="sc-binary-mark" viewBox="0 0 50 50" aria-hidden="true" focusable="false"><path class="sc-binary-mark-arm sc-binary-mark-arm-a" pathLength="100" d="M 10 10 L 40 40"/><path class="sc-binary-mark-arm sc-binary-mark-arm-b" pathLength="100" d="M 40 10 L 10 40"/></svg></button>'
        )
    : `<summary class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="double" data-split="double" data-size="standard">${rail("layout-dashboard","start")}<span class="sc-module-title">THUMBNAIL</span>${rail("panel-top","end")}</summary>`;
  return `
    <details class="sc-module sc-collapsing sc-thumbnail-module" open
      data-vt-studio-control="true" data-vt-studio-thumbnail-segmented-module="true"
      data-thumbnail-header-variant="${headerVariant}"
      data-vt-library-component="${headerVariant === "text-input" ? "StudioThumbnailTextInputHeaderModule" : "StudioThumbnailSegmentedModule"}"
      data-size="standard" data-tone="default" data-open="true">
      ${header}
      <div class="sc-module-body">
        <div class="sc-thumbnail-module-content">
          <div class="sc-thumbnail-module-preview" role="img" aria-label="Detailed mountain and sun thumbnail artwork, 16 by 9">
            ${window.StudioThumbnailArtwork.createDetailed(4, "sc-thumbnail-module-preview-artwork")}
          </div>
          <div class="sc-control sc-split-shell sc-segmented-group sc-thumbnail-module-segments"
            data-geometry="shared-split" data-vt-studio-control="true"
            data-vt-studio-control-family="segmented" data-size="standard"
            data-split="none" data-segment-mode="single" data-selected-values="info"
            role="group" aria-label="Thumbnail options">
            <div class="sc-segment-measure" aria-hidden="true">${optionMarkup}</div>
            <div class="sc-segment-rows" data-segment-rows>
              <div class="sc-segmented-row" data-segment-row="0" data-segment-last="true">${optionMarkup}</div>
            </div>
          </div>
          <div class="sc-thumbnail-module-detail" data-thumbnail-detail>
            <section class="sc-thumbnail-module-panel" data-thumbnail-panel="info">
              <div class="sc-thumbnail-asset-info" data-thumbnail-asset-info>
                ${thumbnailInfoBadgeMarkup()}
              </div>
            </section>
            <section class="sc-thumbnail-module-panel" data-thumbnail-panel="tags" hidden>
              <div class="sc-thumbnail-asset-tags sc-tagdd-matrix" data-thumbnail-asset-tags>${thumbnailTagMarkup()}</div>
              <div class="sc-thumbnail-tag-actions" data-thumbnail-tag-actions>
                <div class="sc-thumbnail-tag-matrix-wrap" data-thumbnail-tag-matrix></div>
                <button class="sc-control sc-button sc-thumbnail-apply-tags" type="button" data-thumbnail-apply-tags disabled>
                  <span class="sc-split-label sc-face" data-vt-studio-button-face data-text-format="two-line" data-thumbnail-apply-label><span class="sc-text-title">APPLY</span><span class="sc-text-subtitle">TAGS</span></span>
                </button>
              </div>
            </section>
            <section class="sc-thumbnail-module-panel" data-thumbnail-panel="notes" hidden>
              <textarea id="${id}-notes" class="sc-textarea sc-module-body-textarea sc-thumbnail-notes" data-thumbnail-notes rows="4" spellcheck="false" placeholder="ADD NOTES ABOUT THIS ASSET..." aria-label="Asset notes"></textarea>
            </section>
          </div>
        </div>
      </div>
    </details>`;
};
const StudioThumbnailTextInputHeaderModule = (id) => StudioThumbnailSegmentedModule(id, "text-input");

/** Empty module-family surface using the canonical StudioTextBox geometry and styling. */
const StudioContainer = () => `
  <div
    class="sc-text-box sc-container"
    data-vt-studio-control="true"
    data-vt-studio-control-kind="module"
    data-vt-studio-control-family="module"
    data-vt-library-component="StudioContainer"
    data-family="module"
    data-vt-library-component="StudioContainer"
    data-size="standard"
    role="region"
    aria-label="Container"
  ></div>`;


/** Canonical 16:9 media upload canvas with local image previews and native file selection. */
const StudioUploadFrame = (id, variant = "default") => [
  '<div class="sc-upload-frame" data-vt-studio-control="true" data-vt-studio-control-family="upload" data-vt-library-component="StudioUploadFrame" data-size="standard" data-variant="' + variant + '" data-mode="empty" role="button" tabindex="0" aria-label="Upload images or videos">',
  '<input class="sc-upload-input" id="' + id + '-files" data-upload-input type="file" accept="image/*,video/*" multiple aria-label="Choose image or video files">',
  '<div class="sc-upload-inset" aria-hidden="true"><div class="sc-upload-center"><span class="sc-upload-layers">' + Array.from({length:9},(_,index) => '<i class="sc-upload-layer" style="--layer:' + index + '"></i>').join("") + '<i class="sc-upload-layer sc-upload-layer-core" style="--layer:9"></i></span><div class="sc-upload-disc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/></svg><img data-upload-preview alt=""><video data-upload-video muted loop playsinline preload="metadata"></video></div>',
  '<div class="sc-upload-badge" data-size="compact" data-fixed-size="compact"><span class="sc-upload-rail sc-upload-publisher-rail">' + icon("upload") + '</span><span data-upload-filename>DROP OR CHOOSE FILE</span><span class="sc-upload-rail sc-upload-publisher-rail">' + (variant === "publisher" ? icon("image") : icon("layers")) + '</span></div></div></div></div>'
].join("");

/** Show the established frame and the Publisher-specific source-faithful variant together. */
const StudioUploadFrameVariants = (id) => [
  '<div class="sc-upload-variant-grid">',
  '<div class="sc-upload-variant"><div class="sc-upload-variant-label">STANDARD</div>' + StudioUploadFrame(id, "default") + '</div>',
  '<div class="sc-upload-variant"><div class="sc-upload-variant-label">PUBLISHER</div>' + StudioUploadFrame(id + "-publisher", "publisher") + '</div>',
  '<div class="sc-upload-variant"><div class="sc-upload-variant-label">TIGHT REVEAL · METADATA</div>' + StudioUploadFrame(id + "-metadata", "metadata") + '</div>',
  '</div>'
].join("");
const VIDEO_CATALOG_SAMPLE = [
  {id:"video-01",title:"NAPOLEONIC MILITARY AESTHETICS",views:"128K",duration:"12:48",date:"12/18/26",format:"long",tone:0},
  {id:"video-02",title:"SPLINE · AMBIENT GEOMETRY STUDY",views:"42.6K",duration:"0:58",date:"12/12/26",format:"short",tone:3},
  {id:"video-03",title:"THE VISUAL HISTORY OF THE EMPIRE",views:"9.4K",duration:"08:16",date:"11/29/26",format:"long",tone:6},
  {id:"video-04",title:"MOTION DESIGN PROCESS / STUDY 04",views:"3.2K",duration:"1:24",date:"11/21/26",format:"short",tone:9}
];
const videoThumb = (tone) => '<span class="sc-video-thumb" style="--thumb-tone:' + GLOBAL_PALETTE_HEX[tone % GLOBAL_PALETTE_HEX.length] + '"><span class="sc-video-play" aria-hidden="true">▶</span></span>';
const StudioVideoCatalogDropdown = (id) => [
  '<div class="sc-video-catalog" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-vt-library-component="StudioVideoCatalogDropdown" data-size="standard" data-open="false" data-selected-video="video-01">',
  '<button class="sc-control sc-video-trigger" type="button" data-video-trigger aria-expanded="false" aria-haspopup="listbox" aria-controls="' + id + '-menu">' + videoThumb(0) + '<span class="sc-video-trigger-title" data-video-current-title>NAPOLEONIC MILITARY AESTHETICS</span>' + rail("chevron","end") + '</button>',
  '<div class="sc-video-menu" id="' + id + '-menu" role="group" aria-label="Video catalog" hidden>',
  '<div class="sc-video-menu-tools"><label class="sc-video-search-wrap">' + icon("search") + '<input data-video-search type="search" placeholder="SEARCH BY TITLE" aria-label="Search videos"></label>',
  '<div class="sc-video-filter-row"><label>FORMAT <select data-video-format><option value="all">ALL VIDEOS</option><option value="short">SHORTS ONLY</option><option value="long">LONG FORM ONLY</option></select></label><label>SORT BY <select data-video-sort><option value="date">DATE</option><option value="views">VIEWS</option><option value="length">LENGTH</option><option value="title">TITLE</option></select></label></div></div>',
  '<div class="sc-video-list" role="listbox" aria-label="Available videos" data-video-list>' + VIDEO_CATALOG_SAMPLE.map((video,index) => '<button class="sc-video-option" type="button" role="option" aria-selected="' + String(index===0) + '" data-video-option="' + video.id + '" data-format="' + video.format + '" data-views="' + video.views + '" data-duration="' + video.duration + '" data-date="' + video.date + '" data-title="' + video.title + '" data-tone="' + video.tone + '">' + videoThumb(video.tone) + '<span class="sc-video-option-info"><strong>' + video.title + '</strong><span class="sc-video-tags"><span>' + video.views + ' VIEWS</span><span>' + video.duration + '</span><span>' + video.date + '</span></span></span></button>').join("") + '</div></div></div>'
].join("");


const StudioGlossyFillBar = () => `
  <div class="sc-glossy-fillbar-family" data-vt-library-component="StudioGlossyFillBar">
    <div class="sc-family-versions">GLOSSY FILL BAR · CLICK TO FILL / EMPTY</div>
    <div class="sc-glossy-fillbar-list">
      <button class="sc-glossy-fillbar" type="button" data-glossy-fillbar data-fillbar-variant="prism" data-value="28" role="progressbar" aria-label="Prism progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="28" style="--fill-progress:28%">
        <span class="sc-glossy-fillbar__track"></span><span class="sc-glossy-fillbar__fill"></span><span class="sc-glossy-fillbar__gloss"></span><span class="sc-glossy-fillbar__label">PRISM <b>28%</b></span>
      </button>
      <button class="sc-glossy-fillbar" type="button" data-glossy-fillbar data-fillbar-variant="segmented" data-value="56" role="progressbar" aria-label="Segmented progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="56" style="--fill-progress:56%">
        <span class="sc-glossy-fillbar__track"></span><span class="sc-glossy-fillbar__fill"></span><span class="sc-glossy-fillbar__gloss"></span><span class="sc-glossy-fillbar__label">SEGMENTED <b>56%</b></span>
      </button>
      <button class="sc-glossy-fillbar" type="button" data-glossy-fillbar data-fillbar-variant="liquid" data-value="72" role="progressbar" aria-label="Liquid glass progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" style="--fill-progress:72%">
        <span class="sc-glossy-fillbar__track"></span><span class="sc-glossy-fillbar__fill"></span><span class="sc-glossy-fillbar__gloss"></span><span class="sc-glossy-fillbar__label">LIQUID GLASS <b>72%</b></span>
      </button>
      <button class="sc-glossy-fillbar" type="button" data-glossy-fillbar data-fillbar-variant="sweep" data-value="42" role="progressbar" aria-label="Sweep progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="42" style="--fill-progress:42%">
        <span class="sc-glossy-fillbar__track"></span><span class="sc-glossy-fillbar__fill"></span><span class="sc-glossy-fillbar__gloss"></span><span class="sc-glossy-fillbar__label">SWEEP <b>42%</b></span>
      </button>
    </div>
  </div>`;

const designs = [
  ["StudioSplitButton", "Split button", (split, variant) => StudioSplitButton(split, variant), "FOUR ORIGINAL CANONICAL LAYOUTS · FOURTEEN SELECTED GLOSSY COMBINATIONS"],
  ["StudioGlossyFillBar", "Glossy fill bar", () => StudioGlossyFillBar(), "PRISM · SEGMENTED · LIQUID GLASS · SWEEP · CLICK TO FILL / EMPTY"],
  ["StudioSquareIconButton", "Square Icon Button", () => StudioSquareIconButton({icon:"search",label:"STUDIO UI",variant:"v1",effect:"standard",preset:"search"}), "SQUARE · ICON ONLY · GLOBAL TIER GEOMETRY"],
  ["StudioRailElements", "Rail element buttons", () => '<div class="sc-rail-elements-specimen"><div class="sc-rail-element-demo" data-rail-demo="vertical"><span class="sc-chevron-button-demo-label">UP / DOWN</span><span class="sc-rail-element-square sc-chevron-button-square" data-chevron-square="vertical"></span><output data-chevron-demo-value>50</output></div><div class="sc-rail-element-demo" data-rail-demo="left"><span class="sc-chevron-button-demo-label">LEFT</span><span class="sc-rail-element-square sc-chevron-button-square" data-chevron-square="left"></span><output data-chevron-demo-value>50</output></div><div class="sc-rail-element-demo" data-rail-demo="right"><span class="sc-chevron-button-demo-label">RIGHT</span><span class="sc-rail-element-square sc-chevron-button-square" data-chevron-square="right"></span><output data-chevron-demo-value>50</output></div><div class="sc-rail-element-demo" data-rail-demo="double-left"><span class="sc-chevron-button-demo-label">DOUBLE LEFT</span><span class="sc-rail-element-square sc-chevron-button-square" data-chevron-square="double-left"></span></div><div class="sc-rail-element-demo" data-rail-demo="double-right"><span class="sc-chevron-button-demo-label">DOUBLE RIGHT</span><span class="sc-rail-element-square sc-chevron-button-square" data-chevron-square="double-right"></span></div><div class="sc-rail-element-demo" data-rail-demo="icon"><span class="sc-chevron-button-demo-label">ICON BUTTON</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="icon"></span></div><div class="sc-rail-element-demo" data-rail-demo="reset"><span class="sc-chevron-button-demo-label">RESET</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="reset"></span></div><div class="sc-rail-element-demo" data-rail-demo="x"><span class="sc-chevron-button-demo-label">X ACTION</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="x"></span></div><div class="sc-rail-element-demo" data-rail-demo="disclosure"><span class="sc-chevron-button-demo-label">DISCLOSURE</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="disclosure"></span></div><div class="sc-rail-element-demo" data-rail-demo="ampm"><span class="sc-chevron-button-demo-label">AM/PM TOGGLE</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="ampm"></span><output data-ampm-demo-value>AM</output></div><div class="sc-rail-element-demo" data-rail-demo="download"><span class="sc-chevron-button-demo-label">DOWNLOAD</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="download"></span></div><div class="sc-rail-element-demo" data-rail-demo="four-arrow"><span class="sc-chevron-button-demo-label">FOUR-ARROW</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="four-arrow"></span></div><div class="sc-rail-element-demo" data-rail-demo="four-arrow-spin"><span class="sc-chevron-button-demo-label">FOUR-ARROW SPIN</span><span class="sc-rail-element-square sc-chevron-button-square" data-rail-square="four-arrow-spin"></span></div></div>', "UP / DOWN · LEFT · RIGHT · DOUBLE CHEVRONS · ICON · RESET · X ACTION · DISCLOSURE · AM/PM · DOWNLOAD · FOUR-ARROW · SHARED OUTER BORDER"],
  ["StudioTooltips", "Tooltip designs", () => '<div class="sc-tooltip-specimens"><div class="sc-tooltip-demo"><span class="sc-chevron-button-demo-label">BAR TOGGLE TOOLTIP</span><div class="sc-tooltip-specimen" data-tooltip-specimen="bar"><span class="sc-bar-tooltip">62%</span></div><p>VALUE CALLOUT WITH POINTER</p></div><div class="sc-tooltip-demo"><span class="sc-chevron-button-demo-label">PANEL MODULE TOOLTIP</span><div class="sc-tooltip-specimen" data-tooltip-specimen="panel"><span class="sc-panel-tooltip">INFO</span></div><p>ICON RAIL LABEL ON HOVER OR FOCUS</p></div></div>', "BAR VALUE CALLOUT · PANEL ICON LABEL · SHARED TOOLTIP TREATMENT"],
  ["StudioSquareIconButtonEffects", "Square Icon Button Effects", () => StudioSquareIconButtons(), "V1–V4 · HEART · BELL · REFRESH · LIKE · DOWNLOAD"],
  ["StudioTextInput", "Text input", (_split, id) => StudioTextInput(id), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTextArea", "Text area", (_split, id) => StudioTextArea(id), "SIMPLE"],
  ["StudioTextBox", "Text box", () => StudioTextBox(), "READ-ONLY DISPLAY · MULTILINE CONTENT · NON-EDITABLE"],
  ["StudioContainer", "Container", () => StudioContainer(), "EMPTY MODULE SURFACE · TEXT BOX GEOMETRY"],
  ["StudioMultiSectionModule", "Multi section module", (_split,id) => StudioMultiSectionModule(id), "VERTICAL SECTIONS · INDEPENDENT EXPANSION · ALL HEADERS VISIBLE"],
  ["StudioThumbnailSegmentedModule", "Thumbnail / segmented module", (_split,id) => StudioThumbnailSegmentedModule(id), "16:9 PREVIEW · INFO / TAGS / NOTES · COLLAPSING BODY"],
  ["StudioThumbnailTextInputHeaderModule", "Thumbnail module · text input header", (_split,id) => StudioThumbnailTextInputHeaderModule(id), "EDITABLE HEADER · INFO / TAGS / NOTES"],
  ["StudioUploadFrame", "Upload frame", (_split,id) => StudioUploadFrameVariants(id), "STANDARD · PUBLISHER VARIANT · 16:9 MEDIA CANVAS · DRAG / DROP · IMAGE PREVIEW"],
  ["StudioVideoCatalogDropdown", "Video catalog dropdown", (_split,id) => StudioVideoCatalogDropdown(id), "SEARCH · FORMAT FILTER · SORT · THUMBNAIL ROWS"],
  ["StudioPanelModule", "Panel module", (_split,id) => StudioPanelModule(id), "SQUARE ICON RAIL · SINGLE ACTIVE PANEL · LABEL TOOLTIPS"],
  ["StudioSplitRailIconGrid", "Split rail icon grid", () => StudioSplitRailIconGrid(), "EMPTY CONTENT-SIZED GRID · CANONICAL SPLIT RAIL ICON · FOUR COLUMN HEADERS"],
  ["StudioDropdown", "Dropdown", (split, id) => StudioDropdown(split, id), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitModule", "Top split module", (split) => StudioTopSplitModule(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitInputModule", "Top split module · text input header", (split, id) => StudioTopSplitInputModule(split, id), "TEXT INPUT HEADER · NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitTextAreaModule", "Top split module · text area body", (split, id) => StudioTopSplitTextAreaModule(split, id), "TEXT AREA BODY · NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioCollapsingTopSplitModule", "Collapsing top split module", (split) => StudioCollapsingTopSplitModule(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
];

const textSubtitles = { "STUDIO UI": "Studio UI" };
const glassTextSubtitles = { "INTRO.MP4": "VOL IV CANON", "B-ROLL": "00:08.4", "MONTAGE": "12 SHOTS · 08.2s", "MUSIC": "AUDIO WAVE", "PRATZEN HEIGHTS": "CHAPTER 03", "PRIMARY SHOT": "THUMBNAIL CLIP", "APPROVED": "12.6s", "INTERVIEW": "01:14 — 01:27", "CAMERA MOVE": "KEYFRAMES", "MINIMAL": "VOL IV GLASS" };
function applyTextFormat(format) {
  document.documentElement.dataset.textFormat = format;
  document.querySelectorAll("[data-text-base]").forEach((node) => {
    if (node.closest(".sc-input-shell")) return;
    const base = node.dataset.textBase;
    const subtitle = node.hasAttribute("data-text-subtitle") ? node.dataset.textSubtitle : (textSubtitles[base] || glassTextSubtitles[base] || "Studio control text and supporting detail");
    node.dataset.textFormat = format;
    if (format === "one-line") {
      node.textContent = base;
      return;
    }
    const title = document.createElement("span");
    title.className = "sc-text-title";
    title.textContent = base;
    const detail = document.createElement("span");
    detail.className = "sc-text-subtitle";
    detail.textContent = subtitle;
    node.replaceChildren(title, detail);
  });
}
const SIZE_TIERS = Object.freeze(["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]);
const SIZE_METRICS = Object.freeze({ titanic:{height:92}, macro:{height:76}, supreme:{height:60}, standard:{height:44}, medium:{height:36}, compact:{height:28}, mini:{height:20}, micro:{height:12} });
// Shared canonical metric source consumed by opt-in composition sizing policies.
window.StudioSizeMetrics = SIZE_METRICS;
// One canonical eight-tier metric map drives both selectable tiers and composition bases.
const hasCompositionBase = (tier) => Object.prototype.hasOwnProperty.call(SIZE_METRICS, tier);
function resolveCompositionBase(scope) {
  const existing = scope.dataset.sizeTierBase;
  if (SIZE_TIERS.includes(existing)) return existing;
  const policy = scope.dataset.sizeTierPolicy === "dominant" ? "dominant" : "largest";
  const counts = new Map(SIZE_TIERS.map((size) => [size, 0]));
  scope.querySelectorAll("[data-size]:not([data-size-tier-scope])").forEach((node) => {
    if (node.closest("[data-size-tier-scope]") !== scope || node.dataset.fixedSize) return;
    const size = node.dataset.size;
    if (counts.has(size)) counts.set(size, counts.get(size) + 1);
  });
  const populated = [...counts].filter(([, count]) => count > 0);
  if (!populated.length) return SIZE_TIERS.includes(scope.dataset.size) ? scope.dataset.size : "standard";
  if (policy === "dominant") {
    populated.sort((a,b) => b[1] - a[1] || SIZE_TIERS.indexOf(a[0]) - SIZE_TIERS.indexOf(b[0]));
    return populated[0][0];
  }
  return populated.map(([size]) => size).sort((a,b) => SIZE_TIERS.indexOf(a) - SIZE_TIERS.indexOf(b))[0];
}
function responsiveCompositionBase(scope) {
  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const responsiveBase = isMobile ? scope.dataset.sizeTierBaseMobile : scope.dataset.sizeTierBaseDesktop;
  if (hasCompositionBase(responsiveBase)) return responsiveBase;
  if (hasCompositionBase(scope.dataset.sizeTierBase)) return scope.dataset.sizeTierBase;
  // Preserve the initial inferred composition class before child data-size
  // values are rewritten to the user's active selection.
  scope.dataset.sizeTierBase = resolveCompositionBase(scope);
  return scope.dataset.sizeTierBase;
}
function resolveElementTier(ownerTier, offsetValue = 0) {
  const ownerIndex = SIZE_TIERS.indexOf(ownerTier);
  const baseIndex = ownerIndex >= 0 ? ownerIndex : SIZE_TIERS.indexOf("standard");
  const parsedOffset = Number.parseInt(String(offsetValue || "0"), 10);
  const offset = Number.isFinite(parsedOffset) ? parsedOffset : 0;
  const resolvedIndex = Math.max(0, Math.min(SIZE_TIERS.length - 1, baseIndex + offset));
  return SIZE_TIERS[resolvedIndex];
}
function applyTier(tier) {
  const selected = SIZE_TIERS.includes(tier) ? tier : "standard";
  const selectedIndex = SIZE_TIERS.indexOf(selected);
  const scopes = [...document.querySelectorAll("[data-size-tier-scope]")];
  document.documentElement.dataset.size = selected;
  scopes.forEach((scope) => {
    if (scope.dataset.fixedSize) {
      scope.dataset.size = scope.dataset.fixedSize;
      scope.style.setProperty("--sc-composition-scale", "1");
      return;
    }
    const base = responsiveCompositionBase(scope);
    const ratioManaged = scope.dataset.sizeTierPolicy === "preserve-ratios";
    const offsetValue = Number.parseInt(scope.dataset.sizeTierOffset || "0", 10);
    const offset = Number.isFinite(offsetValue) ? offsetValue : 0;
    const scopedIndex = Math.max(0, Math.min(SIZE_TIERS.length - 1, selectedIndex + offset));
    const scopedTier = ratioManaged
      ? (window.StudioChecklistSizing?.resolveCompositionTier(selected) || selected)
      : SIZE_TIERS[scopedIndex];
    scope.dataset.activeSizeTierBase = base;
    scope.dataset.size = scopedTier;
    scope.style.setProperty("--sc-composition-scale", (SIZE_METRICS[scopedTier].height / SIZE_METRICS[base].height).toFixed(6));
  });
  document.querySelectorAll("[data-size]").forEach((node) => {
    if (node.hasAttribute("data-size-tier-scope")) return;
    const owner = node.closest("[data-size-tier-scope]");
    if (owner?.dataset.sizeTierPolicy === "preserve-ratios" && node.dataset.sizeTierScaling) {
      const originTier = node.dataset.sizeTierOrigin || node.dataset.fixedSize || node.dataset.size || "standard";
      const scaling = node.dataset.sizeTierScaling;
      if (scaling === "follow-base") {
        node.dataset.size = owner.dataset.size || selected;
      } else if (scaling === "preserve-ratio") {
        node.dataset.size = window.StudioChecklistSizing?.resolveChildTier(originTier, owner.dataset.size || selected) || originTier;
      }
      return;
    }
    const inheritedTier = owner?.dataset.size || selected;
    node.dataset.size = node.dataset.fixedSize || (node.dataset.sizeTierOffset !== undefined ? resolveElementTier(inheritedTier, node.dataset.sizeTierOffset) : inheritedTier);
  });
}
function randomizePalette() {
  const pairA = document.querySelector("#pair-a");
  const pairB = document.querySelector("#pair-b");
  const firstIndex = Math.floor(Math.random() * GLOBAL_PALETTE_HEX.length);
  const offset = 1 + Math.floor(Math.random() * (GLOBAL_PALETTE_HEX.length - 1));
  const secondIndex = (firstIndex + offset) % GLOBAL_PALETTE_HEX.length;
  pairA.value = GLOBAL_PALETTE_HEX[firstIndex];
  pairB.value = GLOBAL_PALETTE_HEX[secondIndex];
}
function applyPalette() {
  document.documentElement.style.setProperty("--pair-a", document.querySelector("#pair-a").value);
  document.documentElement.style.setProperty("--pair-b", document.querySelector("#pair-b").value);
}
function applyFocusMode(mode) {
  document.documentElement.dataset.focusMode = mode;
  const labels = { stroke: "STROKE", glow: "OUTER GLOW", both: "STROKE + GLOW" };
  document.querySelector("[data-focus-state]").textContent = labels[mode] || labels.stroke;
}
function applyTone(tone) {
  document.querySelectorAll(".sc-module").forEach((node) => { node.dataset.tone = tone; });
}

const GLOBAL_SETTING_GROUPS = Object.freeze([
  ["buttons", "BUTTONS"], ["text-fields", "TEXT FIELDS"], ["elements", "ELEMENTS"],
  ["overlays-feedback", "OVERLAYS & FEEDBACK"], ["modules", "MODULES"], ["number-controls", "NUMBER CONTROLS"], ["controls", "SWITCHES AND TOGGLES"],
  ["word-controls-toggles", "WORD CONTROLS & TOGGLES"], ["dropdowns", "DROPDOWNS"], ["tags-badges", "TAGS AND BADGES"], ["compositions", "COMPOSITIONS"]
]);
const GLOBAL_SETTING_SIZES = Object.freeze([
  ["titanic","TITANIC · 92"],["macro","MACRO · 76"],["supreme","SUPREME · 60"],
  ["standard","STANDARD · 44"],["medium","MEDIUM · 36"],["compact","COMPACT · 28"],
  ["mini","MINI · 20"],["micro","MICRO · 12"]
]);
const GLOBAL_SETTING_COLORS = Object.freeze([
  ["#36E0F6","CYAN"],["#FA618A","ROSE"],["#FF7F6B","CORAL"],["#FFA85C","ORANGE"],
  ["#FFDA47","YELLOW"],["#C0F240","LIME"],["#3FEE56","GREEN"],["#4EE4BE","TEAL"],
  ["#528FFA","ROYAL"],["#A467F4","PURPLE"],["#F55EFC","MAGENTA"],["#FF7AC8","PINK"]
]);
// One canonical named palette; consumers use this derived hex-only projection.
const GLOBAL_PALETTE_HEX = Object.freeze(GLOBAL_SETTING_COLORS.map(([hex]) => hex));
const settingOptionMarkup = (value,label,selected=false,color="") =>
  `<button class="sc-option sc-setting-option" type="button" role="option" aria-selected="${selected}" data-setting-value="${value}" ${color ? `data-setting-color style="--setting-swatch:${color}"` : ""}><span class="sc-option-label">${label}</span></button>`;
const settingDropdownMarkup = ({id,label,setting,split="right",options=[],selected="",group=false}) => {
  const start = split === "left" ? rail("sliders-horizontal","start") : "";
  const end = rail("chevron","end",'data-chevron-rail="true"');
  const current = options.find((option) => option[0] === selected)?.[1] || selected || "SELECT";
  const optionMarkup = group ? "" : options.map(([value,text,color]) => settingOptionMarkup(value,text,value === selected,color)).join("");
  return `
    <div class="sc-setting" data-setting-slot="${setting}">
      <span class="sc-setting-label">${label}</span>
      <div class="sc-dropdown sc-setting-dropdown" id="${id}" data-setting="${setting}" data-setting-options="${setting}" data-group-picker="${group ? "true" : "false"}" data-open="false" data-split="${split}">
        <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-end-rail="true" data-dropdown-trigger data-setting-trigger="${setting}" aria-label="${label}" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
          ${start}<span class="sc-dropdown-label sc-setting-current">${current}</span>${end}
        </button>
        <div class="sc-menu sc-setting-menu" id="${id}-menu" role="listbox" aria-label="${label} options">${optionMarkup}</div>
      </div>
    </div>`;
};
function buildGlobalSettingsBar() {
  const bar = document.querySelector("#global-settings-bar");
  const size = document.querySelector("#size-tier").value;
  const textFormat = document.querySelector("#text-format").value;
  const pairA = document.querySelector("#pair-a").value;
  const pairB = document.querySelector("#pair-b").value;
  const focus = document.querySelector("#focus-mode").value;
  const tone = document.querySelector("#header-tone").value;
  const strokeOptions = [["1","TIER DEFAULT"],["0.75","LIGHT · 75%"],["1.15","MEDIUM · 115%"],["1.3","HEAVY · 130%"],["1.5","EXTRA · 150%"]];
  const textIndex = ["one-line","two-line","title-subtitle"].indexOf(textFormat);
  const textLabel = ["ONE LINE","TWO-LINE BUTTON","TITLE / SUBTITLE"][Math.max(0,textIndex)];
  bar.innerHTML = [
    settingDropdownMarkup({id:"global-size-setting",label:"GLOBAL SIZE",setting:"size",split:"left",options:GLOBAL_SETTING_SIZES,selected:size}),
    `<div class="sc-setting" data-setting-slot="text-format"><span class="sc-setting-label">TEXT FORMAT</span><button id="text-format-toggle" class="sc-control sc-split-shell sc-button sc-split-control sc-settings-text-toggle" type="button" data-vt-studio-control="true" data-vt-studio-button="true" data-setting-toggle="text-format" data-split="right" data-format-index="${Math.max(0,textIndex)}" aria-label="Text format: ${textLabel}. Activate to cycle." aria-pressed="false"><span class="sc-button-face sc-setting-current" data-text-format-value>${textLabel}</span><span class="sc-rail sc-split-rail sc-settings-toggle-rail" data-rail="end" aria-hidden="true"><span class="sc-settings-toggle-track"><span class="sc-settings-toggle-thumb"></span></span></span></button></div>`,
    settingDropdownMarkup({id:"pair-a-setting",label:"PAIR A / PRIMARY",setting:"pair-a",options:GLOBAL_SETTING_COLORS.map(([hex,name])=>[hex,name,hex]),selected:pairA}),
    settingDropdownMarkup({id:"pair-b-setting",label:"PAIR B / SECONDARY",setting:"pair-b",options:GLOBAL_SETTING_COLORS.map(([hex,name])=>[hex,name,hex]),selected:pairB}),
    settingDropdownMarkup({id:"focus-mode-setting",label:"FOCUS MODE",setting:"focus-mode",options:[["stroke","SOLID STROKE"],["glow","OUTER GLOW"],["both","STROKE + GLOW"]],selected:focus}),
    settingDropdownMarkup({id:"stroke-setting",label:"STROKE",setting:"stroke",options:strokeOptions,selected:"1"}),
    settingDropdownMarkup({id:"module-header-tone-setting",label:"MODULE HEADER TONE",setting:"header-tone",options:[["default","DEFAULT"],["accent","ACCENT"]],selected:tone}),
    ...GLOBAL_SETTING_GROUPS.map(([id,label])=>settingDropdownMarkup({id:"group-setting-"+id,label,setting:id,group:true,selected:""}))
  ].join("");
  applyStroke(document.documentElement.style.getPropertyValue("--sc-stroke-scale") || "1");
}
function applyStroke(scale) {
  const allowed = new Set(["0.75","1","1.15","1.3","1.5"]);
  const selected = allowed.has(String(scale)) ? String(scale) : "1";
  document.documentElement.style.setProperty("--sc-stroke-scale",selected);
  const dropdown = document.querySelector('[data-setting="stroke"]');
  if (dropdown) {
    const option = dropdown.querySelector('[data-setting-value="' + selected + '"]');
    const label = option?.querySelector(".sc-option-label")?.textContent || "TIER DEFAULT";
    dropdown.querySelector(".sc-setting-current").textContent = label;
    dropdown.querySelectorAll('[role="option"]').forEach((node)=>node.setAttribute("aria-selected",String(node.dataset.settingValue===selected)));
  }
}
function populateGroupSettingOptions(dropdown) {
  if (dropdown.dataset.groupOptionsBuilt === "true") return;
  const group = document.getElementById(dropdown.dataset.setting);
  const menu = dropdown.querySelector(".sc-menu");
  const specimens = [...(group?.querySelectorAll(".sc-library-subgroup") || [])];
  menu.innerHTML = specimens.map((specimen) => {
    const title = specimen.querySelector(".sc-library-subgroup-title")?.textContent?.trim() || specimen.getAttribute("aria-label") || "SPECIMEN";
    return `<button class="sc-option sc-setting-option" type="button" role="option" aria-selected="false" data-setting-value="${specimen.id}" data-group-target="${specimen.id}"><span class="sc-option-label">${title}</span></button>`;
  }).join("") || settingOptionMarkup("", "NO DESIGNS AVAILABLE");
  dropdown.dataset.groupOptionsBuilt = "true";
}
function selectGlobalSetting(dropdown,option) {
  const setting = dropdown.dataset.setting;
  const value = option.dataset.settingValue;
  if (dropdown.dataset.groupPicker === "true") {
    const target = document.getElementById(value);
    if (target) {
      const group = target.closest(".sc-library-group");
      if (group) group.open = true;
      target.open = true;
      target.scrollIntoView({behavior:"smooth",block:"start"});
    }
    closeDropdown(dropdown,true);
    return;
  }
  if (setting === "size") {
    document.querySelector("#size-tier").value = value;
    applyTier(value);
  } else if (setting === "pair-a" || setting === "pair-b") {
    document.querySelector("#"+setting).value = value;
    applyPalette();
  } else if (setting === "focus-mode") {
    document.querySelector("#focus-mode").value = value;
    applyFocusMode(value);
  } else if (setting === "stroke") {
    applyStroke(value);
  } else if (setting === "header-tone") {
    document.querySelector("#header-tone").value = value;
    applyTone(value);
  }
  const label = option.querySelector(".sc-option-label")?.textContent || value;
  dropdown.querySelector(".sc-setting-current").textContent = label;
  dropdown.querySelectorAll('[role="option"]').forEach((node)=>node.setAttribute("aria-selected",String(node===option)));
  closeDropdown(dropdown,true);
}
function cycleTextFormat(toggle) {
  const formats = ["one-line","two-line","title-subtitle"];
  const labels = ["ONE LINE","TWO-LINE BUTTON","TITLE / SUBTITLE"];
  const index = (Number(toggle.dataset.formatIndex || 0) + 1) % formats.length;
  const format = formats[index];
  toggle.dataset.formatIndex = String(index);
  toggle.querySelector("[data-text-format-value]").textContent = labels[index];
  toggle.setAttribute("aria-label","Text format: "+labels[index]+". Activate to cycle.");
  document.querySelector("#text-format").value = format;
  applyTextFormat(format);
}

function render() {
  const host = document.querySelector("#direct-primitives");
  host.innerHTML = designs.map(([name, title, make, versions], index) => {
    const compositionNames = new Set([
      "StudioGlossyFillBar", "StudioTextInput", "StudioTextArea", "StudioTextBox", "StudioContainer",
      "StudioMultiSectionModule", "StudioThumbnailSegmentedModule", "StudioThumbnailTextInputHeaderModule",
      "StudioPanelModule", "StudioSplitRailIconGrid", "StudioUploadFrame", "StudioVideoCatalogDropdown", "StudioSquareIconButton", "StudioSquareIconButtonEffects", "StudioRailElements", "StudioTooltips",
      "StudioTopSplitModule", "StudioTopSplitInputModule", "StudioTopSplitTextAreaModule", "StudioCollapsingTopSplitModule"
    ]);
    const splitCompositionNames = new Set([
      "StudioTopSplitModule", "StudioTopSplitInputModule", "StudioTopSplitTextAreaModule", "StudioCollapsingTopSplitModule"
    ]);
    const isGlassSplitFamily = name === "StudioSplitButton";
    const baseSplitRows = isGlassSplitFamily
      ? `<div class="sc-split-glass-rows"><div class="sc-family-versions">ORIGINAL SPLIT BUTTONS · CANONICAL</div>${SPLITS.map((split) => `<div class="sc-split-glass-row"><div class="sc-family-versions">ORIGINAL · ${split.toUpperCase()}</div>${make(split)}</div>`).join("")}</div>`
      : "";
    const experimentalRows = isGlassSplitFamily
      ? `<div class="sc-split-glass-rows"><div class="sc-family-versions">SELECTED GLOSSY CLIP VARIANTS · 14 APPROVED COMBINATIONS</div>${GLASS_BUTTON_SELECTION.map((code) => { const variantId = code.slice(0, -1).padStart(2,"0"); const splitCode = code.slice(-1); const split = SPLIT_LAYOUT_CODES[splitCode]; const variant = GLASS_BUTTON_VARIANTS.find((item) => item.id === variantId); return `<div class="sc-split-glass-row" data-glass-specimen="${code}"><div class="sc-family-versions">${code} · ${variant.label} · ${split.toUpperCase()}</div>${make(split, variant.id)}</div>`; }).join("")}</div>`
      : "";
    const variants = isGlassSplitFamily
      ? baseSplitRows + experimentalRows
      : compositionNames.has(name)
        ? `<div class="sc-stage">${splitCompositionNames.has(name) ? make("double", `input-${index}`) : make(`input-${index}`)}</div>`
        : SPLITS.map((split, i) => `<div class="sc-stage">${make(split, `${index}-${i}`)}</div>`).join("");
    return `<section class="sc-section sc-tier-scope" data-size="standard" data-size-tier-scope="specimen" data-size-tier-policy="largest" data-primitive="${name}"><div class="sc-section-head"><h2>${String(index + 1).padStart(2, "0")} / ${title}</h2><p>${name}</p></div>${isGlassSplitFamily ? variants : `<div class="sc-family-versions">${versions}</div><div class="sc-family-container">${variants}</div>`}</section>`;
  }).join("");

  const railElements = host.querySelector('[data-primitive="StudioRailElements"]');
  if (railElements) {
    railElements.dataset.subgroup = "03";
    railElements.dataset.subgroupTitle = "Rail element buttons";
    const iconStage = railElements.querySelector('[data-rail-square="icon"]');
    iconStage.append(window.StudioRailElements.createIconButton({
      label:"Search icon action",
      iconMarkup:icon("search"),
      onActivate:(_event,button) => {
        button.dataset.activated = String(button.dataset.activated !== "true");
      }
    }));
    const disclosureStage = railElements.querySelector('[data-rail-square="disclosure"]');
    disclosureStage.append(window.StudioRailElements.createDisclosureButton({
      label:"Expand section",
      expanded:false,
      onActivate:(_event,button) => {
        button.setAttribute("aria-expanded",String(button.getAttribute("aria-expanded") !== "true"));
      }
    }));
    const ampmStage = railElements.querySelector('[data-rail-square="ampm"]');
    const ampmValue = railElements.querySelector("[data-ampm-demo-value]");
    const ampmRail = window.StudioRailElements.createAmPmToggleRail({
      value: "AM",
      railLabel: "AM/PM Toggle Rail specimen",
      onChange: value => {
        ampmValue.value = value;
        ampmValue.textContent = value;
      }
    });
    ampmStage.append(ampmRail);
    const resetStage = railElements.querySelector('[data-rail-square="reset"]');
    resetStage.append(window.StudioRailElements.createResetButton({
      label:"Reset example"
    }));
    const xStage = railElements.querySelector('[data-rail-square="x"]');
    xStage.append(window.StudioRailElements.createXButton({
      label:"Close example"
    }));
    const downloadStage = railElements.querySelector('[data-rail-square="download"]');
    downloadStage.append(window.StudioRailElements.createDownloadButton({
      label:"Download"
    }));
    const fourArrowStage = railElements.querySelector('[data-rail-square="four-arrow"]');
    fourArrowStage.append(window.StudioRailElements.createToolboxTransformButton({
      expanded:false,
      label:"Toggle four-arrow attention state"
    }));
    const fourArrowSpinStage = railElements.querySelector('[data-rail-square="four-arrow-spin"]');
    fourArrowSpinStage.append(window.StudioRailElements.createToolboxTransformSpinButton());
    railElements.querySelectorAll("[data-chevron-square]").forEach((square) => {
      let value = 50;
      const orientation = square.dataset.chevronSquare;
      const isDouble = orientation.startsWith("double-");
      const direction = isDouble ? orientation.slice("double-".length) : orientation;
      const output = square.parentElement.querySelector("[data-chevron-demo-value]");
      if (isDouble) {
        const firstLast = direction === "left" ? "First" : "Last";
        square.append(window.StudioRailElements.createDoubleChevronRail({
          direction,
          label:firstLast+" page",
          railLabel:firstLast+" page double-chevron button"
        }));
        return;
      }
      const directions = orientation === "vertical" ? ["up","down"] : [orientation];
      square.append(window.StudioRailElements.createChevronRail({
        side:"start", directions,
        railLabel:orientation === "vertical" ? "Up and down chevron buttons" : (orientation.toUpperCase()+" chevron button"),
        onStep:(delta)=>{ value=Math.max(0,Math.min(99,value+delta)); output.value=String(value); output.textContent=String(value); }
      }));
    });
  }

  const legendSection = document.createElement("section");
  legendSection.className = "sc-section sc-legend-multi-specimen";
  legendSection.dataset.primitiveFamily = "legend-multi-dropdown";
  legendSection.innerHTML = '<div class="sc-section-head"><h2>Legend multi</h2><p>StudioLegendMulti</p></div><div class="sc-family-versions">STANDARD · MULTI-SELECT · CLEAR ALL</div><div class="sc-stage" data-legend-multi-stage></div>';
  legendSection.querySelector("[data-legend-multi-stage]").append(StudioLegendMulti.create({
    id: "legend-standard",
    label: "LEGEND",
    items: LEGEND_MULTI_OPTIONS,
    selectedValues: ["a"],
    triggerAriaLabel: "Legend filters",
    menuAriaLabel: "Legend filters"
  }));
  host.append(legendSection);
  applyPalette();
  applyTier(document.querySelector("#size-tier").value);
  applyTone(document.querySelector("#header-tone").value);
  applyFocusMode(document.querySelector("#focus-mode").value);
}
document.querySelector("#direct-primitives").addEventListener("focusout", (event) => {
  const shell = event.target.closest("[data-glass-input-shell]");
  if (shell && !shell.contains(event.relatedTarget)) {
    shell.dataset.glassInputRevealed = "false";
  }
});
document.querySelector("#size-tier").addEventListener("change", (event) => applyTier(event.target.value));
let responsiveTierIsMobile = window.matchMedia("(max-width: 767px)").matches;
window.addEventListener("resize", () => {
  const nextIsMobile = window.matchMedia("(max-width: 767px)").matches;
  if (nextIsMobile === responsiveTierIsMobile) return;
  responsiveTierIsMobile = nextIsMobile;
  applyTier(document.querySelector("#size-tier").value);
});
document.querySelector("#text-format").addEventListener("change", (event) => applyTextFormat(event.target.value));
document.querySelector("#header-tone").addEventListener("change", (event) => applyTone(event.target.value));
document.querySelector("#focus-mode").addEventListener("change", (event) => applyFocusMode(event.target.value));
document.querySelector("#pair-a").addEventListener("change", applyPalette);
document.querySelector("#pair-b").addEventListener("change", applyPalette);

const globalSettingsBar = document.querySelector("#global-settings-bar");
globalSettingsBar.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-setting-toggle='text-format']");
  if (toggle) { cycleTextFormat(toggle); return; }
  const trigger = event.target.closest("[data-setting-trigger]");
  if (trigger) {
    const dropdown = trigger.closest(".sc-dropdown");
    if (dropdown.dataset.groupPicker === "true") populateGroupSettingOptions(dropdown);
    dropdown.dataset.open === "true" ? closeDropdown(dropdown) : openDropdown(dropdown);
    return;
  }
  const option = event.target.closest('[role="option"][data-setting-value]');
  if (option) {
    const dropdown = option.closest(".sc-setting-dropdown");
    if (dropdown) selectGlobalSetting(dropdown,option);
  }
});

document.querySelector("#direct-primitives").addEventListener("click", (event) => {
  const fillBar = event.target.closest("[data-glossy-fillbar]");
  if (fillBar) {
    const next = Number(fillBar.dataset.value) >= 100 ? 0 : 100;
    fillBar.dataset.value = String(next);
    fillBar.style.setProperty("--fill-progress", next + "%");
    fillBar.setAttribute("aria-valuenow", String(next));
    const readout = fillBar.querySelector(".sc-glossy-fillbar__label b");
    if (readout) readout.textContent = next + "%";
    return;
  }
  const revealCover = event.target.closest("[data-glass-input-cover]");
  if (revealCover) {
    const shell = revealCover.closest("[data-glass-input-shell]");
    if (shell) {
      shell.dataset.glassInputRevealed = "true";
      shell.querySelector("[data-glass-editable-input]")?.focus({preventScroll:true});
    }
    return;
  }
  const studioButton = event.target.closest("[data-vt-studio-button]");
  if (studioButton) {
    const effect = studioButton.dataset.iconEffect;
    if (studioButton.matches("[data-vt-studio-square-icon-button]")) {
      studioButton.dataset.pop = "false";
      void studioButton.offsetWidth;
      studioButton.dataset.pop = "true";
      if (studioButton.dataset.counterEnabled === "true") {
        const counter = studioButton.querySelector("[data-vt-square-badge]");
        if (counter) {
          counter.textContent = String(Number(counter.textContent) + 1);
          studioButton.setAttribute("aria-label", studioButton.dataset.baseLabel + ", " + counter.textContent);
        }
      }
      if (effect === "download-success") {
        const success = studioButton.dataset.success !== "true";
        studioButton.dataset.success = String(success);
        studioButton.setAttribute("aria-label", success ? "DOWNLOAD COMPLETE" : "DOWNLOAD");
      }
      if (effect === "toggle" || studioButton.dataset.iconVariant === "v3") {
        const selected = studioButton.dataset.selected !== "true";
        studioButton.dataset.selected = String(selected);
        studioButton.setAttribute("aria-pressed", String(selected));
      }
      return;
    }
    const selected = studioButton.dataset.selected !== "true";
    studioButton.dataset.selected = String(selected);
    studioButton.setAttribute("aria-pressed", String(selected));
    return;
  }
  const videoTrigger = event.target.closest("[data-video-trigger]");
  if (videoTrigger) {
    const catalog = videoTrigger.closest(".sc-video-catalog");
    const open = catalog.dataset.open !== "true";
    const videoMenu = catalog.querySelector(".sc-video-menu");
    globalThis.StudioDropdownLayer?.attach(videoTrigger, videoMenu);
    if (videoMenu && videoMenu.dataset.scDismissSync !== "true") {
      videoMenu.dataset.scDismissSync = "true";
      videoMenu.addEventListener("studio-dropdown-dismiss", () => {
        catalog.dataset.open = "false";
        videoTrigger.setAttribute("aria-expanded", "false");
      });
    }
    catalog.dataset.open = String(open);
    videoTrigger.setAttribute("aria-expanded", String(open));
    if (open) globalThis.StudioDropdownLayer?.open(videoMenu);
    else globalThis.StudioDropdownLayer?.close(videoMenu);
    return;
  }
  const videoOption = event.target.closest("[data-video-option]");
  if (videoOption) {
    const catalog = videoOption.closest(".sc-video-catalog");
    catalog.dataset.selectedVideo = videoOption.dataset.videoOption;
    catalog.querySelector("[data-video-current-title]").textContent = videoOption.dataset.title;
    catalog.querySelectorAll("[data-video-option]").forEach((option) => option.setAttribute("aria-selected", String(option === videoOption)));
    catalog.dataset.open = "false";
    catalog.querySelector("[data-video-trigger]").setAttribute("aria-expanded", "false");
    globalThis.StudioDropdownLayer?.close(catalog.querySelector(".sc-video-menu"));
    return;
  }
    const thumbnailTitleInput = event.target.closest("[data-thumbnail-title-input]");
  if (thumbnailTitleInput) {
    event.stopPropagation();
    return;
  }
  const thumbnailCheckbox = event.target.closest("[data-thumbnail-x-checkbox]");
  if (thumbnailCheckbox) {
    event.preventDefault();
    event.stopPropagation();
    const checked = thumbnailCheckbox.getAttribute("aria-checked") !== "true";
    thumbnailCheckbox.classList.toggle("is-on", checked);
    thumbnailCheckbox.setAttribute("aria-checked", String(checked));
    thumbnailCheckbox.dataset.state = checked ? "on" : "off";
    thumbnailCheckbox.setAttribute("aria-label", checked ? "Deselect thumbnail" : "Select thumbnail");
    return;
  }
  const thumbnailSegment = event.target.closest("[data-segment-option]");
  if (thumbnailSegment) {
    const module = thumbnailSegment.closest(".sc-thumbnail-module");
    if (!module) return;
    const value = thumbnailSegment.dataset.segmentOption;
    module.querySelectorAll("[data-segment-option]").forEach((button) => button.setAttribute("aria-pressed", String(button === thumbnailSegment)));
    module.querySelectorAll("[data-thumbnail-panel]").forEach((panel) => { panel.hidden = panel.dataset.thumbnailPanel !== value; });
    module.querySelector(".sc-thumbnail-module-segments").dataset.selectedValues = value;
    return;
  }
  const thumbnailTag = event.target.closest("[data-thumbnail-tag]");
  if (thumbnailTag) {
    const selected = thumbnailTag.getAttribute("aria-pressed") !== "true";
    thumbnailTag.setAttribute("aria-pressed", String(selected));
    thumbnailTag.classList.toggle("is-selected", selected);
    return;
  }
  const multiHeader = event.target.closest(".sc-ms-header");
  if (multiHeader) {
    const section = multiHeader.closest(".sc-ms-section");
    const opening = section.dataset.open !== "true";
    section.dataset.open = String(opening);
    multiHeader.setAttribute("aria-expanded", String(opening));
    section.querySelector(".sc-ms-panel").setAttribute("aria-hidden", String(!opening));
    return;
  }
  const panelRail = event.target.closest(".sc-panel-rail");
  if (panelRail) {
    const module = panelRail.closest(".sc-panel-module");
    const index = Number(panelRail.dataset.panelIndex);
    const content = [
      "INFORMATION PANEL\\nThe selected panel fills the remaining width beside the square icon rail.",
      "ANALYTICS PANEL\\nSwitching rails replaces the active read-only display surface.",
      "SETTINGS PANEL\\nThe icon rail remains a consistent one-to-one square at every global tier."
    ];
    const labels = ["INFO", "ANALYTICS", "SETTINGS"];
    module.dataset.activeIndex = String(index);
    module.querySelectorAll(".sc-panel-rail").forEach((node, i) => {
      const active = i === index;
      node.dataset.active = String(active);
      node.setAttribute("aria-expanded", String(active));
      node.setAttribute("aria-pressed", String(active));
    });
    const panel = module.querySelector(".sc-panel-content");
    panel.setAttribute("aria-label", labels[index]);
    panel.querySelector(".sc-text-box").textContent = content[index];
    return;
  }
});
const closeDropdown = (dropdown, restoreFocus = false) => {
  dropdown.dataset.open = "false";
  const trigger = dropdown.querySelector("[data-dropdown-trigger]");
  globalThis.StudioDropdownLayer?.close(dropdown.querySelector(".sc-menu"));
  trigger?.setAttribute("aria-expanded", "false");
  dropdown.querySelectorAll('[role="option"]').forEach((option) => option.dataset.active = "false");
  if (restoreFocus) trigger?.focus({ preventScroll: true });
};
const openDropdown = (dropdown) => {
  const trigger = dropdown.querySelector("[data-dropdown-trigger]");
  const menu = dropdown.querySelector(".sc-menu");
  globalThis.StudioDropdownLayer?.attach(trigger, menu);
  if (menu && menu.dataset.scDismissSync !== "true") {
    menu.dataset.scDismissSync = "true";
    menu.addEventListener("studio-dropdown-dismiss", () => {
      dropdown.dataset.open = "false";
      trigger?.setAttribute("aria-expanded", "false");
      dropdown.querySelectorAll('[role="option"]').forEach((option) => { option.dataset.active = "false"; });
    });
  }
  dropdown.dataset.open = "true";
  globalThis.StudioDropdownLayer?.open(menu);
  trigger?.setAttribute("aria-expanded", "true");
  const options = [...dropdown.querySelectorAll('[role="option"]:not(:disabled)')];
  const selected = options.findIndex((option) => option.getAttribute("aria-selected") === "true");
  setActiveOption(dropdown, selected >= 0 ? selected : 0);
};
const setActiveOption = (dropdown, index) => {
  const options = [...dropdown.querySelectorAll('[role="option"]:not(:disabled)')];
  if (!options.length) return;
  const next = Math.max(0, Math.min(options.length - 1, index));
  options.forEach((option, i) => option.dataset.active = String(i === next));
  dropdown.dataset.activeIndex = String(next);
};
document.querySelector("#direct-primitives").addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-dropdown-trigger]");
  if (trigger) {
    const dropdown = trigger.closest(".sc-dropdown");
    dropdown.dataset.open === "true" ? closeDropdown(dropdown) : openDropdown(dropdown);
    return;
  }
  const option = event.target.closest('[role="option"]');
  if (option) {
    const dropdown = option.closest(".sc-dropdown");
    dropdown.querySelector("[data-vt-studio-dropdown-value]").dataset.textBase = option.querySelector(".sc-option-label").dataset.textBase;
    applyTextFormat(document.querySelector("#text-format").value);
    dropdown.querySelectorAll('[role="option"]').forEach((item) => item.setAttribute("aria-selected", String(item === option)));
    if (dropdown.matches("[data-kanban-stage-dropdown]")) {
      dropdown.dataset.selectedStage = option.dataset.value;
      dropdown.dispatchEvent(new CustomEvent("studio-dropdown-change", {
        bubbles: true,
        detail: { value: option.dataset.value, label: option.querySelector(".sc-option-label")?.dataset.textBase || "" }
      }));
    }
    closeDropdown(dropdown, true);
  }
});
document.addEventListener("keydown", (event) => {
  const dropdown = event.target.closest(".sc-dropdown");
  if (!dropdown) return;
  const options = [...dropdown.querySelectorAll('[role="option"]:not(:disabled)')];
  const active = Number(dropdown.dataset.activeIndex ?? -1);
  if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (dropdown.dataset.open !== "true") openDropdown(dropdown);
    else setActiveOption(dropdown, active + (event.key === "ArrowDown" ? 1 : -1));
  } else if (event.key === "Home" && dropdown.dataset.open === "true") {
    event.preventDefault(); setActiveOption(dropdown, 0);
  } else if (event.key === "End" && dropdown.dataset.open === "true") {
    event.preventDefault(); setActiveOption(dropdown, options.length - 1);
  } else if ((event.key === "Enter" || event.key === " ") && dropdown.dataset.open !== "true") {
    event.preventDefault(); openDropdown(dropdown);
  } else if ((event.key === "Enter" || event.key === " ") && dropdown.dataset.open === "true") {
    event.preventDefault(); options[active]?.click();
  } else if (event.key === "Escape" && dropdown.dataset.open === "true") {
    event.preventDefault(); closeDropdown(dropdown, true);
  }
});
document.querySelectorAll(".sc-collapsing").forEach((details) => details.addEventListener("toggle", () => { details.dataset.open = String(details.open); }));
document.addEventListener("focusin", (event) => {
  const field = event.target.closest("[data-editable-badge-input]");
  if (field) field.closest(".sc-editable-badge-shell")?.setAttribute("data-editing", "true");
});
document.addEventListener("focusout", (event) => {
  const field = event.target.closest("[data-editable-badge-input]");
  if (field) field.closest(".sc-editable-badge-shell")?.removeAttribute("data-editing");
});
document.addEventListener("keydown", (event) => {
  const field = event.target.closest("[data-editable-badge-input]");
  if (!field || event.key !== "Enter") return;
  event.preventDefault();
  field.value = field.value.trim();
  field.blur();
});


/** Read-only display surface ported from ViewTube StudioTextBox. */
const StudioTextBox = () => `
  <div
    class="sc-text-box"
    data-vt-studio-control="true"
    data-vt-studio-text-box="true"
    data-vt-studio-field-kind="textarea-display"
    data-vt-library-component="StudioTextBox"
    data-size="standard"
    contenteditable="false"
    aria-readonly="true"
  >READ-ONLY TEXT DISPLAY
SECOND LINE PRESERVES THE ORIGINAL LINE BREAK
StudioTextBox is a display container, not an editable field.</div>`;


/* Upload frame: native picker, drag/drop, local preview lifecycle and rotating multi-image previews. */
const uploadFrameCleanups = new WeakMap();
const showUploadFiles = (frame, files) => {
  const prior = uploadFrameCleanups.get(frame);
  if (prior) prior();

  const media = files.map((file) => {
    const kind = file.type.startsWith("image/") ? "image" : file.type.startsWith("video/") ? "video" : null;
    return { file, kind, url: kind ? URL.createObjectURL(file) : null };
  });
  const previewable = media.filter((item) => item.kind);
  const slides = previewable.length ? previewable : media;
  const preview = frame.querySelector("[data-upload-preview]");
  const video = frame.querySelector("[data-upload-video]");
  const label = frame.querySelector("[data-upload-filename]");
  const badge = frame.querySelector(".sc-upload-badge");
  const glyph = frame.querySelector(".sc-upload-disc > svg");
  const measureFilename = () => {
    if (!badge || !label) return;
    if (label.scrollWidth > label.clientWidth + 1) badge.setAttribute("data-two-line", "true");
    else badge.removeAttribute("data-two-line");
  };
  const badgeObserver = typeof ResizeObserver === "undefined" || !badge || !label ? null : new ResizeObserver(measureFilename);
  if (badgeObserver) { badgeObserver.observe(badge); badgeObserver.observe(label); }

  const clearMedia = () => {
    preview.removeAttribute("src");
    video.pause();
    video.removeAttribute("src");
    video.load();
  };
  let active = 0;
  const paint = () => {
    if (!slides.length) {
      label.textContent = "UNSUPPORTED FILE";
      clearMedia();
      frame.dataset.mode = "empty";
      if (glyph) glyph.hidden = false;
      return;
    }
    const slide = slides[active % slides.length];
    label.textContent = slide.file.name;
    requestAnimationFrame(measureFilename);
    clearMedia();
    if (slide.url && slide.kind === "image") {
      preview.src = slide.url;
      frame.dataset.mode = "image";
    } else if (slide.url && slide.kind === "video") {
      video.src = slide.url;
      frame.dataset.mode = "video";
      video.play().catch(() => {});
    } else {
      frame.dataset.mode = "empty";
    }
    if (glyph) glyph.hidden = Boolean(slide.url);
  };
  paint();
  const timer = slides.length > 1 ? window.setInterval(() => {
    active = (active + 1) % slides.length;
    paint();
  }, 3000) : null;

  uploadFrameCleanups.set(frame, () => {
    if (timer) window.clearInterval(timer);
    badgeObserver?.disconnect();
    clearMedia();
    media.forEach((item) => {
      if (item.url) URL.revokeObjectURL(item.url);
    });
  });
};
document.querySelector("#direct-primitives").addEventListener("click", (event) => {
  const uploadFrame = event.target.closest(".sc-upload-frame");
  if (uploadFrame && !event.target.matches("[data-upload-input]")) {
    uploadFrame.querySelector("[data-upload-input]")?.click();
  }
});
document.querySelector("#direct-primitives").addEventListener("change", (event) => {
  const input = event.target.closest("[data-upload-input]");
  if (input?.files?.length) showUploadFiles(input.closest(".sc-upload-frame"), Array.from(input.files));
});
document.querySelector("#direct-primitives").addEventListener("keydown", (event) => {
  const frame = event.target.closest(".sc-upload-frame");
  if (frame && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    frame.querySelector("[data-upload-input]")?.click();
  }
});
document.addEventListener("dragover", (event) => {
  const frame = event.target.closest(".sc-upload-frame");
  if (frame) { event.preventDefault(); frame.dataset.dragging = "true"; }
});
document.querySelector("#direct-primitives").addEventListener("dragleave", (event) => {
  const frame = event.target.closest(".sc-upload-frame");
  if (frame && !frame.contains(event.relatedTarget)) frame.dataset.dragging = "false";
});
document.querySelector("#direct-primitives").addEventListener("drop", (event) => {
  const frame = event.target.closest(".sc-upload-frame");
  if (!frame) return;
  event.preventDefault();
  frame.dataset.dragging = "false";
  const files = Array.from(event.dataTransfer?.files || []);
  if (!files.length) return;
  const input = frame.querySelector("[data-upload-input]");
  try { const transfer = new DataTransfer(); files.forEach((file) => transfer.items.add(file)); input.files = transfer.files; } catch {}
  showUploadFiles(frame, files);
});

/* Video catalog search, format filtering, sorting and selection. */
const videoViews = (value) => Number.parseFloat(value.replace(/[^0-9.]/g,"")) * (/m/i.test(value) ? 1e6 : /k/i.test(value) ? 1e3 : 1);
const videoDuration = (value) => value.split(":").reduce((total, part) => total * 60 + Number(part), 0);
const updateVideoCatalog = (catalog) => {
  const query = (catalog.querySelector("[data-video-search]")?.value || "").trim().toLowerCase();
  const format = catalog.querySelector("[data-video-format]")?.value || "all";
  const sort = catalog.querySelector("[data-video-sort]")?.value || "date";
  const list = catalog.querySelector("[data-video-list]");
  const options = [...list.querySelectorAll("[data-video-option]")];
  const visible = options.filter((option) => (!query || option.dataset.title.toLowerCase().includes(query)) && (format === "all" || option.dataset.format === format));
  visible.sort((a,b) => {
    if (sort === "views") return videoViews(b.dataset.views) - videoViews(a.dataset.views);
    if (sort === "length") return videoDuration(b.dataset.duration) - videoDuration(a.dataset.duration);
    if (sort === "title") return a.dataset.title.localeCompare(b.dataset.title);
    return new Date(b.dataset.date) - new Date(a.dataset.date);
  });
  options.forEach((option) => { option.hidden = !visible.includes(option); });
  visible.forEach((option) => list.append(option));
  let status = list.querySelector("[data-video-empty]");
  if (!visible.length) {
    if (!status) { status = document.createElement("div"); status.dataset.videoEmpty = "true"; status.className = "sc-video-empty"; status.textContent = "NO VIDEOS FOUND"; list.append(status); }
  } else status?.remove();
};
document.querySelector("#direct-primitives").addEventListener("input", (event) => {
  const catalog = event.target.closest(".sc-video-catalog");
  if (catalog && event.target.matches("[data-video-search]")) updateVideoCatalog(catalog);
});
document.querySelector("#direct-primitives").addEventListener("change", (event) => {
  const catalog = event.target.closest(".sc-video-catalog");
  if (catalog && (event.target.matches("[data-video-format]") || event.target.matches("[data-video-sort]"))) updateVideoCatalog(catalog);
});
randomizePalette();
buildGlobalSettingsBar();
render();

// Keep the global selector authoritative for designs inserted after first render.
const globalSizeTierObserver = new MutationObserver((records) => {
  const addedTierContent = records.some((record) => [...record.addedNodes].some((node) =>
    node.nodeType === 1 && (node.matches("[data-size]") || node.querySelector("[data-size]"))
  ));
  if (addedTierContent) applyTier(document.querySelector("#size-tier").value);
});
globalSizeTierObserver.observe(document.body, { childList:true, subtree:true });

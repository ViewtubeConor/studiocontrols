const SPLITS = ["none", "left", "right", "double"];
const PALETTE = ["#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47", "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6", "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"];
// Lucide icon paths are embedded locally: no runtime CDN or icon-font dependency.
const ICONS = {
  "sliders-horizontal": '<path d="M21 4h-7"/><path d="M10 4H3"/><path d="M21 12h-9"/><path d="M8 12H3"/><path d="M21 20h-5"/><path d="M12 20H3"/><path d="M14 2v4"/><path d="M8 10v4"/><path d="M16 18v4"/>',
  "panel-top": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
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

  settings: '<path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Z"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a7 7 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a7 7 0 0 1 0 1.8Z"/>'
};
const icon = (kind) => {
  const paths = ICONS[kind] || ICONS["panel-top"];
  return `<svg class="sc-icon ${kind === "chevron" ? "sc-chevron" : ""}" data-library-icon="${kind}" data-icon-source="lucide" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
};
const rail = (kind, side, extra = "") => `<span class="sc-rail sc-split-rail" data-vt-studio-split-rail data-vt-split-icon-section data-rail="${side}" aria-hidden="true" ${extra}>${icon(kind)}</span>`;
const innerRail = (kind, side) => rail(kind, side).replace('class="sc-rail sc-split-rail"', 'class="sc-inner-section-rail sc-rail sc-split-rail"');
const splitLabel = (extra = "") => `<span class="sc-split-label sc-face" data-vt-studio-button-face data-vt-studio-split-label data-text-base="STUDIO UI" ${extra}>STUDIO UI</span>`;

const StudioSplitButton = (split) => {
  const left = split === "left" || split === "double" ? rail("sliders-horizontal", "start") : "";
  const right = split === "right" || split === "double" ? rail("panel-top", "end") : "";
  return `<button class="sc-control sc-split-shell sc-button sc-split-control" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" aria-label="STUDIO UI" aria-pressed="false" data-selected="false">${left}${splitLabel()}${right}</button>`;
};

const inputField = (id, variant, split) => {
  const left = split === "left" || split === "double" ? rail("search", "start") : "";
  const right = split === "right" || split === "double" ? rail("scan-search", "end") : "";
  const input = `<input id="${id}" class="sc-input" data-variant="${variant}" data-vt-studio-control="true" data-size="standard" aria-label="STUDIO UI" placeholder=" " value="${variant === "simple" ? "STUDIO UI" : ""}">`;
  const content = `<span class="sc-split-field sc-input-face">${input}</span>`;
  return `<label class="sc-control sc-split-shell sc-split-control sc-input-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" data-input-split="${split}">${left}${content}${right}</label>`;
};

const StudioTextInput = (id) => `
  <div class="sc-text-family" data-primitive="StudioTextInput">
    <div class="sc-family-versions">NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT</div>
    <div class="sc-input-variants">
      ${SPLITS.map((split) => `<div class="sc-input-row">${inputField(`${id}-${split}-simple`, "simple", split)}</div>`).join("")}
    </div>
  </div>`;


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



const LEGEND_MULTI_OPTIONS = [
  { value:"a",label:"SERIES A" },
  { value:"b",label:"SERIES B" },
  { value:"c",label:"SERIES C" }
];
const StudioLegendMultiDropdown = (id, initialSelected = ["a"]) => {
  const right = rail("chevron", "end", 'data-chevron-rail="true"');
  const optionMarkup = LEGEND_MULTI_OPTIONS.map((option) => {
    const selected = initialSelected.includes(option.value);
    return `<div class="sc-option sc-legend-option" role="option" tabindex="0" aria-selected="${selected}" data-selected="${selected}" data-value="${option.value}" data-legend-option>
      <span class="sc-legend-checkbox" aria-hidden="true"><svg viewBox="0 0 50 50"><path d="M 10 10 L 40 40"/><path d="M 40 10 L 10 40"/></svg></span>
      <span class="sc-legend-option-text">${option.label}</span>
    </div>`;
  }).join("");
  const selectedLabels = LEGEND_MULTI_OPTIONS.filter((option) => initialSelected.includes(option.value)).map((option) => option.label);
  const firstLabel = selectedLabels[0] || "ANY";
  const extra = Math.max(0, selectedLabels.length - 1);
  return `
    <div class="sc-dropdown sc-legend-multi" data-split="none" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-size="standard" data-open="false" data-selected-values="${initialSelected.join(",")}" data-legend-id="${id}">
      <div class="sc-legend-anchor">
        <span class="sc-legend-label">LEGEND</span>
        <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger" type="button" data-split="none" data-end-rail="true" data-legend-trigger aria-label="Legend filters" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
          <span class="sc-dropdown-label sc-legend-trigger-text"><span data-legend-label>${firstLabel}</span></span>
          <span class="sc-legend-count-badge" data-legend-count aria-label="${extra} more selected" ${extra ? "" : "hidden"}>+${extra}</span>
          ${right}
        </button>
      </div>
      <div class="sc-menu sc-legend-menu" id="${id}-menu" role="listbox" aria-label="Legend filters" aria-multiselectable="true" aria-hidden="true">
        <div class="sc-legend-options">${optionMarkup}</div>
        <button class="sc-control sc-button sc-legend-clear" type="button" data-legend-clear ${initialSelected.length ? "" : "disabled"}>CLEAR ALL</button>
      </div>
    </div>`;
};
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
  const right = rail("chevron", "end", 'data-chevron-rail="true"');
  return `
    <details class="sc-module sc-collapsing" data-vt-studio-control="true" data-vt-studio-collapsing-split-module="true" data-size="standard" data-tone="default" data-open="false">
      <summary class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-end-rail="true" data-size="standard">${left}${splitLabel()}${right}</summary>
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




const StudioMultiSectionModule = (id) => {
  const sections = [
    { key:"overview", label:"OVERVIEW", icon:"layers", body:"OVERVIEW CONTENT\nA persistent section header with an independently expanding content area." },
    { key:"schedule", label:"SCHEDULE", icon:"calendar", body:"SCHEDULE CONTENT\nEach section can remain open while another section is expanded." },
    { key:"metadata", label:"METADATA", icon:"database", body:"METADATA CONTENT\nThe section list stays visible in both open and collapsed states." }
  ];
  return `<div class="sc-multi-section" data-vt-studio-control="true" data-vt-studio-control-kind="studio-multi-section-module" data-vt-library-component="StudioMultiSectionModule" data-size="standard" role="region" aria-label="Multi section module">
    ${sections.map((section,index)=>`<section class="sc-ms-section" data-open="${index===0}" data-section-index="${index}">
      <button class="sc-ms-header" type="button" aria-expanded="${index===0}" aria-controls="${id}-panel-${section.key}" id="${id}-header-${section.key}">
        <span class="sc-ms-rail" aria-hidden="true">${icon(section.icon)}</span><span class="sc-ms-label">${section.label}</span>
      </button>
      <div class="sc-ms-panel" id="${id}-panel-${section.key}" role="region" aria-labelledby="${id}-header-${section.key}" aria-hidden="${index!==0}">
        <div class="sc-ms-panel-inner"><div class="sc-module-body-content"><strong class="sc-module-body-title">${section.label} CONTENT</strong><p class="sc-module-body-subtitle">${section.body.split("\n")[1] || section.body}</p></div></div>
      </div>
    </section>`).join("")}
  </div>`;
};

const StudioSquareIconButton = ({icon:kind,label,variant="v1",effect="standard",preset=kind,badge="",tooltip="",counter=false}) => `
  <button class="sc-control sc-button sc-square-icon-button" type="button"
    data-vt-studio-control="true" data-vt-library-component="StudioSquareIconButton"
    data-vt-studio-square-icon-button="true" data-icon-variant="${variant}" data-icon-effect="${effect}"
    data-icon-preset="${preset}" data-base-label="${label}" data-vt-studio-button="true" data-selected="false"
    data-pop="false" data-counter-enabled="${counter}" data-success="false"
    aria-label="${label}" aria-pressed="false">
    <span class="sc-square-icon-stage" data-vt-square-icon-stage>
      <span data-vt-square-icon-current>${icon(kind)}</span>
      ${effect==="download-success" ? `<span class="sc-square-icon-alternate">${icon("check")}</span>` : ""}
    </span>
    ${effect==="bell-ring" ? `<span class="sc-square-alert-dot" data-vt-square-alert-dot aria-hidden="true"></span>` : ""}
    ${badge!=="" ? `<span class="sc-square-badge" data-vt-square-badge aria-hidden="true"><span class="sc-square-badge-content">${badge}</span></span>` : ""}
    ${counter ? `<span class="sc-square-badge" data-vt-square-badge aria-hidden="true"><span class="sc-square-badge-content">0</span></span>` : ""}
    ${tooltip ? `<span class="sc-square-tooltip" data-vt-square-tooltip role="tooltip">${tooltip}</span>` : ""}
    ${effect==="download-success" ? `<span class="sc-square-success-label" data-vt-square-success-label role="status" aria-live="polite">DOWNLOADED</span>` : ""}
  </button>`;
const StudioSquareIconButtons = () => {
  const skins = [{variant:"v1",icon:"search"},{variant:"v2",icon:"list-filter"},{variant:"v3",icon:"layers"},{variant:"v4",icon:"settings"}];
  return `<div class="sc-square-icon-family" role="group" aria-label="Square icon button variants and effects">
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
  return `<section class="sc-panel-module" data-vt-studio-control="true" data-vt-studio-control-kind="panel-module" data-vt-library-component="StudioPanelModule" data-size="standard" data-active-index="0">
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


/** Thumbnail preview paired with the canonical responsive segmented control. */
const THUMBNAIL_ASSET_TAGS = ["ANALYTICS","ART","AUDIO","DOCUMENTARY","HISTORY","MOTION","RESEARCH","THUMBNAIL","VIDEO","VISUALS"];
const thumbnailSpectrumColor = (index) => PALETTE[index % PALETTE.length];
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
          <div class="sc-thumbnail-module-preview" role="img" aria-label="Thumbnail preview, 16 by 9">
            <span class="sc-thumbnail-module-preview-title">YOUR THUMBNAIL</span>
            <span class="sc-thumbnail-module-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none"><path d="m9 6 10 6-10 6z"/></svg>
            </span>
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
              <textarea id="${id}-notes" class="sc-textarea sc-thumbnail-notes" data-thumbnail-notes rows="4" spellcheck="false" placeholder="ADD NOTES ABOUT THIS ASSET..." aria-label="Asset notes"></textarea>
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
    data-family="module"
    data-vt-library-component="StudioContainer"
    data-size="standard"
    role="region"
    aria-label="Container"
  ></div>`;


/** Canonical 16:9 media upload canvas with local image previews and native file selection. */
const StudioUploadFrame = (id) => [
  '<div class="sc-upload-frame" data-vt-studio-control="true" data-vt-studio-control-family="upload" data-vt-library-component="StudioUploadFrame" data-size="standard" data-mode="empty" role="button" tabindex="0" aria-label="Upload images or videos">',
  '<input class="sc-upload-input" id="' + id + '-files" data-upload-input type="file" accept="image/*,video/*" multiple aria-label="Choose image or video files">',
  '<div class="sc-upload-inset" aria-hidden="true"><div class="sc-upload-center"><span class="sc-upload-layers">' + Array.from({length:9},(_,index) => '<i class="sc-upload-layer" style="--layer:' + index + '"></i>').join("") + '<i class="sc-upload-layer sc-upload-layer-core" style="--layer:9"></i></span><div class="sc-upload-disc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/></svg><img data-upload-preview alt=""></div>',
  '<div class="sc-upload-badge"><span class="sc-upload-rail">' + icon("upload") + '</span><span data-upload-filename>DROP OR CHOOSE FILE</span><span class="sc-upload-rail">' + icon("layers") + '</span></div></div></div></div>'
].join("");

const VIDEO_CATALOG_SAMPLE = [
  {id:"video-01",title:"NAPOLEONIC MILITARY AESTHETICS",views:"128K",duration:"12:48",date:"12/18/26",format:"long",tone:0},
  {id:"video-02",title:"SPLINE · AMBIENT GEOMETRY STUDY",views:"42.6K",duration:"0:58",date:"12/12/26",format:"short",tone:3},
  {id:"video-03",title:"THE VISUAL HISTORY OF THE EMPIRE",views:"9.4K",duration:"08:16",date:"11/29/26",format:"long",tone:6},
  {id:"video-04",title:"MOTION DESIGN PROCESS / STUDY 04",views:"3.2K",duration:"1:24",date:"11/21/26",format:"short",tone:9}
];
const videoThumb = (tone) => '<span class="sc-video-thumb" style="--thumb-tone:' + PALETTE[tone % PALETTE.length] + '"><span class="sc-video-play" aria-hidden="true">▶</span></span>';
const StudioVideoCatalogDropdown = (id) => [
  '<div class="sc-video-catalog" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-vt-library-component="StudioVideoCatalogDropdown" data-size="standard" data-open="false" data-selected-video="video-01">',
  '<button class="sc-control sc-video-trigger" type="button" data-video-trigger aria-expanded="false" aria-haspopup="listbox" aria-controls="' + id + '-menu">' + videoThumb(0) + '<span class="sc-video-trigger-title" data-video-current-title>NAPOLEONIC MILITARY AESTHETICS</span>' + rail("chevron","end") + '</button>',
  '<div class="sc-video-menu" id="' + id + '-menu" role="group" aria-label="Video catalog" hidden>',
  '<div class="sc-video-menu-tools"><label class="sc-video-search-wrap">' + icon("search") + '<input data-video-search type="search" placeholder="SEARCH BY TITLE" aria-label="Search videos"></label>',
  '<div class="sc-video-filter-row"><label>FORMAT <select data-video-format><option value="all">ALL VIDEOS</option><option value="short">SHORTS ONLY</option><option value="long">LONG FORM ONLY</option></select></label><label>SORT BY <select data-video-sort><option value="date">DATE</option><option value="views">VIEWS</option><option value="length">LENGTH</option><option value="title">TITLE</option></select></label></div></div>',
  '<div class="sc-video-list" role="listbox" aria-label="Available videos" data-video-list>' + VIDEO_CATALOG_SAMPLE.map((video,index) => '<button class="sc-video-option" type="button" role="option" aria-selected="' + String(index===0) + '" data-video-option="' + video.id + '" data-format="' + video.format + '" data-views="' + video.views + '" data-duration="' + video.duration + '" data-date="' + video.date + '" data-title="' + video.title + '" data-tone="' + video.tone + '">' + videoThumb(video.tone) + '<span class="sc-video-option-info"><strong>' + video.title + '</strong><span class="sc-video-tags"><span>' + video.views + ' VIEWS</span><span>' + video.duration + '</span><span>' + video.date + '</span></span></span></button>').join("") + '</div></div></div>'
].join("");


const designs = [
  ["StudioSplitButton", "Split button", (split) => StudioSplitButton(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioSquareIconButton", "Square icon buttons", () => StudioSquareIconButtons(), "SQUARE · ICON ONLY · COLOR-PAIR SELECT / UNSELECT"],
  ["StudioTextInput", "Text input", (_split, id) => StudioTextInput(id), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTextArea", "Text area", (_split, id) => StudioTextArea(id), "SIMPLE"],
  ["StudioTextBox", "Text box", () => StudioTextBox(), "READ-ONLY DISPLAY · MULTILINE CONTENT · NON-EDITABLE"],
  ["StudioContainer", "Container", () => StudioContainer(), "EMPTY MODULE SURFACE · TEXT BOX GEOMETRY"],
  ["StudioMultiSectionModule", "Multi section module", (_split,id) => StudioMultiSectionModule(id), "VERTICAL SECTIONS · INDEPENDENT EXPANSION · ALL HEADERS VISIBLE"],
  ["StudioThumbnailSegmentedModule", "Thumbnail / segmented module", (_split,id) => StudioThumbnailSegmentedModule(id), "16:9 PREVIEW · INFO / TAGS / NOTES · COLLAPSING BODY"],
  ["StudioThumbnailTextInputHeaderModule", "Thumbnail module · text input header", (_split,id) => StudioThumbnailTextInputHeaderModule(id), "EDITABLE HEADER · INFO / TAGS / NOTES"],
  ["StudioUploadFrame", "Upload frame", (_split,id) => StudioUploadFrame(id), "16:9 MEDIA CANVAS · DRAG / DROP · IMAGE PREVIEW"],
  ["StudioVideoCatalogDropdown", "Video catalog dropdown", (_split,id) => StudioVideoCatalogDropdown(id), "SEARCH · FORMAT FILTER · SORT · THUMBNAIL ROWS"],
  ["StudioPanelModule", "Panel module", (_split,id) => StudioPanelModule(id), "SQUARE ICON RAIL · SINGLE ACTIVE PANEL · LABEL TOOLTIPS"],
  ["StudioDropdown", "Dropdown", (split, id) => StudioDropdown(split, id), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitModule", "Top split module", (split) => StudioTopSplitModule(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitInputModule", "Top split module · text input header", (split, id) => StudioTopSplitInputModule(split, id), "TEXT INPUT HEADER · NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitTextAreaModule", "Top split module · text area body", (split, id) => StudioTopSplitTextAreaModule(split, id), "TEXT AREA BODY · NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioCollapsingTopSplitModule", "Collapsing top split module", (split) => StudioCollapsingTopSplitModule(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
];

const textSubtitles = { "STUDIO UI": "STUDIO UI" };
function applyTextFormat(format) {
  document.documentElement.dataset.textFormat = format;
  document.querySelectorAll("[data-text-base]").forEach((node) => {
    if (node.closest(".sc-input-shell")) return;
    const base = node.dataset.textBase;
    const subtitle = textSubtitles[base] || "Studio control text and supporting detail";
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
function applyTier(tier) {
  document.documentElement.dataset.size = tier;
  document.querySelectorAll("[data-size]").forEach((node) => { node.dataset.size = node.dataset.fixedSize || tier; });
}
function randomizePalette() {
  const pairA = document.querySelector("#pair-a");
  const pairB = document.querySelector("#pair-b");
  const firstIndex = Math.floor(Math.random() * PALETTE.length);
  const offset = 1 + Math.floor(Math.random() * (PALETTE.length - 1));
  const secondIndex = (firstIndex + offset) % PALETTE.length;
  pairA.value = PALETTE[firstIndex];
  pairB.value = PALETTE[secondIndex];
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
function render() {
  const host = document.querySelector("#direct-primitives");
  host.innerHTML = designs.map(([name, title, make, versions], index) => {
    const variants = name === "StudioTextInput" || name === "StudioTextArea" || name === "StudioTextBox" || name === "StudioContainer" || name === "StudioMultiSectionModule" || name === "StudioThumbnailSegmentedModule" || name === "StudioThumbnailTextInputHeaderModule" || name === "StudioPanelModule" || name === "StudioUploadFrame" || name === "StudioVideoCatalogDropdown" || name === "StudioSquareIconButton"
      ? `<div class="sc-stage">${make("none", `input-${index}`)}</div>`
      : SPLITS.map((split, i) => `<div class="sc-stage">${make(split, `${index}-${i}`)}</div>`).join("");
    return `<section class="sc-section" data-primitive="${name}"><div class="sc-section-head"><h2>${String(index + 1).padStart(2, "0")} / ${title}</h2><p>${name}</p></div><div class="sc-family-versions">${versions}</div><div class="sc-family-container">${variants}</div></section>`;
  }).join("");
  const dropdownFamily = host.querySelector('[data-primitive="StudioDropdown"]');
  const dropdownExamples = dropdownFamily?.querySelector(".sc-family-container");
  if (dropdownExamples) {
    const legendStage = document.createElement("div");
    legendStage.className = "sc-stage";
    legendStage.innerHTML = StudioLegendMultiDropdown("legend-standard");
    dropdownExamples.append(legendStage);
  }
  applyPalette();
  applyTier(document.querySelector("#size-tier").value);
  applyTone(document.querySelector("#header-tone").value);
  applyFocusMode(document.querySelector("#focus-mode").value);
}
document.querySelector("#size-tier").addEventListener("change", (event) => applyTier(event.target.value));
document.querySelector("#text-format").addEventListener("change", (event) => applyTextFormat(event.target.value));
document.querySelector("#header-tone").addEventListener("change", (event) => applyTone(event.target.value));
document.querySelector("#focus-mode").addEventListener("change", (event) => applyFocusMode(event.target.value));
document.querySelector("#pair-a").addEventListener("change", applyPalette);
document.querySelector("#pair-b").addEventListener("change", applyPalette);

const updateLegendDropdown = (dropdown) => {
  const selected = (dropdown.dataset.selectedValues || "").split(",").filter(Boolean);
  const selectedLabels = LEGEND_MULTI_OPTIONS.filter((option) => selected.includes(option.value)).map((option) => option.label);
  const label = dropdown.querySelector("[data-legend-label]");
  const count = dropdown.querySelector("[data-legend-count]");
  const clear = dropdown.querySelector("[data-legend-clear]");
  if (label) label.textContent = selectedLabels[0] || "ANY";
  if (count) {
    const extra = Math.max(0, selectedLabels.length - 1);
    count.textContent = "+" + extra;
    count.hidden = extra === 0;
    if (extra > 0) count.setAttribute("aria-label", extra + " more selected");
    else count.removeAttribute("aria-label");
  }
  if (clear) clear.disabled = selected.length === 0;
  dropdown.querySelectorAll("[data-legend-option]").forEach((option) => {
    const isSelected = selected.includes(option.dataset.value);
    option.dataset.selected = String(isSelected);
    option.setAttribute("aria-selected", String(isSelected));
  });
};
const closeLegendDropdown = (dropdown, restoreFocus = false) => {
  dropdown.dataset.open = "false";
  dropdown.querySelector("[data-legend-trigger]")?.setAttribute("aria-expanded", "false");
  dropdown.querySelector(".sc-legend-menu")?.setAttribute("aria-hidden", "true");
  if (restoreFocus) dropdown.querySelector("[data-legend-trigger]")?.focus({ preventScroll: true });
};
const openLegendDropdown = (dropdown) => {
  dropdown.dataset.open = "true";
  dropdown.querySelector("[data-legend-trigger]")?.setAttribute("aria-expanded", "true");
  dropdown.querySelector(".sc-legend-menu")?.setAttribute("aria-hidden", "false");
};
const toggleLegendOption = (option) => {
  const dropdown = option.closest(".sc-legend-multi");
  if (!dropdown) return;
  const selected = new Set((dropdown.dataset.selectedValues || "").split(",").filter(Boolean));
  const value = option.dataset.value;
  if (selected.has(value)) selected.delete(value);
  else selected.add(value);
  dropdown.dataset.selectedValues = [...selected].join(",");
  updateLegendDropdown(dropdown);
};
document.addEventListener("pointerdown", (event) => {
  document.querySelectorAll(".sc-legend-multi[data-open='true']").forEach((dropdown) => {
    if (!dropdown.contains(event.target)) closeLegendDropdown(dropdown);
  });
});

document.querySelector("#direct-primitives").addEventListener("click", (event) => {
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
    catalog.dataset.open = String(open);
    videoTrigger.setAttribute("aria-expanded", String(open));
    catalog.querySelector(".sc-video-menu").hidden = !open;
    if (open) catalog.querySelector("[data-video-search]")?.focus({ preventScroll: true });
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
    catalog.querySelector(".sc-video-menu").hidden = true;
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
  const legendTrigger = event.target.closest("[data-legend-trigger]");
  if (legendTrigger) {
    const dropdown = legendTrigger.closest(".sc-legend-multi");
    dropdown.dataset.open === "true" ? closeLegendDropdown(dropdown) : openLegendDropdown(dropdown);
    return;
  }
  const legendOption = event.target.closest("[data-legend-option]");
  if (legendOption) {
    toggleLegendOption(legendOption);
    return;
  }
  const legendClear = event.target.closest("[data-legend-clear]");
  if (legendClear) {
    const dropdown = legendClear.closest(".sc-legend-multi");
    dropdown.dataset.selectedValues = "";
    updateLegendDropdown(dropdown);
    dropdown.querySelector("[data-legend-trigger]")?.focus({ preventScroll: true });
    return;
  }
});
document.querySelector("#direct-primitives").addEventListener("keydown", (event) => {
  const dropdown = event.target.closest(".sc-legend-multi");
  if (!dropdown) return;
  const options = [...dropdown.querySelectorAll("[data-legend-option]")];
  const currentIndex = options.indexOf(event.target.closest("[data-legend-option]"));
  if (event.key === "Escape" && dropdown.dataset.open === "true") {
    event.preventDefault();
    closeLegendDropdown(dropdown, true);
  } else if ((event.key === "Enter" || event.key === " ") && currentIndex >= 0) {
    event.preventDefault();
    toggleLegendOption(options[currentIndex]);
  } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
    event.preventDefault();
    if (dropdown.dataset.open !== "true") openLegendDropdown(dropdown);
    const next = Math.max(0, Math.min(options.length - 1, currentIndex + (event.key === "ArrowDown" ? 1 : -1)));
    options[next]?.focus({ preventScroll: true });
  }
});

const closeDropdown = (dropdown, restoreFocus = false) => {
  dropdown.dataset.open = "false";
  const trigger = dropdown.querySelector("[data-dropdown-trigger]");
  trigger?.setAttribute("aria-expanded", "false");
  dropdown.querySelectorAll('[role="option"]').forEach((option) => option.dataset.active = "false");
  if (restoreFocus) trigger?.focus({ preventScroll: true });
};
const openDropdown = (dropdown) => {
  dropdown.dataset.open = "true";
  const trigger = dropdown.querySelector("[data-dropdown-trigger]");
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
document.addEventListener("pointerdown", (event) => {
  document.querySelectorAll(".sc-dropdown[data-open='true']").forEach((dropdown) => {
    if (!dropdown.contains(event.target)) closeDropdown(dropdown);
  });
});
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
    closeDropdown(dropdown, true);
  }
});
document.querySelector("#direct-primitives").addEventListener("keydown", (event) => {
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
  const images = files.filter((file) => file.type.startsWith("image/"));
  const urls = images.map((file) => URL.createObjectURL(file));
  const preview = frame.querySelector("[data-upload-preview]");
  const label = frame.querySelector("[data-upload-filename]");
  const glyph = frame.querySelector(".sc-upload-disc > svg");
  let active = 0;
  const paint = () => {
    const file = files[active % files.length];
    label.textContent = file.name;
    if (urls.length) {
      const imageIndex = active % urls.length;
      preview.src = urls[imageIndex];
      frame.dataset.mode = "image";
    } else {
      preview.removeAttribute("src");
      frame.dataset.mode = "empty";
    }
    if (glyph) glyph.hidden = urls.length > 0;
  };
  paint();
  const timer = files.length > 1 ? window.setInterval(() => { active = (active + 1) % files.length; paint(); }, 3000) : null;
  uploadFrameCleanups.set(frame, () => {
    if (timer) window.clearInterval(timer);
    urls.forEach((url) => URL.revokeObjectURL(url));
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
document.querySelector("#direct-primitives").addEventListener("dragover", (event) => {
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
document.addEventListener("pointerdown", (event) => {
  document.querySelectorAll(".sc-video-catalog[data-open='true']").forEach((catalog) => {
    if (!catalog.contains(event.target)) {
      catalog.dataset.open = "false";
      catalog.querySelector("[data-video-trigger]")?.setAttribute("aria-expanded","false");
      catalog.querySelector(".sc-video-menu").hidden = true;
    }
  });
});

randomizePalette();
render();

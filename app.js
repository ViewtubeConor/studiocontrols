const SPLITS = ["none", "left", "right", "double"];
const PALETTE = ["#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47", "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6", "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"];
const icon = (kind) => {
  const paths = {
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    settings2: '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>'
  };
  return `<svg class="sc-icon ${kind === "chevron" ? "sc-chevron" : ""}" data-library-icon="${kind}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths[kind] || paths.plus}</svg>`;
};
const rail = (kind, side, extra = "") => `<span class="sc-rail sc-split-rail" data-vt-studio-split-rail data-vt-split-icon-section data-rail="${side}" aria-hidden="true" ${extra}>${icon(kind)}</span>`;
const splitLabel = (label, extra = "") => `<span class="sc-split-label sc-face" data-vt-studio-button-face data-vt-studio-split-label data-text-base="${label === "MODULE HEADER" || label === "COLLAPSING MODULE" ? "GLOBAL DEFAULTS" : label}" ${extra}>${label}</span>`;

const StudioSplitButton = (split) => {
  const left = split === "left" || split === "double" ? rail("settings2", "start") : "";
  const right = split === "right" || split === "double" ? rail("settings2", "end") : "";
  return `<button class="sc-control sc-split-shell sc-button sc-split-control" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" aria-label="Save changes">${left}${splitLabel("SAVE CHANGES")}${right}</button>`;
};

const inputField = (id, variant, split) => {
  const left = split === "left" || split === "double" ? rail("search", "start") : "";
  const right = split === "right" || split === "double" ? rail("settings2", "end") : "";
  const input = `<input id="${id}" class="sc-input" data-variant="${variant}" data-vt-studio-control="true" data-size="standard" aria-label="Project name" placeholder=" " value="${variant === "simple" ? "STUDIO UI" : ""}">`;
  const content = variant === "floating-label"
    ? `<span class="sc-floating-field vt-studio-floating-field sc-split-field sc-input-face" data-vt-studio-field="floating-input" data-vt-studio-field-variant="floating-label" data-vt-floating-variant="a" data-size="standard">${input}<span class="vt-studio-floating-field-label sc-floating-label" aria-hidden="true">STUDIO UI</span></span>`
    : variant === "fixed-label"
      ? `<span class="sc-fixed-label-field vt-studio-fixed-label-field sc-split-field sc-input-face" data-vt-studio-field="fixed-label-input" data-vt-studio-field-variant="fixed-label" data-size="standard">${input}<span class="vt-studio-fixed-field-label sc-fixed-label" aria-hidden="true">STUDIO UI</span></span>`
      : `<span class="sc-split-field sc-input-face">${input}</span>`;
  return `<label class="sc-control sc-split-shell sc-split-control sc-input-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" data-input-split="${split}">${left}${content}${right}</label>`;
};

const StudioTextInput = (id) => `
  <div class="sc-text-family" data-primitive="StudioTextInput">
    <div class="sc-family-versions">SIMPLE · FLOATING LABEL · FIXED LABEL / NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT</div>
    <div class="sc-input-variants">
      ${SPLITS.map((split) => `<div class="sc-input-row">${inputField(`${id}-${split}-simple`, "simple", split)}</div>`).join("")}
    </div>
    <div class="sc-input-variants">
      ${["floating-label", "fixed-label"].map((variant) => `<div class="sc-input-row">${inputField(`${id}-${variant}`, variant, "none")}</div>`).join("")}
    </div>
  </div>`;



const StudioDropdown = (split, id) => {
  const left = split === "left" || split === "double" ? rail("settings2", "start") : "";
  const right = split === "right" || split === "double" ? rail("chevron", "end", 'data-chevron-rail="true"') : "";
  const option = (value, label, selected) => `<button class="sc-option" type="button" role="option" aria-selected="${selected}" data-value="${value}"><span class="sc-option-label" data-text-base="${label}">${label}</span></button>`;
  return `
    <div class="sc-dropdown" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-open="false" data-size="standard" data-split="${split}">
      <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-end-rail="${split === "right" || split === "double"}" data-dropdown-trigger aria-label="Sort items" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
        ${left}${splitLabel("RECENTLY MODIFIED", 'data-vt-studio-dropdown-value')}${right}
      </button>
      <div class="sc-menu" id="${id}-menu" role="listbox" aria-label="Sort items" data-menu-split="${split}">
        ${option("recent", "RECENTLY MODIFIED", "true")}
        ${option("name", "NAME", "false")}
        ${option("created", "CREATED DATE", "false")}
      </div>
    </div>`;
};



const StudioTopSplitModule = (split) => {
  const left = split === "left" || split === "double" ? rail("settings2", "start") : "";
  const right = split === "right" || split === "double" ? rail("settings2", "end") : "";
  return `
    <section class="sc-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-size="standard" data-tone="default">
      <div class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard">${left}${splitLabel("MODULE HEADER")}${right}</div>
      <div class="sc-module-body">This is a separate white content region beneath the split-control header. The header rails use the secondary palette pair.</div>
    </section>`;
};



const StudioCollapsingTopSplitModule = (split) => {
  const left = split === "left" || split === "double" ? rail("settings2", "start") : "";
  const right = split === "right" || split === "double" ? rail("chevron", "end", 'data-chevron-rail="true"') : "";
  return `
    <details class="sc-module sc-collapsing" data-vt-studio-control="true" data-vt-studio-collapsing-split-module="true" data-size="standard" data-tone="default" data-open="false">
      <summary class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-end-rail="${split === "right" || split === "double"}" data-size="standard">${left}${splitLabel("COLLAPSING MODULE")}${right}</summary>
      <div class="sc-module-body">Native details/summary disclosure. Keyboard activation, open state and body visibility are provided by the browser.</div>
    </details>`;
};



const designs = [
  ["StudioSplitButton", "Split button", (split) => StudioSplitButton(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTextInput", "Text input", (_split, id) => StudioTextInput(id), "SIMPLE · FLOATING LABEL · FIXED LABEL · NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioDropdown", "Dropdown", (split, id) => StudioDropdown(split, id), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioTopSplitModule", "Top split module", (split) => StudioTopSplitModule(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
  ["StudioCollapsingTopSplitModule", "Collapsing top split module", (split) => StudioCollapsingTopSplitModule(split), "NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT"],
];

const textSubtitles = {
  "SAVE CHANGES": "Save and apply your current work",
  "RECENTLY MODIFIED": "Choose how items are sorted",
  "NAME": "Alphabetical order",
  "CREATED DATE": "Oldest or newest first",
  "MODULE HEADER": "GLOBAL DEFAULTS · Shared component settings",
  "COLLAPSING MODULE": "GLOBAL DEFAULTS · Expand to inspect settings"
};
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
  document.querySelectorAll("[data-size]").forEach((node) => { node.dataset.size = tier; });
}
function applyPalette() {
  document.documentElement.style.setProperty("--pair-a", document.querySelector("#pair-a").value);
  document.documentElement.style.setProperty("--pair-b", document.querySelector("#pair-b").value);
}
function applyFocusGlowMode(enabled) {\n  document.documentElement.dataset.focusMode = enabled ? "glow" : "standard";\n  const control = document.querySelector("#focus-glow-mode");\n  control.setAttribute("aria-checked", String(enabled));\n  document.querySelector("[data-focus-state]").textContent = enabled ? "ON" : "OFF";\n}\nfunction applyTone(tone) {
  document.querySelectorAll(".sc-module").forEach((node) => { node.dataset.tone = tone; });
}
function render() {
  const host = document.querySelector("#direct-primitives");
  host.innerHTML = designs.map(([name, title, make, versions], index) => {
    const variants = name === "StudioTextInput"
      ? `<div class="sc-stage">${make("none", `input-${index}`)}</div>`
      : SPLITS.map((split, i) => `<div class="sc-stage">${make(split, `${index}-${i}`)}</div>`).join("");
    return `<section class="sc-section" data-primitive="${name}"><div class="sc-section-head"><h2>${String(index + 1).padStart(2, "0")} / ${title}</h2><p>${name}</p></div><div class="sc-family-versions">${versions}</div><div class="sc-family-container">${variants}</div></section>`;
  }).join("");
  applyPalette();
  applyTier(document.querySelector("#size-tier").value);
  applyTone(document.querySelector("#header-tone").value);\n  applyFocusGlowMode(document.querySelector("#focus-glow-mode").checked);
}
document.querySelector("#size-tier").addEventListener("change", (event) => applyTier(event.target.value));
document.querySelector("#text-format").addEventListener("change", (event) => applyTextFormat(event.target.value));
document.querySelector("#header-tone").addEventListener("change", (event) => applyTone(event.target.value));\ndocument.querySelector("#focus-glow-mode").addEventListener("change", (event) => applyFocusGlowMode(event.target.checked));
document.querySelector("#pair-a").addEventListener("change", applyPalette);
document.querySelector("#pair-b").addEventListener("change", applyPalette);

const closeDropdown = (dropdown, restoreFocus = false) => {
  dropdown.dataset.open = "false";
  const trigger = dropdown.querySelector("[data-dropdown-trigger]");
  trigger?.setAttribute("aria-expanded", "false");
  dropdown.querySelectorAll('[role="option"]').forEach((option) => option.dataset.active = "false");
  if (restoreFocus) trigger?.focus();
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
render();

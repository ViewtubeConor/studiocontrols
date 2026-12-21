const SPLITS = ["none", "left", "right", "double"];
const PALETTE = ["#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47", "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6", "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"];
const icon = (kind) => {
  const paths = {
    mark: '<path d="M12 4v16M4 12h16"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    search: '<circle cx="10.5" cy="10.5" r="5.5"/><path d="m15 15 5 5"/>',
    filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>'
  };
  return `<svg class="sc-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${paths[kind] || paths.mark}</svg>`;
};
const rail = (kind, side, extra = "") => `<span class="sc-rail" data-vt-studio-split-rail data-vt-split-icon-section data-rail="${side}" aria-hidden="true" ${extra}>${icon(kind)}</span>`;
const splitLabel = (label) => `<span class="sc-split-label" data-vt-studio-split-label>${label}</span>`;
const sharedShell = (split, children, className = "") => `<span class="sc-split-shell ${className}" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard">${children}</span>`;
const chevron = icon("chevron");
const splitButtonFace = (label) => `<span class="sc-button-face" data-vt-studio-button-face>${label}</span>`;

export const StudioSplitButton = (split) => {
  const left = split === "left" || split === "double" ? rail("mark", "start") : "";
  const right = split === "right" || split === "double" ? rail("dots", "end") : "";
  return `<button class="sc-control sc-split-shell sc-button" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" aria-label="Save changes">${left}${splitLabel("SAVE CHANGES")}${right}</button>`;
};



const inputField = (id, variant, split) => {
  const left = split === "left" || split === "double" ? rail("search", "start") : "";
  const right = split === "right" || split === "double" ? rail("filter", "end") : "";
  const input = `<input id="${id}" class="sc-input" data-variant="${variant}" data-vt-studio-control="true" data-size="standard" aria-label="Project name" placeholder=" " value="MOTION STUDY 04">`;
  const content = variant === "floating-label"
    ? `<span class="sc-floating sc-split-field">${input}<span class="sc-floating-label" aria-hidden="true">PROJECT NAME</span></span>`
    : variant === "fixed-label"
      ? `<span class="sc-fixed sc-split-field">${input}<span class="sc-fixed-label" aria-hidden="true">PROJECT CODE</span></span>`
      : `<span class="sc-split-field">${input}</span>`;
  return `<label class="sc-control sc-split-shell sc-input-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard" data-input-split="${split}">${left}${content}${right}</label>`;
};



export const StudioTextInput = (id) => `
  <div class="sc-text-family" data-primitive="StudioTextInput">
    <div class="sc-family-versions">SIMPLE · FLOATING LABEL · FIXED LABEL / NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT</div>
    <div class="sc-input-variants">
      ${SPLITS.map((split) => `<div class="sc-input-row">${inputField(`${id}-${split}-simple`, "simple", split)}</div>`).join("")}
    </div>
    <div class="sc-input-variants">
      ${["floating-label", "fixed-label"].map((variant) => `<div class="sc-input-row">${inputField(`${id}-${variant}`, variant, "double")}</div>`).join("")}
    </div>
  </div>`;



export const StudioDropdown = (split, id) => {
  const hasStart = split === "left" || split === "double";
  const hasEnd = true;
  const geometry = hasStart ? "double" : "right";
  const left = hasStart ? rail("filter", "start") : "";
  const right = rail("chevron", "end", 'data-chevron-rail="true"');
  const options = [
    ["recent", "RECENTLY MODIFIED"],
    ["name", "NAME"],
    ["created", "CREATED DATE"],
  ];
  return `
    <div class="sc-dropdown" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-open="false" data-size="standard">
      <button class="sc-control sc-split-shell sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${geometry}" data-split="${geometry}" data-source-split="${split}" data-dropdown-trigger aria-label="Sort items" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
        ${left}${splitLabel("RECENTLY MODIFIED")}${right}
      </button>
      <div class="sc-menu" id="${id}-menu" role="listbox" aria-label="Sort items" data-menu-split="${geometry}">
        ${options.map(([value,label], index) => `<button class="sc-option ${hasStart ? "sc-option-split" : ""}" type="button" role="option" aria-selected="${index===0}" data-value="${value}">${hasStart ? rail("filter","start") : ""}<span class="sc-option-label">${label}</span></button>`).join("")}
      </div>
    </div>`;
};



export const StudioTopSplitModule = (split) => {
  const left = split === "left" || split === "double" ? rail("mark", "start") : "";
  const right = split === "right" || split === "double" ? rail("dots", "end") : "";
  return `
    <section class="sc-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-size="standard" data-tone="default">
      <div class="sc-control sc-split-shell sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${split}" data-split="${split}" data-size="standard">${left}${splitLabel("MODULE HEADER")}${right}</div>
      <div class="sc-module-body">This is a separate white content region beneath the split-control header. The header rails use the secondary palette pair.</div>
    </section>`;
};



export const StudioCollapsingTopSplitModule = (split) => {
  const hasStart = split === "left" || split === "double";
  const geometry = hasStart ? "double" : "right";
  const left = hasStart ? rail("mark", "start") : "";
  const right = rail("chevron", "end", 'data-chevron-rail="true"');
  return `
    <details class="sc-module sc-collapsing" data-vt-studio-control="true" data-vt-studio-collapsing-split-module="true" data-size="standard" data-tone="default" data-open="false">
      <summary class="sc-control sc-split-shell sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="${geometry}" data-split="${geometry}" data-source-split="${split}" data-size="standard">${left}${splitLabel("COLLAPSING MODULE")}${right}</summary>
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

function applyTier(tier) {
  document.documentElement.dataset.size = tier;
  document.querySelectorAll("[data-size]").forEach((node) => { node.dataset.size = tier; });
}
function applyPalette() {
  document.documentElement.style.setProperty("--pair-a", document.querySelector("#pair-a").value);
  document.documentElement.style.setProperty("--pair-b", document.querySelector("#pair-b").value);
}
function applyTone(tone) {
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
  applyTone(document.querySelector("#header-tone").value);
}
document.querySelector("#size-tier").addEventListener("change", (event) => applyTier(event.target.value));
document.querySelector("#header-tone").addEventListener("change", (event) => applyTone(event.target.value));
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
    dropdown.querySelector("[data-vt-studio-dropdown-value]").textContent = option.querySelector(".sc-option-label").textContent;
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

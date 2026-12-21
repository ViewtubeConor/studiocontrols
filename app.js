const SPLITS = ["none", "left", "right", "double"];
const PALETTE = [
  ["ROSE", "#FA618A"], ["CORAL", "#FF7F6B"], ["ORANGE", "#FFA85C"], ["YELLOW", "#FFDA47"],
  ["LIME", "#C0F240"], ["GREEN", "#3FEE56"], ["TEAL", "#4EE4BE"], ["CYAN", "#36E0F6"],
  ["ROYAL", "#528FFA"], ["PURPLE", "#A467F4"], ["MAGENTA", "#F55EFC"], ["PINK", "#FF7AC8"],
];
const rail = (glyph, side, extra = "") => `<span class="sc-rail" data-rail="${side}" aria-hidden="true" ${extra}><span class="sc-rail-glyph">${glyph}</span></span>`;
const splitButtonFace = (label) => `<span class="sc-button-face" data-vt-studio-button-face>${label}</span>`;
const iconStart = rail("✦", "start");
const chevron = '<svg class="sc-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';

export const StudioSplitButton = (split) => {
  const left = split === "left" || split === "double" ? rail("✦", "start") : "";
  const right = split === "right" || split === "double" ? rail("＋", "end") : "";
  return `<button class="sc-control sc-button" type="button" data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="${split}" data-split="${split}" aria-label="Save changes">${left}${splitButtonFace("SAVE CHANGES")}${right}</button>`;
};

export const StudioTextInput = (id) => `
  <div class="sc-text-family" data-primitive="StudioTextInput">
    <label class="sc-input-specimen"><span class="sc-control-label">SIMPLE</span><input class="sc-input" data-variant="simple" data-vt-studio-control="true" data-size="standard" aria-label="Project title" placeholder="PROJECT TITLE" value="MOTION STUDY 04"></label>
    <label class="sc-input-specimen"><span class="sc-control-label">FLOATING LABEL</span><span class="sc-floating" data-variant="floating-label"><input id="${id}-floating" class="sc-input" data-vt-studio-control="true" data-size="standard" aria-label="Project name" placeholder=" " value="MOTION STUDY 04"><span class="sc-floating-label" aria-hidden="true">PROJECT NAME</span></span></label>
    <label class="sc-input-specimen"><span class="sc-control-label">FIXED LABEL</span><span class="sc-fixed" data-variant="fixed-label"><input id="${id}-fixed" class="sc-input" data-vt-studio-control="true" data-size="standard" aria-label="Project code" placeholder="TYPE HERE"><span class="sc-fixed-label" aria-hidden="true">PROJECT CODE</span></span></label>
  </div>`;

export const StudioDropdown = (split, id) => {
  const left = split === "left" || split === "double" ? rail("⚙", "start") : "";
  const right = split === "right" || split === "double" ? rail(chevron, "end", 'data-chevron-rail="true"') : "";
  const inline = split === "none" || split === "left" ? `<span class="sc-dropdown-chevron-inline" aria-hidden="true">${chevron}</span>` : "";
  return `
    <div class="sc-dropdown" data-vt-studio-control="true" data-vt-studio-control-family="dropdown" data-split="${split}" data-open="false">
      <button class="sc-control sc-dropdown-trigger" type="button" data-dropdown-trigger aria-label="Sort items" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu">
        ${left}<span class="sc-dropdown-label" data-vt-studio-dropdown-value>RECENTLY MODIFIED</span>${inline}${right}
      </button>
      <div class="sc-menu" id="${id}-menu" role="listbox" aria-label="Sort items">
        <button class="sc-option" type="button" role="option" aria-selected="true" data-value="recent">RECENTLY MODIFIED</button>
        <button class="sc-option" type="button" role="option" aria-selected="false" data-value="name">NAME</button>
        <button class="sc-option" type="button" role="option" aria-selected="false" data-value="created">CREATED DATE</button>
      </div>
    </div>`;
};

export const StudioTopSplitModule = (split, id) => {
  const left = split === "left" || split === "double" ? rail("✦", "start") : "";
  const right = split === "right" || split === "double" ? rail("⋯", "end") : "";
  return `
    <section class="sc-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-size="standard" data-tone="default">
      <div class="sc-module-head" data-split="${split}">${left}<span class="sc-module-title">MODULE HEADER</span>${right}</div>
      <div class="sc-module-body">This is a separate white content region beneath the split-control header. The header rails use the secondary palette pair.</div>
    </section>`;
};

export const StudioCollapsingTopSplitModule = (split, id) => {
  const left = split === "left" || split === "double" ? rail("✦", "start") : "";
  const right = split === "right" || split === "double" ? rail(chevron, "end", 'data-chevron-rail="true"') : '<span class="sc-disclosure"><svg class="sc-chevron" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg></span>';
  return `
    <details class="sc-module sc-collapsing" data-vt-studio-control="true" data-vt-studio-collapsing-split-module="true" data-size="standard" data-tone="default" data-open="false">
      <summary class="sc-module-head" data-split="${split}">${left}<span class="sc-module-title">COLLAPSING MODULE</span>${right}</summary>
      <div class="sc-module-body">Native details/summary disclosure. Keyboard activation, open state and body visibility are provided by the browser.</div>
    </details>`;
};

const designs = [
  ["StudioSplitButton", "Split button", (split, id) => StudioSplitButton(split)],
  ["StudioTextInput", "Text input family", (_split, id) => StudioTextInput(id)],
  ["StudioDropdown", "Dropdown", (split, id) => StudioDropdown(split, id)],
  ["StudioTopSplitModule", "Top split module", (split, id) => StudioTopSplitModule(split, id)],
  ["StudioCollapsingTopSplitModule", "Collapsing top split module", (split, id) => StudioCollapsingTopSplitModule(split, id)],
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
  host.innerHTML = designs.map(([name, title, make], index) => {
    const variants = name === "StudioTextInput"
      ? `<article class="sc-specimen sc-specimen-wide"><div class="sc-specimen-label">NATIVE INPUT · SIMPLE / FLOATING / FIXED LABEL</div><div class="sc-stage">${make("none", `input-${index}`)}</div></article>`
      : SPLITS.map((split, i) => `<article class="sc-specimen"><div class="sc-specimen-label">${split.toUpperCase()} ${name === "StudioTopSplitModule" || name === "StudioCollapsingTopSplitModule" ? "HEADER" : "SPLIT"}</div><div class="sc-stage">${make(split, `${index}-${i}`)}</div></article>`).join("");
    return `<section class="sc-section" data-primitive="${name}"><div class="sc-section-head"><h2>${String(index + 1).padStart(2, "0")} / ${title}</h2><p>${name}</p></div><div class="sc-variants ${name === "StudioTextInput" ? "sc-input-layout" : ""}">${variants}</div></section>`;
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
    dropdown.querySelector("[data-vt-studio-dropdown-value]").textContent = option.textContent;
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

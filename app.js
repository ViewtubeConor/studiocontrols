const SPLITS = ["none", "left", "right", "double"];
const rail = (glyph, action, side) => `<button class="sc-rail" type="button" data-action="${action}" data-side="${side}" aria-label="${action}">${glyph}</button>`;
const shell = (face, split, kind) => `<div class="sc-frame" data-split="${split}" data-kind="${kind}">${split === "left" || split === "double" ? rail("‹","leading","left") : ""}${face}${split === "right" || split === "double" ? rail("›","trailing","right") : ""}</div>`;

export const StudioSplitButton = split => shell('<button class="sc-face" type="button">SAVE CHANGES</button>', split, "button");
export const StudioTextInput = split => shell('<input class="sc-input" aria-label="Project title" value="Motion Study 04">', split, "input");
export const StudioDropdown = (split, id) => {
  const inline = split === "none" || split === "left";
  const face = `<div class="sc-dropdown" data-dropdown aria-expanded="false"><button class="sc-face" type="button" aria-haspopup="listbox" aria-expanded="false" aria-controls="${id}-menu"><span>Recently modified</span>${inline ? '<span class="sc-inline-chevron" aria-hidden="true">⌄</span>' : ""}</button><div class="sc-menu" id="${id}-menu" role="listbox"><button class="sc-option" role="option" aria-selected="true">Recently modified</button><button class="sc-option" role="option" aria-selected="false">Name</button><button class="sc-option" role="option" aria-selected="false">Created date</button></div></div>`;
  const left = split === "left" || split === "double" ? rail("‹","leading","left") : "";
  const right = split === "right" || split === "double" ? rail("⌄","disclosure","right") : "";
  return `<div class="sc-frame" data-split="${split}" data-kind="dropdown">${left}${face}${right}</div>`;
};
export const StudioTopSplitModule = split => `<section class="sc-module sc-top-module" data-open="true">${shell('<button class="sc-face" type="button"><span class="sc-module-title">MODULE HEADER</span></button>', split, "module")}<div class="sc-module-body">Module content area.</div></section>`;
export const StudioCollapsingTopSplitModule = (split, id) => {
  const inline = split === "none" || split === "left";
  const face = `<div class="sc-dropdown" data-collapse><button class="sc-face" type="button" aria-expanded="false" aria-controls="${id}-body"><span class="sc-module-title">COLLAPSING MODULE</span>${inline ? '<span class="sc-inline-chevron" aria-hidden="true">⌄</span>' : ""}</button></div>`;
  const left = split === "left" || split === "double" ? rail("‹","leading","left") : "";
  const right = split === "right" || split === "double" ? rail("⌄","collapse","right") : "";
  return `<section class="sc-module" data-open="false"><div class="sc-frame" data-split="${split}" data-kind="collapsing">${left}${face}${right}</div><div class="sc-module-body" id="${id}-body">Module content area.</div></section>`;
};

const designs = [
  ["StudioSplitButton","Button",s => StudioSplitButton(s)],
  ["StudioTextInput","Text input",s => StudioTextInput(s)],
  ["StudioDropdown","Dropdown",(s,i) => StudioDropdown(s,`dropdown-${i}`)],
  ["StudioTopSplitModule","Top split module",s => StudioTopSplitModule(s)],
  ["StudioCollapsingTopSplitModule","Collapsing top split module",(s,i) => StudioCollapsingTopSplitModule(s,`collapse-${i}`)]
];
function applyTier(tier) {
  const root = document.documentElement, style = getComputedStyle(root);
  root.dataset.size = tier;
  for (const key of ["height","stroke","radius","font","focus"]) {
    const target = key === "font" ? "font-size" : key;
    root.style.setProperty(`--sc-${target}`, style.getPropertyValue(`--sc-${tier}-${key}`).trim());
  }
}
function render() {
  document.querySelector("#direct-primitives").innerHTML = designs.map(([name,title,make],n) =>
    `<section class="sc-section" data-primitive="${name}"><div class="sc-section-head"><h2>${String(n+1).padStart(2,"0")} / ${title}</h2><p>${name} · four geometry options</p></div><div class="sc-variants">${SPLITS.map((split,i) => `<article class="sc-specimen"><div class="sc-specimen-label">${split.toUpperCase()} SPLIT</div><div class="sc-stage">${make(split,`${n}-${i}`)}</div></article>`).join("")}</div></section>`
  ).join("");
  applyTier(document.querySelector("#size-tier").value);
}
document.querySelector("#size-tier").addEventListener("change", e => applyTier(e.target.value));
document.querySelector("#direct-primitives").addEventListener("click", e => {
  const option = e.target.closest(".sc-option");
  if (option) {
    const menu = option.closest(".sc-menu"), dropdown = menu.closest("[data-dropdown]");
    menu.querySelectorAll(".sc-option").forEach(item => item.setAttribute("aria-selected", String(item === option)));
    dropdown.querySelector(".sc-face span").textContent = option.textContent;
    dropdown.setAttribute("aria-expanded","false");
    dropdown.querySelector(".sc-face").setAttribute("aria-expanded","false");
    return;
  }
  const disclosure = e.target.closest("[data-action=disclosure]"), dropdownFace = e.target.closest("[data-dropdown] .sc-face");
  if (disclosure || dropdownFace) {
    const dropdown = disclosure ? disclosure.parentElement.querySelector("[data-dropdown]") : dropdownFace.closest("[data-dropdown]");
    const open = dropdown.getAttribute("aria-expanded") !== "true";
    dropdown.setAttribute("aria-expanded", String(open));
    dropdown.querySelector(".sc-face").setAttribute("aria-expanded", String(open));
    return;
  }
  const collapseRail = e.target.closest("[data-action=collapse]"), collapseFace = e.target.closest("[data-collapse] .sc-face");
  if (collapseRail || collapseFace) {
    const module = (collapseRail || collapseFace).closest(".sc-module"), open = module.dataset.open !== "true";
    module.dataset.open = String(open);
    module.querySelector("[data-collapse] .sc-face").setAttribute("aria-expanded", String(open));
    if (collapseRail) collapseRail.setAttribute("aria-label", open ? "Collapse module" : "Expand module");
  }
});
document.querySelector("#direct-primitives").addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelectorAll("[data-dropdown][aria-expanded=true]").forEach(dropdown => {
    dropdown.setAttribute("aria-expanded","false");
    dropdown.querySelector(".sc-face").setAttribute("aria-expanded","false");
  });
});
render();

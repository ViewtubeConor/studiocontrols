const SEGMENTED_OPTIONS = [
  { value: "video", label: "VIDEO" },
  { value: "image", label: "IMAGE" },
  { value: "audio", label: "AUDIO" }
];

function segmentedGroup(id, title, mode, split, initial = ["video"]) {
  const selected = mode === "single" ? initial[0] : initial;
  const values = mode === "single" ? [selected] : selected;
  const optionMarkup = SEGMENTED_OPTIONS.map(({ value, label }) => {
    const pressed = values.includes(value);
    return `<button class="sc-segment-option" type="button" data-segment-option="${value}" aria-pressed="${pressed}" aria-label="${label}">${label}</button>`;
  }).join("");
  const allPressed = mode === "single" ? selected === "all" : SEGMENTED_OPTIONS.every(({ value }) => values.includes(value));
  const rail = split === "left"
    ? `<button class="sc-rail sc-split-rail sc-segment-all" type="button" data-rail="start" data-segment-all aria-pressed="${allPressed}" aria-label="All media">ALL</button>`
    : "";
  return `
    <div class="sc-segmented-specimen">
      <div class="sc-segmented-label">${title}</div>
      <div class="sc-stage sc-segmented-stage">
      <div class="sc-control sc-split-shell sc-split-control sc-segmented-group"
        id="${id}" data-geometry="shared-split" data-vt-studio-control="true"
        data-vt-studio-control-family="segmented" data-size="standard"
        data-split="${split}" data-segment-mode="${mode}"
        data-selected-values="${values.join(",")}" role="group" aria-label="${title}">
        ${rail}${optionMarkup}
      </div>
      </div>
    </div>`;
}

function renderSegmentedControls() {
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioSegmentedControls"]')) return;
  const section = document.createElement("section");
  section.className = "sc-section";
  section.dataset.primitive = "StudioSegmentedControls";
  section.innerHTML = `
    <div class="sc-section-head">
      <h2>06 / Segmented button groups</h2>
      <p>StudioSegmentedButton · StudioSegmentedMultiSelect</p>
    </div>
    <div class="sc-family-versions">SINGLE SELECT · MULTI-SELECT · SPLIT LEFT · GLOBAL SIZE TIERS</div>
    <div class="sc-segmented-examples">
      ${segmentedGroup("segmented-single", "Segmented Button", "single", "none")}
      ${segmentedGroup("segmented-multi", "Segmented Multi-Select", "multi", "none")}
      ${segmentedGroup("segmented-split-single", "Split-Left Segmented Button", "single", "left")}
      ${segmentedGroup("segmented-split-multi", "Split-Left Segmented Multi-Select", "multi", "left")}
    </div>`;
  host.append(section);
}

function updateSegmentedGroup(group) {
  const mode = group.dataset.segmentMode;
  const selected = (group.dataset.selectedValues || "").split(",").filter(Boolean);
  group.querySelectorAll("[data-segment-option]").forEach((button) => {
    button.setAttribute("aria-pressed", String(selected.includes(button.dataset.segmentOption)));
  });
  const allSelected = mode === "single"
    ? selected.includes("all")
    : SEGMENTED_OPTIONS.every(({ value }) => selected.includes(value));
  group.querySelector("[data-segment-all]")?.setAttribute("aria-pressed", String(allSelected));
}

function toggleSegmentedOption(button) {
  const group = button.closest(".sc-segmented-group");
  if (!group) return;
  const value = button.dataset.segmentOption;
  if (group.dataset.segmentMode === "single") {
    group.dataset.selectedValues = value;
  } else {
    const selected = new Set((group.dataset.selectedValues || "").split(",").filter(Boolean));
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    group.dataset.selectedValues = SEGMENTED_OPTIONS
      .filter(({ value: optionValue }) => selected.has(optionValue))
      .map(({ value: optionValue }) => optionValue).join(",");
  }
  updateSegmentedGroup(group);
}

function toggleSegmentedAll(button) {
  const group = button.closest(".sc-segmented-group");
  if (!group) return;
  if (group.dataset.segmentMode === "single") {
    group.dataset.selectedValues = "all";
  } else {
    const allSelected = SEGMENTED_OPTIONS.every(({ value }) =>
      (group.dataset.selectedValues || "").split(",").includes(value));
    group.dataset.selectedValues = allSelected ? "" : SEGMENTED_OPTIONS.map(({ value }) => value).join(",");
  }
  updateSegmentedGroup(group);
}

const segmentedHost = document.querySelector("#direct-primitives");
if (segmentedHost) {
  renderSegmentedControls();
  segmentedHost.addEventListener("click", (event) => {
    const option = event.target.closest("[data-segment-option]");
    if (option) {
      toggleSegmentedOption(option);
      return;
    }
    const all = event.target.closest("[data-segment-all]");
    if (all) toggleSegmentedAll(all);
  });
  segmentedHost.addEventListener("keydown", (event) => {
    const group = event.target.closest(".sc-segmented-group");
    if (!group || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const buttons = [...group.querySelectorAll("button")];
    const current = buttons.indexOf(event.target.closest("button"));
    if (current < 0) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0
      : event.key === "End" ? buttons.length - 1
      : (current + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  });
}

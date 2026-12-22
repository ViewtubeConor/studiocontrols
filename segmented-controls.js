const SEGMENTED_OPTIONS = [
  { value: "video", label: "VIDEO", icon: "video" },
  { value: "image", label: "IMAGE", icon: "image" },
  { value: "audio", label: "AUDIO", icon: "audio" },
  { value: "documents", label: "DOCUMENTS", icon: "document" },
  { value: "project-files", label: "PROJECT FILES", icon: "folder" },
  { value: "favorites", label: "FAVORITES", icon: "star" }
];

const SEGMENTED_ICONS = {
  video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m21 15-5-5L5 20"/>',
  audio: '<path d="M3 10v4m4-8v12m4-16v20m4-14v8m4-12v16m4-10v4"/>',
  document: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h7"/>',
  folder: '<path d="M3 6h7l2 2h9v11H3z"/><path d="M3 9h18"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>'
};

function segmentedIcon(name) {
  return `<svg class="sc-segment-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${SEGMENTED_ICONS[name] || ""}</svg>`;
}

function segmentedOptionMarkup({ value, label, icon }, split, selected) {
  const iconSection = split === "left"
    ? `<span class="sc-segment-icon-section" data-segment-icon aria-hidden="true">${segmentedIcon(icon)}</span>`
    : "";
  return `<button class="sc-segment-option" type="button" data-segment-option="${value}" aria-pressed="${selected}" aria-label="${label}">${iconSection}<span class="sc-segment-label">${label}</span></button>`;
}

function segmentedGroup(id, title, mode, split, initial = ["video"]) {
  const values = mode === "single" ? [initial[0]] : initial;
  const options = SEGMENTED_OPTIONS.map(option => segmentedOptionMarkup(option, split, values.includes(option.value))).join("");
  return `
    <div class="sc-segmented-specimen">
      <div class="sc-segmented-label">${title}</div>
      <div class="sc-stage sc-segmented-stage">
        <div class="sc-control sc-split-shell sc-split-control sc-segmented-group"
          id="${id}" data-geometry="shared-split" data-vt-studio-control="true"
          data-vt-studio-control-family="segmented" data-size="standard"
          data-split="${split}" data-segment-mode="${mode}"
          data-selected-values="${values.join(",")}" role="group" aria-label="${title}">
          <div class="sc-segment-measure" aria-hidden="true">${options}</div>
          <div class="sc-segment-rows" data-segment-rows>${options}</div>
        </div>
      </div>
    </div>`;
}

/** Keep source order and pack each complete, naturally-sized segment into the fewest rows. */
function packSegmentRows(widths, available, stroke = 0) {
  if (!widths.length) return [];
  const capacity = Math.max(0, available + stroke);
  const prefix = [0];
  widths.forEach(width => prefix.push(prefix[prefix.length - 1] + width));
  const best = [{ rows: 0, cost: 0, from: 0 }];
  for (let end = 1; end <= widths.length; end += 1) {
    let choice = { rows: Number.POSITIVE_INFINITY, cost: Number.POSITIVE_INFINITY, from: end - 1 };
    for (let start = end - 1; start >= 0; start -= 1) {
      const load = prefix[end] - prefix[start];
      if (end - start > 1 && load > capacity + 0.5) break;
      const slack = Math.max(0, capacity - load);
      const rows = best[start].rows + 1;
      const cost = best[start].cost + slack * slack;
      if (rows < choice.rows || (rows === choice.rows && cost < choice.cost)) choice = { rows, cost, from: start };
    }
    best[end] = choice;
  }
  const rows = [];
  for (let end = widths.length; end > 0; end = best[end].from) {
    rows.unshift(Array.from({ length: end - best[end].from }, (_, offset) => best[end].from + offset));
  }
  return rows;
}

function renderSegmentedRows(group, rowIndexes) {
  const measure = group.querySelector(".sc-segment-measure");
  const host = group.querySelector("[data-segment-rows]");
  if (!measure || !host) return;
  const options = [...measure.querySelectorAll("[data-segment-option]")];
  host.replaceChildren();
  rowIndexes.forEach((indexes, rowIndex) => {
    const row = document.createElement("div");
    row.className = "sc-segmented-row";
    row.dataset.segmentRow = String(rowIndex);
    if (rowIndex === rowIndexes.length - 1) row.dataset.segmentLast = "true";
    indexes.forEach(index => {
      const source = options[index];
      if (source) row.append(source.cloneNode(true));
    });
    host.append(row);
  });
  host.querySelectorAll("[data-segment-option]").forEach(button => {
    button.setAttribute("aria-pressed", String((group.dataset.selectedValues || "").split(",").includes(button.dataset.segmentOption)));
  });
}

function recomputeSegmentedGroup(group) {
  const measure = group.querySelector(".sc-segment-measure");
  if (!measure) return;
  const widths = [...measure.children].map(child => child.getBoundingClientRect().width);
  const stroke = parseFloat(getComputedStyle(group).getPropertyValue("--sc-stroke")) || 0;
  const rows = packSegmentRows(widths, group.clientWidth, stroke);
  const signature = rows.map(row => row.join(",")).join("|");
  if (group.dataset.rowSignature === signature) return;
  group.dataset.rowSignature = signature;
  group.dataset.segmentRowCount = String(rows.length);
  renderSegmentedRows(group, rows);
}

function updateSegmentedGroup(group) {
  const selected = (group.dataset.selectedValues || "").split(",").filter(Boolean);
  group.querySelectorAll("[data-segment-option]").forEach(button => {
    button.setAttribute("aria-pressed", String(selected.includes(button.dataset.segmentOption)));
  });
}

function toggleSegmentedOption(button) {
  const group = button.closest(".sc-segmented-group");
  if (!group) return;
  const value = button.dataset.segmentOption;
  if (group.dataset.segmentMode === "single") {
    group.dataset.selectedValues = value;
  } else if (group.dataset.segmentMode === "multi") {
    const selected = new Set((group.dataset.selectedValues || "").split(",").filter(Boolean));
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    group.dataset.selectedValues = SEGMENTED_OPTIONS
      .filter(({ value: optionValue }) => selected.has(optionValue))
      .map(({ value: optionValue }) => optionValue).join(",");
  }
  updateSegmentedGroup(group);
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

const segmentedHost = document.querySelector("#direct-primitives");
if (segmentedHost) {
  renderSegmentedControls();
  const groups = [...segmentedHost.querySelectorAll(".sc-segmented-group")];
  const recomputeAll = () => groups.forEach(recomputeSegmentedGroup);
  recomputeAll();
  if (typeof ResizeObserver !== "undefined") {
    const observer = new ResizeObserver(recomputeAll);
    groups.forEach(group => observer.observe(group));
  } else {
    window.addEventListener("resize", recomputeAll, { passive: true });
  }
  if (document.fonts?.ready) document.fonts.ready.then(recomputeAll);
  segmentedHost.addEventListener("click", event => {
    const option = event.target.closest("[data-segment-option]");
    if (option) toggleSegmentedOption(option);
  });
  segmentedHost.addEventListener("keydown", event => {
    const group = event.target.closest(".sc-segmented-group");
    if (!group || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    const buttons = [...group.querySelectorAll("[data-segment-option]")];
    const current = buttons.indexOf(event.target.closest("button"));
    if (current < 0) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0
      : event.key === "End" ? buttons.length - 1
      : (current + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  });
}

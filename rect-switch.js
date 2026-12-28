(() => {
  "use strict";

  function createStudioRectSwitch({
    id,
    label = "Switch",
    checked = false,
    disabled = false,
    layout = "split-left",
    startText = "AUTOMATIC",
    endText = "MANUAL",
  } = {}) {
    let on = Boolean(checked);
    const root = document.createElement("button");
    root.type = "button";
    root.className = "sc-control sc-split-shell sc-split-control sc-rect-switch";
    root.dataset.geometry = "shared-split";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtStudioSplit =
      layout === "center" || layout === "fixed-center" || layout === "floating-center"
        ? "none"
        : layout === "split-right" || layout === "pill-side-right"
          ? "right"
          : "left";
    root.dataset.split =
      layout === "center" || layout === "fixed-center" || layout === "floating-center"
        ? "none"
        : layout === "split-right" || layout === "pill-side-right"
          ? "right"
          : "left";
    root.dataset.layout = layout;
    root.dataset.vtLibraryComponent = "StudioRectSwitch";
    if (id) root.dataset.controlId = id;
    root.setAttribute("role", "switch");
    root.setAttribute("aria-label", label);
    root.disabled = Boolean(disabled);

    if (layout === "pill-side" || layout === "pill-side-right") {
      root.classList.add("sc-rect-switch--pill-side");
      if (layout === "pill-side-right") root.classList.add("sc-rect-switch--pill-side-right");
    }

    const track = document.createElement("span");
    track.className = "sc-rail sc-split-rail sc-rect-switch__track";
    track.dataset.rail =
      layout === "center" || layout === "fixed-center" || layout === "floating-center"
        ? "center"
        : layout === "split-right" || layout === "pill-side-right"
          ? "end"
          : "start";
    track.setAttribute("aria-hidden", "true");
    const knob = document.createElement("i");
    knob.className = "sc-rect-switch__knob";
    track.append(knob);

    const face = document.createElement("span");
    face.className = "sc-split-label sc-face";
    face.dataset.textBase = label;
    face.textContent = label;

    if (layout === "center" || layout === "fixed-center" || layout === "floating-center") {
      const start = document.createElement("span");
      start.className = "sc-rect-switch__endpoint sc-rect-switch__endpoint--start";
      start.textContent = startText;
      start.setAttribute("aria-hidden", "true");
      const end = document.createElement("span");
      end.className = "sc-rect-switch__endpoint sc-rect-switch__endpoint--end";
      end.textContent = endText;
      end.setAttribute("aria-hidden", "true");
      root.append(start, track, end);
    } else if (layout === "split-right" || layout === "pill-side-right") {
      root.append(face, track);
    } else {
      root.append(track, face);
    }

    const paint = () => {
      root.setAttribute("aria-checked", String(on));
      root.dataset.checked = String(on);
    };
    const set = (next, emit) => {
      const value = Boolean(next);
      if (value === on) return;
      on = value;
      paint();
      if (emit) {
        root.dispatchEvent(new CustomEvent("switchchange", { bubbles: true, detail: { checked: on, id } }));
      }
    };
    root.addEventListener("click", () => set(!on, true));
    root.setChecked = (next) => set(next, false);
    root.getChecked = () => on;
    paint();
    return root;
  }

  window.StudioRectSwitch = Object.freeze({ create: createStudioRectSwitch });

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='rect-switch']")) return;

  // ------------------------------------------------------------------
  // 85c.1 — Rectangular versions only (two components)
  // One as-is (switch left), one flipped (switch right)
  // ------------------------------------------------------------------
  const section = document.createElement("section");
  section.className = "sc-section sc-rect-switch-family";
  section.dataset.primitiveFamily = "rect-switch";
  section.innerHTML =
    '<div class="sc-section-head"><h2>RECTANGULAR SWITCH</h2><p>85c.1 · TWO VERSIONS</p></div>' +
    '<div class="sc-family-versions">SWITCH LEFT · SWITCH RIGHT (FLIPPED)</div>' +
    '<div class="sc-rect-switch-examples sc-rect-switch-examples--pair" data-rect-switch-rectangular></div>';

  const rectangularHost = section.querySelector("[data-rect-switch-rectangular]");
  [
    { label: "TAGS", checked: true, layout: "split-left" },
    { label: "NOTES", checked: true, layout: "split-right" },
  ].forEach((field, index) => {
    rectangularHost.append(
      createStudioRectSwitch({
        id: "studio-rect-switch-rect-" + index,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      })
    );
  });

  // ------------------------------------------------------------------
  // Pill-shaped variants section
  // 32.1 — just two versions (left + right)
  // 32.3 — three rows: both-left, both-right, crossed
  // ------------------------------------------------------------------
  const pillSection = document.createElement("section");
  pillSection.className = "sc-section sc-rect-switch-family sc-rect-switch-family--pill";
  pillSection.dataset.primitiveFamily = "rect-switch-pill";
  pillSection.innerHTML =
    '<div class="sc-section-head"><h2>PILL-SIDE SWITCH</h2><p>03 · PILL-SHAPED VARIANTS</p></div>' +
    '<div class="sc-family-versions">32.1 · TWO VERSIONS · 32.3 · THREE ROWS</div>' +
    '<div class="sc-rect-switch-pill-block" data-pill-32-1>' +
    '  <div class="sc-rect-switch-subhead">32.1 · TWO VERSIONS</div>' +
    '  <div class="sc-rect-switch-examples sc-rect-switch-examples--pair" data-pill-32-1-row></div>' +
    '</div>' +
    '<div class="sc-rect-switch-pill-block" data-pill-32-3>' +
    '  <div class="sc-rect-switch-subhead">32.3 · THREE ROWS</div>' +
    '  <div class="sc-rect-switch-examples sc-rect-switch-examples--row" data-pill-32-3-row-a></div>' +
    '  <div class="sc-rect-switch-examples sc-rect-switch-examples--row" data-pill-32-3-row-b></div>' +
    '  <div class="sc-rect-switch-examples sc-rect-switch-examples--row" data-pill-32-3-row-c></div>' +
    '</div>';

  // 32.1 — two versions only: switch left + switch right
  const row321 = pillSection.querySelector("[data-pill-32-1-row]");
  [
    { label: "TAGS", checked: true, layout: "pill-side" },
    { label: "NOTES", checked: false, layout: "pill-side-right" },
  ].forEach((field, index) => {
    row321.append(
      createStudioRectSwitch({
        id: "studio-rect-switch-pill-321-" + index,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      })
    );
  });

  // 32.3 — three rows
  // Row A: two components, switches on the left
  const rowA = pillSection.querySelector("[data-pill-32-3-row-a]");
  [
    { label: "TAGS", checked: true, layout: "pill-side" },
    { label: "NOTES", checked: true, layout: "pill-side" },
  ].forEach((field, index) => {
    rowA.append(
      createStudioRectSwitch({
        id: "studio-rect-switch-pill-323a-" + index,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      })
    );
  });

  // Row B: two components, switches on the right
  const rowB = pillSection.querySelector("[data-pill-32-3-row-b]");
  [
    { label: "TAGS", checked: false, layout: "pill-side-right" },
    { label: "NOTES", checked: true, layout: "pill-side-right" },
  ].forEach((field, index) => {
    rowB.append(
      createStudioRectSwitch({
        id: "studio-rect-switch-pill-323b-" + index,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      })
    );
  });

  // Row C: crossed — left component switch on right, right component switch on left
  const rowC = pillSection.querySelector("[data-pill-32-3-row-c]");
  [
    { label: "TAGS", checked: true, layout: "pill-side-right" },
    { label: "NOTES", checked: false, layout: "pill-side" },
  ].forEach((field, index) => {
    rowC.append(
      createStudioRectSwitch({
        id: "studio-rect-switch-pill-323c-" + index,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      })
    );
  });

  host.append(section, pillSection);
})();

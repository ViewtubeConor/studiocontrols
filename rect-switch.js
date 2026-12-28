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

  // Shared specimen plan used by both geometry sections:
  // 1. Pair (left + right)
  // 2. Row both-left
  // 3. Row both-right
  // 4. Row crossed (left component right-switch, right component left-switch)
  function mountSpecimenSet(container, {
    pairLeft,
    pairRight,
    bothLeft,
    bothRight,
    crossedLeft,
    crossedRight,
    idPrefix,
  }) {
    const pair = document.createElement("div");
    pair.className = "sc-rect-switch-examples sc-rect-switch-examples--pair";
    pair.innerHTML = '<div class="sc-rect-switch-subhead">PAIR · LEFT + RIGHT</div>';
    const pairRow = document.createElement("div");
    pairRow.className = "sc-rect-switch-examples sc-rect-switch-examples--row";
    [
      { label: "TAGS", checked: true, layout: pairLeft },
      { label: "NOTES", checked: true, layout: pairRight },
    ].forEach((field, i) => {
      pairRow.append(createStudioRectSwitch({
        id: idPrefix + "-pair-" + i,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      }));
    });
    pair.append(pairRow);

    const blockA = document.createElement("div");
    blockA.className = "sc-rect-switch-pill-block";
    blockA.innerHTML = '<div class="sc-rect-switch-subhead">ROW · BOTH SWITCHES LEFT</div>';
    const rowA = document.createElement("div");
    rowA.className = "sc-rect-switch-examples sc-rect-switch-examples--row";
    [
      { label: "TAGS", checked: true, layout: bothLeft },
      { label: "NOTES", checked: true, layout: bothLeft },
    ].forEach((field, i) => {
      rowA.append(createStudioRectSwitch({
        id: idPrefix + "-both-left-" + i,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      }));
    });
    blockA.append(rowA);

    const blockB = document.createElement("div");
    blockB.className = "sc-rect-switch-pill-block";
    blockB.innerHTML = '<div class="sc-rect-switch-subhead">ROW · BOTH SWITCHES RIGHT</div>';
    const rowB = document.createElement("div");
    rowB.className = "sc-rect-switch-examples sc-rect-switch-examples--row";
    [
      { label: "TAGS", checked: false, layout: bothRight },
      { label: "NOTES", checked: true, layout: bothRight },
    ].forEach((field, i) => {
      rowB.append(createStudioRectSwitch({
        id: idPrefix + "-both-right-" + i,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      }));
    });
    blockB.append(rowB);

    const blockC = document.createElement("div");
    blockC.className = "sc-rect-switch-pill-block";
    blockC.innerHTML = '<div class="sc-rect-switch-subhead">ROW · CROSSED</div>';
    const rowC = document.createElement("div");
    rowC.className = "sc-rect-switch-examples sc-rect-switch-examples--row";
    [
      { label: "TAGS", checked: true, layout: crossedLeft },
      { label: "NOTES", checked: false, layout: crossedRight },
    ].forEach((field, i) => {
      rowC.append(createStudioRectSwitch({
        id: idPrefix + "-crossed-" + i,
        label: field.label,
        checked: field.checked,
        layout: field.layout,
      }));
    });
    blockC.append(rowC);

    container.append(pair, blockA, blockB, blockC);
  }

  // ------------------------------------------------------------------
  // RECTANGULAR SWITCH section — square handles, rectangular shell
  // ------------------------------------------------------------------
  const rectSection = document.createElement("section");
  rectSection.className = "sc-section sc-rect-switch-family";
  rectSection.dataset.primitiveFamily = "rect-switch";
  rectSection.innerHTML =
    '<div class="sc-section-head"><h2>RECTANGULAR SWITCH</h2><p>STUDIORECTSWITCH · RECTANGULAR GEOMETRY</p></div>' +
    '<div class="sc-family-versions">PAIR · BOTH LEFT · BOTH RIGHT · CROSSED</div>' +
    '<div data-rect-switch-rectangular></div>';

  mountSpecimenSet(rectSection.querySelector("[data-rect-switch-rectangular]"), {
    pairLeft: "split-left",
    pairRight: "split-right",
    bothLeft: "split-left",
    bothRight: "split-right",
    crossedLeft: "split-right",
    crossedRight: "split-left",
    idPrefix: "studio-rect-switch-rect",
  });

  // ------------------------------------------------------------------
  // PILL-SIDE SWITCH section — circular handles, pill outer radius
  // Same designs as rectangular section
  // ------------------------------------------------------------------
  const pillSection = document.createElement("section");
  pillSection.className = "sc-section sc-rect-switch-family sc-rect-switch-family--pill";
  pillSection.dataset.primitiveFamily = "rect-switch-pill";
  pillSection.innerHTML =
    '<div class="sc-section-head"><h2>PILL-SIDE SWITCH</h2><p>STUDIORECTSWITCH · PILL GEOMETRY</p></div>' +
    '<div class="sc-family-versions">PAIR · BOTH LEFT · BOTH RIGHT · CROSSED</div>' +
    '<div data-rect-switch-pill></div>';

  mountSpecimenSet(pillSection.querySelector("[data-rect-switch-pill]"), {
    pairLeft: "pill-side",
    pairRight: "pill-side-right",
    bothLeft: "pill-side",
    bothRight: "pill-side-right",
    crossedLeft: "pill-side-right",
    crossedRight: "pill-side",
    idPrefix: "studio-rect-switch-pill",
  });

  host.append(rectSection, pillSection);
})();

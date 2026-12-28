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

    // Pill-side variants get an extra class for outer radius treatment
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
      // split-left and pill-side (default switch on left)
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

  const FIELDS = [
    { label: "TAGS", checked: true, layout: "split-left" },
    { label: "NOTES", checked: true, layout: "split-right" },
    { label: "CENTER SWITCH", checked: true, layout: "center", startText: "AUTOMATIC", endText: "MANUAL" },
    { label: "FIXED CENTER", checked: false, layout: "center", labelKind: "fixed", placement: "top-center" },
    { label: "FLOATING CENTER", checked: true, layout: "center", labelKind: "floating" },
    // New pill-side variants — connected shell, single divider, pill radius only on switch side, circular knob
    { label: "TAGS", checked: true, layout: "pill-side" },
    { label: "NOTES", checked: false, layout: "pill-side-right" },
  ];

  const section = document.createElement("section");
  section.className = "sc-section sc-rect-switch-family";
  section.dataset.primitiveFamily = "rect-switch";
  section.innerHTML =
    '<div class="sc-section-head"><h2>RECTANGULAR SWITCH</h2><p>STUDIORECTSWITCH · FIVE LAYOUTS + PILL-SIDE</p></div>' +
    '<div class="sc-family-versions">TAGS · NOTES (REVERSE SPLIT RIGHT) · CENTER SWITCH · FIXED CENTER · FLOATING CENTER · PILL-SIDE · PILL-SIDE RIGHT</div>' +
    '<div class="sc-rect-switch-examples" data-rect-switch-examples></div>';

  const examples = section.querySelector("[data-rect-switch-examples]");
  FIELDS.forEach((field, index) => {
    const control = createStudioRectSwitch({
      id: "studio-rect-switch-" + index,
      label: field.label,
      checked: field.checked,
      layout: field.layout,
      startText: field.startText,
      endText: field.endText,
    });
    if (field.labelKind) {
      const wrapper = document.createElement("div");
      wrapper.className = "sc-fl sc-fl--rect-switch-center";
      wrapper.dataset.labelKind = field.labelKind;
      wrapper.setAttribute("data-label-kind", field.labelKind);
      wrapper.dataset.labelControl = "switch";
      wrapper.dataset.split = "none";
      const tag = document.createElement("span");
      tag.className = "sc-fl-tag";
      tag.textContent = field.label;
      tag.setAttribute("aria-hidden", "true");
      if (field.placement) tag.dataset.placement = field.placement;
      wrapper.append(tag, control);
      examples.append(wrapper);
    } else {
      examples.append(control);
    }
  });
  host.append(section);
})();

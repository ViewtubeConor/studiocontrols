(() => {
  "use strict";

  // Split-left rectangular switch: [2:1 switch track | label face]. A native button with role="switch".
  function createStudioRectSwitch({ id, label = "Switch", checked = false, disabled = false } = {}) {
    let on = Boolean(checked);
    const root = document.createElement("button");
    root.type = "button";
    root.className = "sc-control sc-split-shell sc-split-control sc-rect-switch";
    root.dataset.geometry = "shared-split";
    root.dataset.vtStudioControl = "true";
    root.dataset.vtStudioSplit = "left";
    root.dataset.split = "left";
    root.dataset.vtLibraryComponent = "StudioRectSwitch";
    if (id) root.dataset.controlId = id;
    root.setAttribute("role", "switch");
    root.disabled = Boolean(disabled);

    const track = document.createElement("span");
    track.className = "sc-rail sc-split-rail sc-rect-switch__track";
    track.dataset.rail = "start";
    track.setAttribute("aria-hidden", "true");
    const knob = document.createElement("i");
    knob.className = "sc-rect-switch__knob";
    track.append(knob);

    const face = document.createElement("span");
    face.className = "sc-split-label sc-face";
    face.dataset.textBase = label;
    face.textContent = label;

    root.append(track, face);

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
    ["TAGS", true], ["NOTES", true], ["SIZE", true],
    ["LIFECYCLE RIBBON", true], ["STATUS CHIPS", true], ["DIMENSIONS", false],
  ];
  const section = document.createElement("section");
  section.className = "sc-section sc-rect-switch-family";
  section.dataset.primitiveFamily = "rect-switch";
  section.innerHTML = '<div class="sc-section-head"><h2>RECTANGULAR SWITCH</h2><p>STUDIORECTSWITCH \u00b7 SPLIT LEFT</p></div>' +
    '<div class="sc-family-versions">FIELDS \u00b7 TAGS \u00b7 NOTES \u00b7 SIZE \u00b7 LIFECYCLE RIBBON \u00b7 STATUS CHIPS \u00b7 DIMENSIONS</div>' +
    '<div class="sc-rect-switch-examples" data-rect-switch-examples></div>';
  const examples = section.querySelector("[data-rect-switch-examples]");
  FIELDS.forEach(([name, checked], index) => {
    examples.append(createStudioRectSwitch({ id: "studio-rect-switch-" + index, label: name, checked }));
  });
  host.append(section);
})();

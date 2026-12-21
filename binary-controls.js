(() => {
  "use strict";

  const SKINS = [
    { id: "solid", label: "SOLID" },
    { id: "color-swap", label: "COLOR SWAP" },
    { id: "black-indicator", label: "BLACK" },
    { id: "white-indicator", label: "WHITE" },
  ];
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='binary-controls']")) return;

  const section = document.createElement("section");
  section.className = "sc-section sc-binary-family";
  section.dataset.primitiveFamily = "binary-controls";
  section.innerHTML = [
    '<div class="sc-section-head"><h2>07 / Binary Controls</h2><p>STUDIO SWITCH · RADIO · CHECKBOX</p></div>',
    '<p class="sc-toggle-intro">Twenty Standard 44px specimens. Switch geometry and choice marks remain fixed while the four confirmed skins change only their pair and indicator colors.</p>',
    '<div class="sc-binary-group"><h3 class="sc-binary-group-title">SWITCHES</h3><div data-switch-rows></div></div>',
    '<div class="sc-binary-group"><h3 class="sc-binary-group-title">CHOICE CONTROLS</h3><div data-choice-rows></div></div>',
    '<p class="sc-toggle-footnote">SOLID · COLOR SWAP · BLACK · WHITE. Every specimen is independently interactive; reduced-motion preferences settle each control without animation.</p>'
  ].join("");

  const switchRows = section.querySelector("[data-switch-rows]");
  const choiceRows = section.querySelector("[data-choice-rows]");

  function specimen(label, control) {
    const cell = document.createElement("div");
    cell.className = "sc-binary-specimen";
    const caption = document.createElement("span");
    caption.className = "sc-binary-label";
    caption.textContent = label;
    cell.append(caption, control);
    return cell;
  }

  function makeControl({ kind, shape = "rect", skin, checked = false }) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = [
      "sc-binary-control",
      kind === "switch" ? "sc-binary-switch" : "sc-binary-choice",
      "is-" + skin,
      kind === "switch" ? "is-" + shape : "is-" + kind,
      checked ? "is-on" : ""
    ].filter(Boolean).join(" ");
    button.dataset.controlKind = kind;
    button.dataset.skin = skin;
    button.dataset.size = "standard";
    if (kind === "switch") button.dataset.shape = shape;
    if (kind === "checkbox") button.setAttribute("data-mark", "check");
    if (kind === "x-checkbox") button.setAttribute("data-mark", "xwide");
    button.setAttribute("data-vt-studio-control", "true");
    button.setAttribute("data-size", "standard");
    button.setAttribute("role", kind === "switch" ? "switch" : kind === "radio" ? "radio" : "checkbox");
    button.setAttribute("aria-checked", String(checked));
    button.setAttribute("aria-pressed", String(checked));
    const skinLabel = SKINS.find(item => item.id === skin).label;
    const shapeLabel = shape === "round" ? "Round" : "Rectangular";
    const name = kind === "switch" ? shapeLabel + " switch " + skinLabel
      : kind === "x-checkbox" ? "X checkbox " + skinLabel
      : kind === "checkbox" ? "Checkbox " + skinLabel
      : "Radio " + skinLabel;
    button.setAttribute("aria-label", name);

    if (kind === "switch") {
      const handle = document.createElement("span");
      handle.className = "sc-binary-switch-handle";
      handle.setAttribute("aria-hidden", "true");
      button.append(handle);
    } else if (kind === "radio") {
      button.innerHTML = '<svg class="sc-binary-radio-motion" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><g class="sc-binary-radio-rings"><g class="sc-binary-radio-orbit sc-binary-radio-orbit-one"><circle cx="22" cy="22" r="15.5"/><path d="M22 4.5V7.5 M37.5 22H34.5"/><circle class="sc-binary-radio-node" cx="22" cy="6.5" r="1.25"/></g><g class="sc-binary-radio-orbit sc-binary-radio-orbit-two"><circle cx="22" cy="22" r="11.5"/><path d="M22 10.5V13.5 M33.5 22H30.5"/><circle class="sc-binary-radio-node" cx="22" cy="11" r="1.15"/></g><g class="sc-binary-radio-orbit sc-binary-radio-orbit-three"><circle cx="22" cy="22" r="7.2"/><path d="M22 14.8V17 M29.2 22H27"/><circle class="sc-binary-radio-node" cx="22" cy="15.1" r="1.05"/></g><circle class="sc-binary-radio-center" cx="22" cy="22" r="2.35"/></g></svg>';
      if (checked) button.setAttribute("data-motion", "radio-build");
    } else {
      const path = kind === "checkbox" ? "M5 22 L17 34 L39 8" : "M8 8 L36 36 M36 8 L8 36";
      button.innerHTML = '<svg class="sc-binary-mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false"><path d="' + path + '"/></svg>';
    }
    return button;
  }

  function addRow(parent, title, controls, className) {
    const row = document.createElement("section");
    row.className = className;
    const heading = document.createElement("h4");
    heading.className = className === "sc-binary-shape-row" ? "sc-binary-shape-title" : "sc-binary-choice-title";
    heading.textContent = title;
    const grid = document.createElement("div");
    grid.className = "sc-binary-specimens";
    controls.forEach(({ label, control }) => grid.append(specimen(label, control)));
    row.append(heading, grid);
    parent.append(row);
  }

  for (const shape of [{ id: "round", label: "ROUND" }, { id: "rect", label: "RECTANGULAR" }]) {
    const controls = SKINS.map(skin => ({
      label: skin.label,
      control: makeControl({ kind: "switch", shape: shape.id, skin: skin.id, checked: shape.id === "rect" && skin.id === "solid" })
    }));
    addRow(switchRows, shape.label, controls, "sc-binary-shape-row");
  }

  for (const choice of [
    { id: "radio", label: "RADIO" },
    { id: "checkbox", label: "CHECKBOX" },
    { id: "x-checkbox", label: "X CHECKBOX" }
  ]) {
    const controls = SKINS.map(skin => ({
      label: skin.label,
      control: makeControl({ kind: choice.id, skin: skin.id, checked: skin.id === "solid" })
    }));
    addRow(choiceRows, choice.label, controls, "sc-binary-choice-row");
  }

  section.addEventListener("click", event => {
    const button = event.target.closest("button.sc-binary-control");
    if (!button || button.disabled || !section.contains(button)) return;
    const next = button.getAttribute("aria-checked") !== "true";
    button.classList.toggle("is-on", next);
    button.setAttribute("aria-checked", String(next));
    button.setAttribute("aria-pressed", String(next));
    button.dataset.state = next ? "on" : "off";
    if (button.dataset.controlKind === "radio" && next) {
      button.setAttribute("data-motion", "radio-build");
    } else if (button.dataset.controlKind === "radio") {
      button.removeAttribute("data-motion");
    }
  });

  host.append(section);
})();

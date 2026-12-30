/**
 * Open Label element.
 * The open label design as a standalone Element: a filled, black-type chip that carries a
 * fixed label or the floating label behaviour on a text input. Three wrap treatments show how
 * the component's stroke and focus ring relate to the label box. The chip, its placement, its
 * transition and the focus treatment are owned by field-labels.css and field-labels.js; this
 * module only arranges the specimen and consumes the canonical host factory.
 */
(() => {
  "use strict";
  if (typeof document === "undefined") return;

  const VARIANTS = Object.freeze([
    Object.freeze({ wrap: "none", title: "Open label", note: "NO WRAP · BORDERLESS CHIP" }),
    Object.freeze({ wrap: "border", title: "Open label · bordered", note: "COMPONENT STROKE WRAPS THE LABEL BOX" }),
    Object.freeze({ wrap: "border-focus", title: "Open label · bordered + focus ring", note: "RING WRAPS THE LABEL BOX ON FOCUS" })
  ]);
  const STATES = Object.freeze([
    Object.freeze({ kind: "fixed", title: "Fixed label" }),
    Object.freeze({ kind: "floating", title: "Floating label" })
  ]);
  let serial = 0;

  const parse = (html) => new DOMParser().parseFromString(`<body>${html}</body>`, "text/html").body.firstElementChild;

  function createPreview(wrap, kind) {
    if (typeof window.StudioFieldLabelHost?.create !== "function") {
      throw new Error("Open Label requires the canonical Field Labels host factory.");
    }
    if (typeof inputField !== "function") {
      throw new Error("Open Label requires the canonical text input factory.");
    }
    const node = parse(inputField("sc-open-label-" + (++serial), "simple", "none"));
    return window.StudioFieldLabelHost.create({
      kind,
      appearance: "open",
      wrap,
      placement: "top-start",
      split: "none",
      control: "input",
      node,
      text: "LABEL"
    });
  }

  function create() {
    const section = document.createElement("section");
    section.className = "sc-section sc-open-label";
    section.dataset.primitive = "StudioOpenLabel";
    section.setAttribute("aria-label", "Open label");
    section.innerHTML = '<div class="sc-section-head"><h2>Open label</h2><p>STANDALONE LABEL DESIGN · FIXED AND FLOATING · TEXT INPUT</p></div><div class="sc-open-label-matrix" role="group" aria-label="Open label wrap treatments"></div>';
    const matrix = section.querySelector(".sc-open-label-matrix");
    VARIANTS.forEach((variant) => {
      const row = document.createElement("div");
      row.className = "sc-open-label-row";
      row.dataset.openLabelWrap = variant.wrap;
      const heading = document.createElement("div");
      heading.className = "sc-family-versions";
      heading.textContent = variant.title.toUpperCase() + " · " + variant.note;
      row.append(heading);
      STATES.forEach((state) => {
        const cell = document.createElement("div");
        cell.className = "sc-open-label-cell";
        cell.dataset.labelState = state.kind;
        const caption = document.createElement("div");
        caption.className = "sc-family-versions";
        caption.textContent = state.title.toUpperCase();
        cell.append(caption, createPreview(variant.wrap, state.kind));
        row.append(cell);
      });
      matrix.append(row);
    });
    return section;
  }

  function mount() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioOpenLabel"]')) return null;
    const specimen = create();
    host.append(specimen);
    return specimen;
  }

  window.StudioOpenLabel = Object.freeze({ create, mount, variants: VARIANTS, states: STATES });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

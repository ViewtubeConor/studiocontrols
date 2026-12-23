/**
 * Field labels section. Builds labelled specimens from the library's own factories
 * (inputField, StudioSplitButton, StudioTextArea in app.js) so no control markup is duplicated here.
 * Every label is one .sc-fl-tag inside one .sc-fl host; see field-labels.css.
 */
(() => {
  if (typeof document === "undefined" || typeof inputField !== "function") return;
  const PLACEMENTS = [
    ["top-start", "TOP · START"], ["top-center", "TOP · CENTER"], ["top-end", "TOP · END"],
    ["bottom-start", "BOTTOM · START"], ["bottom-center", "BOTTOM · CENTER"], ["bottom-end", "BOTTOM · END"],
  ];
  let serial = 0;
  const parse = (html) => new DOMParser().parseFromString(`<body>${html}</body>`, "text/html").body.firstElementChild;

  const host = ({ kind, placement, split, control, node, text }) => {
    const wrapper = document.createElement("div");
    wrapper.className = "sc-fl";
    wrapper.dataset.labelKind = kind;
    wrapper.dataset.labelControl = control;
    wrapper.dataset.split = split;
    const editable = node.matches("label") ? node.querySelector(".sc-input") : node.matches(".sc-textarea") ? node : null;
    const tag = document.createElement(editable ? "label" : "span");
    tag.className = "sc-fl-tag";
    tag.textContent = text;
    if (kind === "fixed") tag.dataset.placement = placement;
    if (editable) {
      editable.id = `sc-fl-${serial += 1}`;
      editable.removeAttribute("aria-label");
      tag.htmlFor = editable.id;
      if (kind === "floating") { editable.value = ""; editable.placeholder = " "; }
    } else {
      tag.setAttribute("aria-hidden", "true");
    }
    wrapper.append(tag, node);
    const stage = document.createElement("div");
    stage.className = "sc-stage";
    stage.append(wrapper);
    return stage;
  };

  const input = (split) => parse(inputField(`sc-fl-src-${serial += 1}`, "simple", split));
  const button = (split) => parse(StudioSplitButton(split));
  const textarea = () => parse(StudioTextArea(`sc-fl-src-${serial += 1}`)).querySelector(".sc-textarea");

  /* Side labels for text areas: a vertical word beside the field, not on its edge. */
  const side = (variant, text) => {
    const area = textarea();
    const wrapper = document.createElement("div");
    wrapper.className = "sc-fl-side";
    wrapper.dataset.side = variant;
    const tag = document.createElement("label");
    tag.className = "sc-fl-side-tag";
    const word = document.createElement("span");
    word.textContent = text;
    tag.append(word);
    area.id = `sc-fl-${serial += 1}`;
    area.removeAttribute("aria-label");
    tag.htmlFor = area.id;
    wrapper.append(tag, area);
    const stage = document.createElement("div");
    stage.className = "sc-stage";
    stage.append(wrapper);
    return stage;
  };

  const group = (title, stages) => {
    const wrap = document.createElement("div");
    const heading = document.createElement("div");
    heading.className = "sc-family-versions";
    heading.textContent = title;
    const grid = document.createElement("div");
    grid.className = "sc-family-container";
    grid.append(...stages);
    wrap.append(heading, grid);
    return wrap;
  };

  const STYLES = [["current", "CURRENT"], ["floating", "FLOATING-BASED"]];
  const styleToggle = (section) => {
    const bar = document.createElement("div");
    bar.className = "sc-fl-switch";
    bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", "Fixed label style");
    const buttons = STYLES.map(([value, text]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.flStyle = value;
      b.textContent = text;
      b.setAttribute("aria-pressed", String(value === section.dataset.flStyle));
      b.addEventListener("click", () => {
        section.dataset.flStyle = value;
        buttons.forEach((other) => other.setAttribute("aria-pressed", String(other === b)));
      });
      return b;
    });
    bar.append(...buttons);
    return bar;
  };

  const mount = () => {
    const root = document.querySelector("#direct-primitives");
    if (!root || root.querySelector('[data-primitive="StudioFieldLabel"]')) return;
    const section = document.createElement("section");
    section.className = "sc-section";
    section.dataset.primitive = "StudioFieldLabel";
    section.dataset.flStyle = "current";
    section.innerHTML = `<div class="sc-section-head"><h2>Field labels</h2><p>StudioFieldLabel</p></div>
      <div class="sc-family-versions">FIXED · TOP / BOTTOM × START / CENTER / END · TEXT INPUT + SPLIT BUTTON · FLOATING · TEXT INPUT + TEXT AREA · SIDE · TEXT AREA</div>`;
    section.querySelector(".sc-section-head").after(styleToggle(section));
    PLACEMENTS.forEach(([placement, title]) => {
      const fixed = (split, make, control) => host({ kind: "fixed", placement, split, control, node: make(split), text: "LABEL" });
      section.append(group(`FIXED · ${title}`, [
        fixed("none", input, "input"), fixed("double", input, "input"),
        fixed("none", button, "button"), fixed("double", button, "button"),
      ]));
    });
    const floating = (split) => host({ kind: "floating", split, control: "input", node: input(split), text: "LABEL" });
    section.append(group("FLOATING · TEXT INPUT · NONE · SPLIT LEFT · SPLIT RIGHT · DOUBLE SPLIT", ["none", "left", "right", "double"].map(floating)));
    section.append(group("FIXED + FLOATING · TEXT AREA", [
      host({ kind: "fixed", placement: "top-start", split: "none", control: "textarea", node: textarea(), text: "LABEL" }),
      host({ kind: "floating", split: "none", control: "textarea", node: textarea(), text: "LABEL" }),
    ]));
    section.append(group("SIDE · TEXT AREA · L7 SPINE · L24 EDGE TAPE", [
      side("spine", "NOTES"),
      side("tape", "SCRIPT"),
    ]));
    root.append(section);
    if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier").value);
    if (typeof applyTextFormat === "function") applyTextFormat(document.querySelector("#text-format").value);
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

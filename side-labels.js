(() => {
  "use strict";
  if (typeof document === "undefined" || typeof StudioTextArea !== "function") return;
  const parse = (markup) => new DOMParser().parseFromString(markup, "text/html").body.firstElementChild;
  let serial = 0;
  const makeField = (kind) => {
    let field;
    if (kind === "container") field = parse(StudioContainer());
    else if (kind === "text-box") field = parse(StudioTextBox());
    else {
      const family = parse(StudioTextArea("sc-side-label-" + (++serial)));
      field = family.querySelector(".sc-textarea");
    }
    if (!field) throw new Error("Unable to create Studio side-label field: " + kind);
    field.classList.add("sc-side-label-field");
    if (field.matches("textarea")) {
      field.id = "sc-side-label-textarea-" + serial;
      field.removeAttribute("aria-label");
    }
    return field;
  };
  const specimen = (kind, fieldKind, content, caption) => {
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-side-label-stage";
    const heading = document.createElement("div");
    heading.className = "sc-side-label-caption";
    heading.textContent = caption;
    const wrapper = document.createElement("div");
    wrapper.className = "sc-side-label-surface";
    wrapper.dataset.sideLabel = kind;
    const field = makeField(fieldKind);
    const tag = document.createElement(field.matches("textarea") ? "label" : "span");
    tag.className = "sc-side-label-tag";
    if (field.matches("textarea")) tag.htmlFor = field.id;
    else tag.setAttribute("aria-hidden", "true");
    const word = document.createElement("span");
    word.textContent = content;
    tag.append(word);
    wrapper.append(tag, field);
    stage.append(heading, wrapper);
    return stage;
  };
  const TREATMENTS = [
    { kind:"colored", content:"NOTES", caption:"COLORED SIDE LABEL · L7 SPINE" },
    { kind:"black", content:"SCRIPT", caption:"BLACK SIDE LABEL · L24 EDGE TAPE" }
  ];
  // Shared treatment registry consumed by the Field Label settings menu.
  window.StudioSideLabels = Object.freeze({
    treatments: Object.freeze(TREATMENTS.map(({ kind, caption }) => Object.freeze({ value: kind, label: caption })))
  });
  const registerFieldLabelTreatments = () => {
    // Field Labels owns the selectable side-label treatments; do not append a
    // second, stacked specimen grid beside the settings-menu live preview.
    const section = document.querySelector('[data-primitive="StudioFieldLabel"]');
    if (!section) return;
    section.dataset.sideLabelTreatments = window.StudioSideLabels.treatments.map(({ value }) => value).join(" ");
    const picker = section.querySelector('[data-fl-picker="variant"]');
    if (picker && section.dataset.flStyle === "side") {
      picker.dataset.sideLabelTreatments = window.StudioSideLabels.treatments.map(({ label }) => label).join(" · ");
    }
  };
  const appendFamilyVariants = (primitive, fieldKind, hostSelector) => {
    const section = document.querySelector('[data-primitive="' + primitive + '"]');
    if (!section || section.querySelector("[data-side-label-variant]")) return;
    const host = section.querySelector(hostSelector);
    if (!host) return;
    TREATMENTS.forEach(({ kind, content, caption }) => {
      const node = fieldKind === "text-area"
        ? (() => {
            const wrap = document.createElement("div");
            wrap.className = "sc-textarea-specimen";
            wrap.dataset.sideLabelVariant = kind;
            wrap.append(specimen(kind, fieldKind, content, caption));
            return wrap;
          })()
        : (() => {
            const stage = specimen(kind, fieldKind, content, caption);
            stage.dataset.sideLabelVariant = kind;
            return stage;
          })();
      host.append(node);
    });
    const versions = section.querySelector(":scope > .sc-family-versions");
    if (versions && !/SIDE LABEL/.test(versions.textContent)) {
      versions.textContent = versions.textContent.trim() + " · COLORED SIDE LABEL · BLACK SIDE LABEL";
    }
  };
  const mount = () => {
    registerFieldLabelTreatments();
    appendFamilyVariants("StudioTextArea", "text-area", ".sc-textarea-variants");
    appendFamilyVariants("StudioTextBox", "text-box", ".sc-family-container");
    appendFamilyVariants("StudioContainer", "container", ".sc-family-container");
    if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier")?.value || "standard");
    if (typeof applyTextFormat === "function") applyTextFormat(document.querySelector("#text-format")?.value || "single");
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once:true });
  else mount();
})();

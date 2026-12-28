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
  const mountElement = ({ primitive, title, subtitle, kind, content }) => {
    const root = document.querySelector("#direct-primitives");
    if (!root || root.querySelector('[data-primitive="' + primitive + '"]')) return;
    const section = document.createElement("section");
    section.className = "sc-section sc-tier-scope";
    section.dataset.primitive = primitive;
    section.dataset.size = "standard";
    section.innerHTML = '<div class="sc-section-head"><h2>' + title + '</h2><p>' + subtitle + '</p></div>' +
      '<div class="sc-family-versions">STUDIO CONTAINER · READ-ONLY TEXT BOX · EDITABLE TEXT AREA</div>';
    const specimens = document.createElement("div");
    specimens.className = "sc-family-container";
    specimens.append(
      specimen(kind, "container", content, "CONTAINER"),
      specimen(kind, "text-box", content, "TEXT BOX · READ ONLY"),
      specimen(kind, "text-area", content, "TEXT AREA · EDITABLE")
    );
    section.append(specimens);
    root.append(section);
  };
  const mount = () => {
    mountElement({ primitive:"StudioColoredSideLabel", title:"Colored Side Label", subtitle:"L7 SPINE", kind:"colored", content:"NOTES" });
    mountElement({ primitive:"StudioBlackSideLabel", title:"Black Side Label", subtitle:"L24 EDGE TAPE", kind:"black", content:"SCRIPT" });
    if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier")?.value || "standard");
    if (typeof applyTextFormat === "function") applyTextFormat(document.querySelector("#text-format")?.value || "single");
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once:true });
  else mount();
})();

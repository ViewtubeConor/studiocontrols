import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const css = read("../field-labels.css");
const js = read("../field-labels.js");
const html = read("../index.html");

test("field labels have one owner: the legacy label systems are gone from the shared files", () => {
  const legacy = /floating|fixed-label|fixed-field-label|\.sc-fixed|textarea-field/i;
  for (const file of ["../studio-controls.css", "../app.js", "../tokens.css"]) assert.doesNotMatch(read(file), legacy, file);
});

test("field-labels.css has no overrides: no !important, no html body, no data-size selectors on the tag", () => {
  assert.doesNotMatch(css, /!important/);
  assert.doesNotMatch(css, /html\s+body/);
  assert.doesNotMatch(css, /\.sc-fl[^{]*\[data-size/);
});

test("every global tier defines the tag height; stroke, radius and colours come from global tokens", () => {
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.match(css, new RegExp(`:root\\[data-size="${tier}"\\]\\s*\\{\\s*--sc-fl-height:\\s*\\d+px`), tier);
  }
  const tag = css.match(/\.sc-fl-tag\s*\{([^}]+)\}/)[1];
  for (const token of ["--sc-stroke", "--sc-radius", "--sc-secondary", "--sc-border", "--sc-font"]) assert.ok(tag.includes(token), token);
});

test("six fixed placements straddle the control edge", () => {
  for (const placement of ["top-start", "top-center", "top-end", "bottom-start", "bottom-center", "bottom-end"]) assert.ok(js.includes(`"${placement}"`), placement);
  assert.match(css, /\[data-placement\^="top"\]\s*\{\s*top:\s*0;\s*translate:\s*0 -50%/);
  assert.match(css, /\[data-placement\^="bottom"\]\s*\{\s*bottom:\s*0;\s*translate:\s*0 50%/);
});

test("split rails are cleared by the start and end offsets", () => {
  assert.match(css, /\[data-split="left"\][^{]*\{[^}]*--sc-fl-rail-start:\s*var\(--sc-split-rail-track\)/);
  assert.match(css, /\[data-split="right"\][^{]*\{[^}]*--sc-fl-rail-end:\s*var\(--sc-split-rail-track\)/);
});

test("floating labels use one transition list on the global focus duration and the same tag", () => {
  assert.equal((css.match(/transition:\s*\n/g) || []).length, 1);
  assert.doesNotMatch(css, /@keyframes/);
  const rule = css.match(/\.sc-fl\[data-label-kind="floating"\]\s*>\s*\.sc-fl-tag\s*\{[^}]*\}/)[0];
  for (const property of ["top", "left", "padding", "font-size", "color", "background-color", "border-color"]) assert.ok(new RegExp(`${property} var\\(--sc-focus-fade\\)`).test(rule), property);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("fixed labels are static", () => {
  const fixed = css.split("\n").filter((line) => line.includes('data-label-kind="fixed"')).join("\n");
  assert.doesNotMatch(fixed, /transition/);
});

test("controls are reused from the library factories, not re-implemented", () => {
  for (const factory of ["inputField(", "StudioSplitButton(", "StudioTextArea("]) assert.ok(js.includes(factory), factory);
  assert.doesNotMatch(js, /sc-rail/);
  assert.doesNotMatch(js, /sc-input-shell|class="[^"]*sc-button/);
});

test("accessible names: editable fields get a real label, buttons keep their own name", () => {
  assert.ok(js.includes("tag.htmlFor = editable.id"));
  assert.ok(js.includes('tag.setAttribute("aria-hidden", "true")'));
});

test("the section loads after app.js", () => {
  assert.ok(html.includes("./field-labels.css"));
  assert.ok(html.indexOf("./app.js") < html.indexOf("./field-labels.js"));
});


test("field label specimens are selected through a compact settings menu, not stacked variant groups", () => {
  assert.ok(js.includes("StudioWordToggles.labeledDoubleSideToggle"));
  assert.match(js, /data-fl-toggle-mount/);
  assert.match(js, /data-fl-preview/);
  assert.ok(!js.includes("section.append(group("));
  assert.doesNotMatch(js, /FLOATING · TEXT INPUT · NONE · SPLIT LEFT/);
});

test("field label settings preserve input, button, textarea and side-label treatments", () => {
  for (const choice of ["input", "button", "textarea", "text-box"]) assert.ok(js.includes(`value: "${choice}"`) || js.includes(`"${choice}"`), choice);
  for (const placement of ["fixed", "floating", "side"]) assert.ok(js.includes(`"${placement}"`), placement);
  assert.ok(js.includes("StudioTextBox("));
  assert.ok(js.includes("StudioSplitButton("));
  assert.ok(js.includes("StudioTextArea("));
});

test("component and placement changes constrain the available variant options", () => {
  assert.match(js, /DESIGN_OPTIONS/);
  assert.match(js, /POSITION_WORDS/);
  assert.match(js, /designValue/);
  assert.match(js, /positionValue/);
  assert.match(js, /applyWordChoice/);
  assert.match(js, /renderPreview/);
});

test("the Field Label section no longer appends a second stacked side-label specimen grid", () => {
  const side = read("../side-labels.js");
  assert.doesNotMatch(side, /mountLabels\(\);/);
});


test("fixed input and button label specimens retain none and double-split control geometry", () => {
  assert.ok(js.includes('rightOptions: ["NONE", "LEFT", "RIGHT", "DOUBLE"]'));
  assert.ok(js.includes("StudioSplitButton(state.split)"));
  assert.ok(js.includes('inputField("sc-fl-input-" + (++serial), "simple", state.split)'));
});


test("fixed input and button labels expose every supported split configuration", () => {
  assert.ok(js.includes('rightOptions: ["NONE", "LEFT", "RIGHT", "DOUBLE"]'));
});


test("Field Label settings reuse Component Grid dropdown structure and responsive full-width layout", () => {
  assert.match(js, /class="sc-grid-picker sc-fl-picker"/);
  assert.match(js, /class="sc-dropdown sc-scope"/);
  assert.match(js, /class="sc-menu"/);
  assert.match(css, /\.sc-fl-settings\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.ok(css.includes("grid-template-columns: minmax(0, 1fr)"));
});

test("side label options retain their full treatment names in the settings menu", () => {
  assert.match(js, /COLORED SIDE LABEL · L7 SPINE/);
  assert.match(js, /BLACK SIDE LABEL · L24 EDGE TAPE/);
});


test("side-label picker consumes the native side-label treatment registry", () => {
  const side = read("../side-labels.js");
  assert.match(side, /window\.StudioSideLabels\s*=\s*Object\.freeze/);
  assert.match(js, /window\.StudioSideLabels\?\.treatments/);
  assert.match(side, /L7 SPINE/);
  assert.match(side, /L24 EDGE TAPE/);
});


test("Field Label families remain independent and expose the requested controls", () => {
  assert.match(js, /family: "single", component: "input"/);
  assert.match(js, /family: "multiline", component: "textarea"/);
  assert.match(js, /heading: "Single-row field labels"/);
  assert.match(js, /heading: "Multi-line and container labels"/);
  assert.match(js, /section\._state = createState\(component\)/);
  assert.match(js, /value:"container",label:"CONTAINER"/);
});
test("Field Label dropdowns are positioned below their triggers", () => {
  assert.match(css, /\.sc-fl-picker \.sc-menu\s*\{[^}]*top:\s*calc\(100% \+ var\(--sc-dropdown-menu-gap\)\);\s*bottom:\s*auto/);
});


test("Field Labels mount as one Elements specimen containing both ordered family sections", () => {
  const groups = read("../library-groups.js");
  assert.ok(groups.includes('id: "elements"'));
  assert.ok(groups.includes('[data-primitive="StudioFieldLabel"]'));
  assert.ok(js.includes('root.dataset.primitive = "StudioFieldLabel"'));
  assert.ok(js.includes("root.append(section)"));
  assert.ok(js.includes("host.append(root)"));
  assert.ok(js.includes('picker.closest(".sc-fl-section")'));
});


test("single-row component and split settings use one labeled double-side toggle", () => {
  assert.ok(js.includes("StudioWordToggles.labeledDoubleSideToggle"));
  assert.ok(js.includes('leftOptions: ["TEXT INPUT", "BUTTON"]'));
  assert.ok(js.includes('rightOptions: ["NONE", "LEFT", "RIGHT", "DOUBLE"]'));
  assert.match(js, /id: "sc-fl-single-control"/);
  assert.ok(js.includes('doubleSideMarkup("sc-fl-single-control")'));
  assert.ok(!js.includes('pickerMarkup("split"'));
});

test("border and open label appearances each support fixed and floating behaviour", () => {
  for (const choice of ["BORDER LABEL · FIXED", "BORDER LABEL · FLOATING", "OPEN LABEL · FIXED", "OPEN LABEL · FLOATING"]) assert.ok(js.includes(choice), choice);
  assert.match(js, /appearanceValue/);
  assert.match(js, /wrapper.dataset.labelAppearance = appearance/);
  assert.match(css, /data-label-appearance="open"/);
  assert.ok(js.includes('id: "sc-fl-label-design"'));
  assert.ok(js.includes("StudioWordToggles.labeledDoubleSideToggle"));
  for (const placement of ["top-start", "top-center", "top-end", "bottom-start", "bottom-center", "bottom-end"]) assert.ok(js.includes(placement), placement);
});

test("side-label designs are available to text areas, text boxes and containers but excluded from single-row fields", () => {
  assert.ok(js.includes('family === "multiline" ? DESIGN_OPTIONS.map'));
  assert.ok(js.includes('StudioTextArea("sc-fl-side-textarea-'));
  assert.ok(js.includes("StudioTextBox()"));
  assert.ok(js.includes("StudioContainer()"));
  assert.ok(js.includes("DESIGN_OPTIONS.slice(0,4)"));
  assert.ok(js.includes('state.design === "side"'));
});

test("field label settings are arranged as two labeled double-side rows", () => {
  assert.ok(css.includes(".sc-fl-control-row"));
  assert.ok(css.includes(".sc-labeled-double-side-toggle"));
  assert.match(css, /grid-template-columns:[^;]+/);
});


test("floating labels support all six positions when resting and when raised", () => {
  for (const position of ["top-start", "top-center", "top-end", "bottom-start", "bottom-center", "bottom-end"]) {
    assert.ok(css.includes('[data-placement="' + position + '"]'), position);
  }
  assert.match(css, /data-placement\^="top"/);
  assert.match(css, /data-placement\^="bottom"/);
  assert.match(css, /data-placement\^="bottom"\] \{ top: auto; bottom: 0; translate: 0 50%/);
  assert.match(css, /data-placement\$="start"/);
  assert.match(css, /data-placement\$="center"/);
  assert.match(css, /data-placement\$="end"/);
});

test("side label preview builds the matching field type, including an accessible textarea label", () => {
  assert.ok(js.includes('if (state.component === "container") field = parse(StudioContainer())'));
  assert.ok(js.includes('else if (state.component === "text-box") field = parse(StudioTextBox())'));
  assert.ok(js.includes('parse(StudioTextArea("sc-fl-side-textarea-" + (++serial)))'));
  assert.ok(js.includes('tag.htmlFor = field.id'));
});


test("input label preview avoids nesting a label inside the split-input label shell", () => {
  assert.ok(js.includes('if (node.matches("label"))'));
  assert.ok(js.includes('document.createElement("div")'));
  assert.ok(js.includes("controlNode"));
  assert.ok(js.includes("wrapper.append(tag, controlNode)"));
});


test("cycling a labeled double-side control restores focus to the same side", () => {
  assert.ok(js.includes('section.querySelector(".sc-word-control:focus-within")?.dataset.controlId'));
  assert.ok(js.includes('section.querySelector(\'[data-control-id="\' + focusedControlId + \'"] .sc-word-rail button\')?.focus()'));
});


test("library grouping waits for deferred primitive mounts before collecting Elements specimens", () => {
  const groups = read("../library-groups.js");
  assert.ok(groups.includes('const mount = () => {'));
  assert.ok(groups.includes('document.addEventListener("DOMContentLoaded", mount, { once: true })'));
  assert.ok(groups.includes('else mount();'));
  assert.ok(groups.indexOf('const mount = () => {') < groups.indexOf('const originalSections ='));
  assert.ok(groups.indexOf('document.addEventListener("DOMContentLoaded", mount') > groups.indexOf('const originalSections ='));
});

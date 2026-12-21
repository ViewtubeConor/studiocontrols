import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("five global size tiers match the upstream token contract", async () => {
  const css = await read("../tokens.css");
  for (const [tier, height, stroke, radius, font, focus] of [
    ["supreme", 60, 3, 6, 52, "1.95"],
    ["standard", 44, 3, 6, 38, "1.95"],
    ["compact", 28, 2, 4, 24, "1.3"],
    ["mini", 20, 1.5, 3, 17.5, ".975"],
    ["micro", 12, 1, 2, 10, ".65"],
  ]) {
    assert.ok(new RegExp(`--sc-${tier}-height:\\s*${height}px`).test(css), `height mismatch: ${tier}`);
    assert.ok(new RegExp(`--sc-${tier}-stroke:\\s*${stroke}px`).test(css), `stroke mismatch: ${tier}`);
    assert.ok(new RegExp(`--sc-${tier}-radius:\\s*${radius}px`).test(css), `radius mismatch: ${tier}`);
    assert.ok(new RegExp(`--sc-${tier}-font:\\s*${font}px`).test(css), `font mismatch: ${tier}`);
    assert.ok(css.includes(`--sc-${tier}-focus: ${focus}px`) || css.includes(`--sc-${tier}-focus:${focus}px`), `focus mismatch: ${tier}`);
  }
  assert.ok(css.includes("--sc-primary: var(--pair-a"));
  assert.ok(css.includes("--sc-secondary: var(--pair-b"));
  assert.ok(css.includes("--sc-focus-ratio: .65"));
  assert.ok(css.includes("--sc-focus-fade: 500ms"));
});

test("the active palette pair is selected from the twelve-stop ViewTube spectrum", async () => {
  const app = await read("../app.js");
  const html = await read("../index.html");
  const tokens = await read("../tokens.css");
  assert.ok(app.includes("const PALETTE"));
  assert.ok(app.includes('setProperty("--pair-a"'));
  assert.ok(app.includes('setProperty("--pair-b"'));
  assert.ok(html.includes('id="pair-a"'));
  assert.ok(html.includes('id="pair-b"'));
  for (const color of ["#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47", "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6", "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8"]) assert.ok(html.includes(color), "missing palette stop " + color);
  assert.ok(tokens.includes("--sc-primary: var(--pair-a"));
  assert.ok(tokens.includes("--sc-secondary: var(--pair-b"));
});
test("only the five named direct primitive designs are implemented", async () => {
  const app = await read("../app.js");
  for (const name of ["StudioSplitButton", "StudioTextInput", "StudioDropdown", "StudioTopSplitModule", "StudioCollapsingTopSplitModule"]) {
    assert.ok(app.includes(name), `missing ${name}`);
  }
  assert.doesNotMatch(app, /StudioSlider|StudioCheckbox|StudioSwitch|StudioSplitAccordion/);
});

test("text input preserves the native three-variant family and field exceptions", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const variant of ["simple", "floating-label", "fixed-label"]) assert.ok(app.includes(variant), `missing input variant ${variant}`);
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes("--sc-floating-label-scale: .8"));
  assert.ok(css.includes("padding-right:0"));
  assert.ok(css.includes("caret-color:var(--sc-primary)"));
  assert.ok(css.includes("letter-spacing:0"));
});

test("split buttons use one perimeter with square secondary rails and single dividers", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.ok(app.includes("data-vt-studio-button-face"));
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr)"));
  assert.ok(css.includes("border-right:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("background:var(--sc-secondary)"));
  assert.ok(css.includes("box-shadow:none"));
});

test("dropdown exposes the production menu spacing, selection and keyboard contract", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  for (const key of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "pointerdown", "aria-expanded", "aria-selected"]) {
    assert.ok(app.includes(key), `missing dropdown behavior ${key}`);
  }
  assert.ok(css.includes("top:calc(100% + var(--sc-dropdown-menu-gap))"));
  assert.ok(tokens.includes("--sc-dropdown-menu-gap: 8px"));
  assert.ok(tokens.includes("--sc-dropdown-menu-padding: 4px"));
  assert.ok(tokens.includes("--sc-dropdown-row-gap: 3px"));
  assert.ok(css.includes("sc-chevron-drop-rise"));
  assert.ok(css.includes("sc-chevron-pop"));
});

test("top split modules use a separate white body and default/accent header tones", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  assert.ok(app.includes("data-tone"));
  assert.ok(app.includes("applyTone"));
  assert.ok(css.includes("background:#fff"));
  assert.ok(tokens.includes("--sc-accent-tone: #ffda47"));
  assert.ok(css.includes('data-split="double"'));
});

test("collapsing module uses native details and summary disclosure semantics", async () => {
  const app = await read("../app.js");
  assert.ok(app.includes("<details"));
  assert.ok(app.includes("<summary"));
  assert.ok(app.includes("aria-expanded"));
  assert.ok(app.includes("data-open"));
});

test("research document records source paths, versions and unresolved discrepancies", async () => {
  const doc = await read("../docs/source-research-and-implementation-blueprint.md");
  for (const source of [
    "src/studio-ui/tokens.ts",
    "src/studio-ui/primitives/StudioControls.tsx",
    "src/studio-ui/primitives/StudioTextInput.tsx",
    "src/styles/studio-control-entry.css",
    "src/styles/studio-control-system.css",
    "src/styles/studio-split-foundation.css",
    "src/styles/studio-split-button-geometry.css",
  ]) assert.ok(doc.includes(source), `missing source reference ${source}`);
  assert.ok(doc.includes("0.65"));
  assert.ok(doc.includes("--pair-a"));
  assert.ok(doc.includes("--pair-b"));
});

test("split-left button, dropdown trigger, collapsing header and input share one canonical split geometry", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const primitive of ["StudioSplitButton", "StudioDropdown", "StudioCollapsingTopSplitModule", "StudioTextInput"]) {
    const start = app.indexOf("const " + primitive);
    assert.notEqual(start, -1, "missing " + primitive);
    const next = app.indexOf("\nconst ", start + 1);
    const section = app.slice(start, next === -1 ? undefined : next);
    if (primitive === "StudioTextInput") {
      assert.match(section, /inputField/, "text input must render through the shared split field");
    } else {
      assert.match(section, /sc-split-shell/, primitive + " must use the shared split shell");
      assert.match(section, /data-geometry="shared-split"/, primitive + " must declare shared geometry");
    }
  }
  assert.match(app, /class="[^"]*sc-split-shell[^"]*sc-input-shell" data-geometry="shared-split"/);
  assert.match(css, /\.sc-split-shell\s*\{/);
  assert.match(css, /grid-template-columns:\s*var\(--sc-height\)\s+minmax\(0,\s*1fr\)/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\[data-rail="start"\]/);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail\[data-rail="end"\]/);
  assert.match(css, /\.sc-input-shell\[data-input-split="left"\].*?text-align:\s*left/s);
});

test("split controls share the same current-main split shell and library icons", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const token of ["sc-button sc-split-control", "sc-dropdown-trigger", "sc-module-head", "sc-split-control sc-input-shell"]) assert.ok(app.includes(token), token);
  assert.ok(app.includes('data-end-rail="${split === "right" || split === "double"}"'));
  assert.ok(app.includes('data-library-icon="${kind}"'));
  assert.ok(css.includes(".sc-split-control[data-split=\"left\"]"));
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr)"));
  assert.ok(css.includes("transition:rotate 450ms ease"));
});

test("split controls share the same current-main split shell and library icons", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const token of ["sc-button sc-split-control", "sc-dropdown-trigger", "sc-module-head", "sc-split-control sc-input-shell"]) assert.ok(app.includes(token), token);
  assert.ok(app.includes('data-end-rail="${split === "right" || split === "double"}"'));
  assert.ok(app.includes('data-library-icon="${kind}"'));
  assert.ok(css.includes(".sc-split-control[data-split=\"left\"]"));
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr)"));
  assert.ok(css.includes("transition:rotate 450ms ease"));
});

test("the split-left button, dropdown and collapsing header share the library Settings2 rail", async () => {
  const app = await read("../app.js");
  assert.ok((app.match(/rail\("settings2", "start"\)/g) || []).length >= 3);
  assert.ok(app.includes('rail("chevron", "end"'));
  assert.ok(app.includes('rail("settings2", "start")'));
});


test("dropdown disclosure rails only appear for right and double splits; option rows never contain rails or chevrons", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /const right = split === "right" \|\| split === "double"/);
  assert.match(app, /const option = \(value, label, selected\) => `<button class="sc-option"/);
  assert.doesNotMatch(app, /optionLeft|optionRight/);
  assert.match(css, /\.sc-option > \.sc-rail \{ display:none!important; \}/);
});
test("split text stays centered independently of rail columns and module seams are differentiated", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-split-control > \.sc-face\s*\{[^}]*position:absolute; inset:0/s);
  assert.match(css, /\.sc-module-head\.sc-split-control::after\s*\{[^}]*height:var\(--sc-stroke\)/s);
  assert.doesNotMatch(css, /height:calc\(var\(--sc-stroke\)\*3\)/);
  assert.match(css, /\.sc-module > \.sc-module-body\s*\{[^}]*border-top:0/s);
  assert.match(css, /\.sc-module\.sc-collapsing\[open\] > \.sc-module-body\s*\{[^}]*border-top:0/s);
  assert.match(css, /\.sc-collapsing > \.sc-module-head\.sc-split-control::after\s*\{ height:var\(--sc-stroke\); \}/);
  assert.match(css, /border-radius:var\(--sc-radius\);\s*background:color-mix\(in srgb,var\(--sc-primary\) 50%,white\)/);
  assert.match(css, /background:color-mix\(in srgb,var\(--sc-secondary\) 50%,white\)/);
});


test("split text input receives the shared outer-shell focus treatment, not an inner-field halo", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes(".sc-input-shell,"));
  assert.ok(css.includes(':not(.sc-module-head):is(:focus,:focus-visible,:focus-within,[data-vt-interaction-focus="true"])'));
  assert.ok(css.includes(":root[data-focus-mode] .sc-input:focus,"));
  assert.ok(css.includes("box-shadow:inset 0 0 0 var(--sc-stroke) var(--sc-primary)!important;"));
});

test("global text format selector offers one-line, two-line and title/subtitle layouts", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const format of ["one-line", "two-line", "title-subtitle"]) assert.ok(html.includes('value="' + format + '"'));
  assert.match(app, /function applyTextFormat\(format\)/);
  assert.ok(app.includes('node.closest(".sc-input-shell")'));
  assert.match(app, /applyTextFormat\(document\.querySelector\("#text-format"\)\.value\)/);
  assert.match(css, /\.sc-face\[data-text-format="two-line"\]/);
  assert.match(css, /\.sc-face\[data-text-format="title-subtitle"\]/);
  assert.doesNotMatch(css, /\.sc-input-shell[^}]*data-text-format/s);
});


test("all editable text fields use the global character-width block caret", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /:where\([\s\S]*?input:not\(\[type="checkbox"\][\s\S]*?textarea[\s\S]*?\[contenteditable\]:not\(\[contenteditable="false"\]\)[\s\S]*?\)\s*\{[\s\S]*?caret-shape:\s*block\s*;/);
  assert.match(css, /caret-color:\s*var\(--sc-text-caret-color\)/);
  assert.match(css, /--sc-text-caret-color:\s*var\(--sc-primary,\s*var\(--pair-a,\s*#36e0f6\)\)/);
  assert.match(css, /input:not\(\[type="checkbox"\], \[type="radio"\]/);
});

test("custom Studio text fields receive the same block caret contract", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-input,/);
  assert.match(css, /textarea\[data-vt-studio-control="true"\]/);
  assert.match(css, /\[contenteditable\]\[data-vt-studio-control="true"\]/);
});


test("library app module parses before the browser can render its designs", async () => {
  const appPath = fileURLToPath(new URL("../app.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", appPath], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});


test("library entry point supports direct file opening without module loading", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  assert.ok(html.includes('<script defer src="./app.js"></script>'));
  assert.doesNotMatch(html, /type="module"/);
  assert.doesNotMatch(app, /^export\\s/m);
});


test("floating and fixed labels match the canonical ViewTube field geometry and typography", async () => {
  const css = await read("../studio-controls.css");
  const app = await read("../app.js");
  assert.ok(app.includes('class="sc-floating-field vt-studio-floating-field'));
  assert.ok(app.includes('class="sc-fixed-label-field vt-studio-fixed-label-field'));
  for (const rule of [
    ".sc-floating-field.vt-studio-floating-field > .vt-studio-floating-field-label",
    "--sc-floating-label-risen-font-size: 18px",
    "font-size:var(--sc-floating-label-size)",
    "padding:2.25px 4.5px",
    "background:var(--sc-primary)",
    "translateY(calc(-40% * var(--sc-floating-label-offset-ratio, 1.2)))",
    ".sc-fixed-label-field.vt-studio-fixed-label-field > .vt-studio-fixed-field-label",
    "top:-9px",
    "left:12px",
    "height:var(--sc-fixed-label-height)",
    "padding:0 10px",
    "border:var(--sc-fixed-label-stroke) solid #000",
    "background:var(--sc-secondary)"
  ]) assert.ok(css.includes(rule), "missing ViewTube label styling: " + rule);
});


test("floating and fixed labels are not clipped by the split input shell", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-control\.sc-input-shell\s*\{[^}]*overflow:\s*visible/s);
  assert.ok(css.includes(".sc-control.sc-input-shell {\n  overflow:visible;\n  z-index:2;"));
});


test("side toggle text stays centered across the whole control and stacked chevrons are legible", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-word-control\[data-layout="side"\] \.sc-word-face\s*\{[^}]*position:absolute;[^}]*inset:0/s);
  assert.match(css, /\.sc-side-action svg\s*\{[^}]*width:80%;[^}]*height:80%/s);
  assert.match(css, /\.sc-word-rail\s*\{[^}]*overflow:hidden/s);
  assert.match(css, /\.sc-word-rail > \.sc-side-action:first-child\s*\{[^}]*border-bottom:\s*var\(--sc-stroke\) solid #000/s);
});

test("split rails clip to the rounded perimeter without square color corners", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-split-shell\s*\{[^}]*overflow:hidden/s);
  assert.match(css, /\.sc-split-rail\[data-rail="start"\]\s*\{[^}]*border-radius:/s);
  assert.match(css, /\.sc-split-rail\[data-rail="end"\]\s*\{[^}]*border-radius:/s);
});

test("split input face occupies only the center column and floating/fixed labels escape its clip", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-input-shell\.sc-split-control > \.sc-input-face\s*\{[^}]*overflow:visible/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control > \.sc-input-face\s*\{[^}]*position:relative/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control \.sc-floating-field\s*\{[^}]*overflow:visible/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control \.vt-studio-floating-field-label\s*\{[^}]*z-index:5/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control \.vt-studio-fixed-field-label\s*\{[^}]*z-index:5/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control \.sc-input\s*\{[^}]*text-align:left/s);
});

test("two-line button text is constrained to the control height and cannot overlap", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-face\[data-text-format="two-line"\],[\s\S]*?height:100%;[\s\S]*?overflow:hidden/s);
  assert.match(css, /\.sc-face\[data-text-format="two-line"\] \.sc-text-title,[\s\S]*?\.sc-face\[data-text-format="two-line"\] \.sc-text-subtitle,[\s\S]*?font-size:calc\(var\(--sc-font-size\)\*\.42\)/s);
});

test("floating label transitions share the global focus timing and animate every raised-state property", async () => {
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  assert.ok(tokens.includes("--sc-focus-fade: 500ms"), "shared label timing must use the global focus duration");
  assert.match(css, /\.sc-floating-field\.vt-studio-floating-field\s*>\s*\.vt-studio-floating-field-label\s*\{[^}]*transition:[^}]*top[^}]*left[^}]*padding[^}]*background-color[^}]*color[^}]*font-size[^}]*transform/s);
  assert.match(css, /\.sc-floating-field\s*>\s*\.sc-input:focus\s*\+\s*\.vt-studio-floating-field-label/);
  assert.match(css, /\.sc-floating-field\s*>\s*\.sc-input:not\(:placeholder-shown\)\s*\+\s*\.vt-studio-floating-field-label/);
  assert.match(css, /@media\s*\(prefers-reduced-motion:reduce\)\s*\{[^}]*transition:none!important/s);
});

test("fixed labels remain static and do not inherit floating-label animation", async () => {
  const css = await read("../studio-controls.css");
  const fixed = css.match(/\.sc-fixed-label-field\.vt-studio-fixed-label-field\s*>\s*\.vt-studio-fixed-field-label\s*\{[^}]*\}/s)?.[0] || "";
  assert.ok(fixed, "fixed label styling must remain explicit");
  assert.doesNotMatch(fixed, /transition:/);
  assert.doesNotMatch(css, /\.sc-fixed-label-field[^}]*\.vt-studio-fixed-field-label[^}]*transition:/s);
});


test("regular and expanded module headers retain the full global tier height", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-module-head\s*\{[^}]*height:var\(--sc-height\);[^}]*min-height:var\(--sc-height\);[^}]*max-height:var\(--sc-height\)/s);
  assert.doesNotMatch(css, /\.sc-module-head\s*\{[^}]*height:calc\(var\(--sc-height\)\s*-\s*var\(--sc-stroke\)\)/s);
});

test("module divider remains on the header bottom when open and frame perimeter when closed", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-module-head\s*\{[^}]*border-bottom:0/s);
  assert.match(css, /\.sc-module-head::after\s*\{[^}]*height:var\(--sc-stroke\)/s);
  assert.match(css, /\.sc-collapsing:not\(\[open\]\) > \.sc-module-head::after\s*\{ display:none; \}/s);
});

test("floating and fixed input labels paint above split rails without moving them", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-input-shell\.sc-split-control\s*>\s*\.sc-input-face\s*\{[^}]*z-index:\s*3/s);
  assert.match(css, /\.sc-split-control\s*>\s*\.sc-rail\s*\{[^}]*z-index:\s*2/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control\s+\.vt-studio-floating-field-label\s*,\s*\.sc-input-shell\.sc-split-control\s+\.vt-studio-fixed-field-label\s*\{[^}]*z-index:\s*5/s);
});

test("two-line button text uses matching typography and symmetric vertical spacing", async () => {
  const css = await read("../studio-controls.css");
  const titleRuleStart = css.lastIndexOf('.sc-face[data-text-format="two-line"] .sc-text-title,');
  const titleRuleOpen = css.indexOf("{", titleRuleStart);
  const titleRuleClose = css.indexOf("}", titleRuleOpen);
  const sharedTypography = css.slice(titleRuleOpen + 1, titleRuleClose);
  assert.ok(titleRuleStart >= 0, "shared title/subtitle typography rule must exist");
  for (const property of ["font-size:calc(var(--sc-font-size)*.42)", "font-weight:var(--sc-weight)", "line-height:1", "letter-spacing:var(--sc-tracking)", "text-transform:var(--sc-case)", "-webkit-text-stroke:var(--sc-text-stroke) currentColor"]) {
    assert.ok(sharedTypography.includes(property), "both lines missing shared typography: " + property);
  }
  assert.ok(sharedTypography.includes(".sc-text-subtitle"), "subtitle must use the same typography rule as the title");
  const containerStart = css.lastIndexOf('.sc-face[data-text-format="two-line"],');
  const containerOpen = css.indexOf("{", containerStart);
  const containerClose = css.indexOf("}", containerOpen);
  const container = css.slice(containerOpen + 1, containerClose);
  for (const property of ["flex-direction:column", "align-items:center", "justify-content:center", "gap:2px", "padding-top:2px", "padding-bottom:2px"]) {
    assert.ok(container.includes(property), "two-line container missing balanced layout: " + property);
  }
});

test("text input examples use Studio UI and label variants stay on unsplit fields", async () => {
  const app = await read("../app.js");
  assert.ok(app.includes('variant === "simple" ? "STUDIO UI" : ""'));
  assert.ok(app.includes('>STUDIO UI</span>'));
  assert.ok(app.includes('inputField(`${id}-${variant}`, variant, "none")'));
  assert.ok(!app.includes('inputField(`${id}-${variant}`, variant, "double")'));
});


test("one shared focus treatment covers buttons, dropdowns, text fields, word controls and toggles but excludes collapsing module headers", async () => {
  const css = await read("../studio-controls.css");
  for (const mode of ["stroke", "glow", "both"]) assert.ok(css.includes(':root[data-focus-mode="' + mode + '"] {'));
  assert.ok(css.includes("--sc-focus-outline:var(--sc-focus) solid var(--sc-secondary);"));
  assert.ok(css.includes("--sc-focus-halo:"));
  for (const target of [".sc-button,", ".sc-dropdown-trigger,", ".sc-input-shell,", ".sc-word-control,", ".sc-bar-toggle,", ".sc-double-side-toggle,"]) {
    assert.ok(css.includes(target), "shared focus selector missing " + target);
  }
  assert.ok(css.includes(':not(.sc-module-head):is(:focus,:focus-visible,:focus-within,[data-vt-interaction-focus="true"])'));
  assert.ok(css.includes(":root[data-focus-mode] .sc-collapsing > .sc-module-head:focus,"));
  assert.ok(css.includes("box-shadow:none!important;"));
  assert.ok(!css.includes(':root[data-focus-mode="glow"] .sc-module-head'));
});

test("focus mode offers stroke, outer glow, and combined treatments", async () => {
  const html = await read("../index.html");
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const mode of ["stroke", "glow", "both"]) assert.match(html, new RegExp('value="' + mode + '"'));
  assert.match(app, /function applyFocusMode\(mode\)/);
  assert.match(app, /dataset\.focusMode = mode/);
  assert.match(css, /data-focus-mode="glow"/);
  assert.match(css, /data-focus-mode="both"/);
  assert.match(css, /box-shadow:[^}]*inset 0 0 0 var\(--sc-stroke\) var\(--sc-primary\)/s);
  assert.match(css, /--sc-focus-halo:[^}]*color-mix\(in srgb,var\(--sc-secondary\)/s);
});

test("focus glow stays outside the perimeter and never paints inside the control", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(!css.includes("drop-shadow("));
  assert.ok(css.includes(":root[data-focus-mode] .sc-input:focus,"));
  assert.ok(css.includes("box-shadow:inset 0 0 0 var(--sc-stroke) var(--sc-primary)!important;"));
  assert.ok(css.includes(':root[data-focus-mode="both"] {'));
});

test("the full library canvas is white", async () => {
  const css = await read("../studio-controls.css");
  const html = await read("../index.html");
  assert.match(css, /body\s*\{[^}]*background:\s*#fff/s);
  assert.match(html, /meta name="theme-color" content="#ffffff"/);
});

test("clicked buttons and dropdown triggers retain the shared focus treatment", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes(".sc-button,"));
  assert.ok(css.includes(".sc-dropdown-trigger,"));
  assert.ok(css.includes(".sc-input-shell,"));
});

test("selected dropdown option uses the secondary color", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-option\[aria-selected="true"\]\s*\{[^}]*background:\s*var\(--sc-secondary\)/s);
});

test("module and dropdown chevron drop is shallower and eases more slowly at its start", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /@keyframes sc-chevron-drop-rise\s*\{[^}]*35%\s*\{\s*translate:0 6px/s);
  assert.match(css, /animation:sc-chevron-drop-rise 720ms ease/);
});


test("text input split rails stay visible in their grid tracks above the input face", async () => {
  const css = await read("../studio-controls.css");
  const start = css.lastIndexOf(".sc-input-shell.sc-split-control > .sc-split-rail {");
  assert.ok(start >= 0, "text-input rail positioning must follow shared split geometry");
  const block = css.slice(start, css.indexOf("}", start));
  for (const declaration of ["position:relative", "inset:auto", "z-index:4", "grid-row:1", "height:100%"]) {
    assert.ok(block.includes(declaration), "text-input rails missing " + declaration);
  }
  assert.ok(css.includes('.sc-input-shell.sc-split-control > .sc-split-rail[data-rail="start"] { grid-column:1; }'));
  assert.ok(css.includes('.sc-input-shell.sc-split-control > .sc-split-rail[data-rail="end"] { grid-column:-2 / -1; }'));
});


test("every direct component specimen displays Studio UI copy", async () => {
  const app = await read("../app.js");
  assert.match(app, /const splitLabel = \(label, extra = ""\) =>[\s\S]*?data-text-base="STUDIO UI"[\s\S]*?>STUDIO UI<\/span>/);
  assert.ok(app.includes('aria-label="STUDIO UI"'));
  assert.ok(app.includes('option("recent", "STUDIO UI", "true")'));
  assert.ok(app.includes('option("name", "STUDIO UI", "false")'));
  assert.ok(app.includes('option("created", "STUDIO UI", "false")'));
  assert.ok(app.includes('<div class="sc-module-body">STUDIO UI</div>'));
  assert.doesNotMatch(app, /SAVE CHANGES|RECENTLY MODIFIED|CREATED DATE|PROJECT NAME|PROJECT CODE|GLOBAL DEFAULTS|separate white content region|Native details\/summary disclosure/);
});


test("text-input icon sections import the split-button rounded corner geometry", async () => {
  const css = await read("../studio-controls.css");
  const startRail = css.match(/\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="start"\]\s*\{([^}]*)\}/);
  const endRail = css.match(/\.sc-input-shell\.sc-split-control\s*>\s*\.sc-split-rail\[data-rail="end"\]\s*\{([^}]*)\}/);
  assert.ok(startRail, "text-input start rail must explicitly inherit split-button corner geometry");
  assert.ok(endRail, "text-input end rail must explicitly inherit split-button corner geometry");
  assert.ok(startRail[1].includes("border-radius:calc(var(--sc-radius) - var(--sc-stroke)) 0 0 calc(var(--sc-radius) - var(--sc-stroke))"));
  assert.ok(endRail[1].includes("border-radius:0 calc(var(--sc-radius) - var(--sc-stroke)) calc(var(--sc-radius) - var(--sc-stroke)) 0"));
});


test("split controls use the canonical inner-height square rail geometry", async () => {
  const tokens = await read("../tokens.css");
  const css = await read("../studio-controls.css");
  assert.match(tokens, /--sc-inner-height:\s*calc\(var\(--sc-height\)\s*-\s*\(var\(--sc-stroke\)\s*\*\s*2\)\)/);
  for (const selector of [
    /\.sc-split-shell\[data-split="left"\][\s\S]*?grid-template-columns:var\(--sc-inner-height\) minmax\(0,1fr\)/,
    /\.sc-split-shell\[data-split="right"\][\s\S]*?grid-template-columns:minmax\(0,1fr\) var\(--sc-inner-height\)/,
    /\.sc-split-shell\[data-split="double"\][\s\S]*?grid-template-columns:var\(--sc-inner-height\) minmax\(0,1fr\) var\(--sc-inner-height\)/,
    /\.sc-split-shell\s*>\s*\.sc-rail[\s\S]*?width:var\(--sc-inner-height\)[\s\S]*?height:100%/,
    /\.sc-module-head\.sc-split-shell[\s\S]*?height:var\(--sc-inner-height\)[\s\S]*?min-height:var\(--sc-inner-height\)[\s\S]*?max-height:var\(--sc-inner-height\)/,
    /\.sc-collapsing:not\(\[open\]\)\s*>\s*\.sc-module-head[\s\S]*?border-bottom:0/,
    /\.sc-collapsing\[open\]\s*>\s*\.sc-module-head[\s\S]*?border-bottom:var\(--sc-stroke\) solid var\(--sc-border\)/,
    /\.sc-module:not\(\.sc-collapsing\)\s*>\s*\.sc-module-head[\s\S]*?border-bottom:var\(--sc-stroke\) solid var\(--sc-border\)/
  ]) assert.match(css, selector);
});


test("text-input primary inset stroke follows outer and divider corner geometry", async () => {
  const css = await read("../studio-controls.css");
  const cases = [
    ['none', 'calc(var(--sc-radius) - var(--sc-stroke))'],
    ['left', '0 calc(var(--sc-radius) - var(--sc-stroke)) calc(var(--sc-radius) - var(--sc-stroke)) 0'],
    ['right', 'calc(var(--sc-radius) - var(--sc-stroke)) 0 0 calc(var(--sc-radius) - var(--sc-stroke))'],
    ['double', '0']
  ];
  for (const [split, radius] of cases) {
    const selector = new RegExp('\\.sc-input-shell\\.sc-split-control\\[data-split="' + split + '"\\] \\.sc-input\\s*\\{([^}]*)\\}');
    const rule = css.match(selector);
    assert.ok(rule, 'missing ' + split + ' text-input inset-stroke corner rule');
    assert.ok(rule[1].includes('border-radius:' + radius), split + ' split must use the correct inner corner radius');
  }
  assert.match(css, /\.sc-input-shell\.sc-split-control \.sc-input:focus,[\s\S]*?box-shadow:inset 0 0 0 var\(--sc-stroke\) var\(--sc-primary\)/);
});


test("word and value toggle specimens render without individual card containers", async () => {
  const script = await read("../word-toggles.js");
  const css = await read("../studio-controls.css");
  assert.doesNotMatch(script, /sc-toggle-card/);
  assert.match(script, /grid\.append\(heading,control\)/);
  assert.doesNotMatch(css, /\.sc-toggle-card/);
  assert.match(css, /\.sc-toggle-grid\s*\{[^}]*display:\s*grid/s);
});

test("word and value controls consume the shared focus modes after pointer interaction", async () => {
  const css = await read("../studio-controls.css");
  const script = await read("../word-toggles.js");
  for (const mode of ["stroke", "glow", "both"]) assert.ok(css.includes(':root[data-focus-mode="' + mode + '"] {'));
  assert.match(css, /\.sc-word-control,/);
  assert.match(css, /\.sc-bar-toggle,/);
  assert.match(css, /\.sc-double-side-toggle,/);
  assert.match(css, /:is\(:focus,:focus-visible,:focus-within,\[data-vt-interaction-focus="true"\]\)/);
  assert.match(script, /root\.dataset\.vtInteractionFocus = "true"/);
  assert.match(script, /root\.addEventListener\("click", pulse, true\)/);
});


test("PR 43 module header height and disclosure seam contract is preserved", async () => {
  const css = await read("../studio-controls.css");
  const headerRules = [...css.matchAll(/\.sc-module-head\.sc-split-control\s*\{([^}]*)\}/g)].map((match) => match[1]);
  assert.ok(headerRules.length >= 2, "module header must have its base geometry and final seam override");
  const baseHeader = headerRules[0];
  for (const property of ["height:var(--sc-height)", "min-height:var(--sc-height)", "max-height:var(--sc-height)"]) {
    assert.ok(baseHeader.includes(property), "module header must retain full tier height: " + property);
  }
  assert.match(css, /\.sc-module-head\.sc-split-control::after\s*\{[^}]*bottom:0;[^}]*height:var\(--sc-stroke\)/s);
  assert.match(css, /\.sc-collapsing:not\(\[open\]\) > \.sc-module-head\.sc-split-control::after\s*\{[^}]*display:none/s);
  assert.match(css, /\.sc-collapsing\[open\] > \.sc-module-head\.sc-split-control\s*\{[^}]*border-bottom:0/s);
  assert.match(css, /\.sc-module-body\s*\{[^}]*border-top:0/s);
  assert.match(headerRules[headerRules.length - 1], /border-bottom:0/);
});

test("PR 44 shared split geometry and icon rails remain integrated across primitives", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const docs = await read("../docs/source-research-and-implementation-blueprint.md");
  for (const primitive of ["StudioSplitButton", "StudioDropdown", "StudioTextInput", "StudioTopSplitModule", "StudioCollapsingTopSplitModule"]) {
    assert.ok(app.includes("const " + primitive), "missing split primitive " + primitive);
  }
  assert.ok(app.includes('data-library-icon="${kind}"'));
  assert.ok(app.includes('rail("settings2", "start")'));
  assert.ok(app.includes('data-end-rail="${split === "right" || split === "double"}"'));
  assert.match(app, /const option = \(value, label, selected\) => `<button class="sc-option"/);
  assert.match(css, /\.sc-split-control\[data-split="left"\]\s*\{[^}]*grid-template-columns:var\(--sc-height\) minmax\(0,1fr\)/s);
  assert.match(css, /\.sc-split-control > \.sc-rail\[data-rail="start"\]\s*\{[^}]*border-right:var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css, /\.sc-input-shell\.sc-split-control > \.sc-input-face/);
  assert.ok(docs.includes("Shared split geometry and library icon fidelity"));
});


test("double-side toggle focus is owned by the outer frame, never the central divider seam", async () => {
  const css = await read("../studio-controls.css");
  const inner = css.match(/\.sc-double-side > \.sc-word-control\[data-vt-interaction-focus="true"\],[\s\S]*?\{([^}]*)\}/);
  assert.ok(inner, "nested double-side word controls need a focus reset");
  assert.match(inner[1], /outline:\s*none\s*!important/);
  assert.match(inner[1], /box-shadow:\s*none\s*!important/);
  assert.match(css, /\.sc-double-side-toggle:has\(\[data-vt-interaction-focus="true"\]\)[\s\S]*?outline:var\(--sc-focus\) solid var\(--sc-secondary\)/);
  assert.match(css, /\.sc-double-divider\s*\{[^}]*background:#000/s);
});


test("labeled double side toggle is included in word controls with the ViewTube centre label and independent sides", async () => {
  const script = await read("../word-toggles.js");
  const css = await read("../studio-controls.css");
  assert.ok(script.includes("function labeledDoubleSideToggle"));
  assert.ok(script.includes('centerLabel = "SORT BY:"'));
  assert.ok(script.includes('centerSecondaryLabel = ":VIDEOS"'));
  assert.ok(script.includes('add("Labeled Double Side Toggle"'));
  assert.ok(script.includes('layout:"side",arrowSide:"left"'));
  assert.ok(script.includes('layout:"side",arrowSide:"right"'));
  assert.match(css, /\.sc-labeled-double-side-toggle\s*\{[^}]*display:flex/s);
  assert.match(css, /\.sc-labeled-double-side-toggle__label-line\s*\{[^}]*font-size:calc\(var\(--sc-font-size\)\*\.42\)/s);
  assert.match(css, /\.sc-labeled-double-side-toggle \.sc-double-side > \.sc-word-control[^}]*outline:none!important/s);
});

test("Legend Multi Dropdown is included in dropdown menus with checkbox selection, selected count, and Clear All", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const marker of ["StudioLegendMultiDropdown", "data-legend-trigger", "data-legend-option", "data-legend-clear", 'aria-multiselectable="true"', "data-legend-label", "data-legend-count"]) {
    assert.ok(app.includes(marker), "missing Legend Multi behavior " + marker);
  }
  assert.ok(app.includes("updateLegendDropdown"));
  assert.ok(app.includes("closeLegendDropdown"));
  for (const marker of [
    'value:"a",label:"SERIES A"',
    'value:"b",label:"SERIES B"',
    'value:"c",label:"SERIES C"',
    'initialSelected = ["a"]'
  ]) assert.ok(app.includes(marker), "missing library x2 Legend contract: " + marker);
  assert.match(css, /\.sc-legend-trigger\s*\{[^}]*height:var\(--sc-height\)/s);
  assert.match(css, /\.sc-legend-option\[data-selected="true"\]\s*\{[^}]*background:var\(--sc-secondary\)/s);
  assert.match(css, /\.sc-legend-clear\s*\{[^}]*background:var\(--sc-secondary\)/s);
  assert.match(css, /\.sc-legend-count-badge\s*\{[^}]*background:#000/s);
});

test("Legend Multi Dropdown shows the 44px standard specimen and two fixed 28px compact specimens", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('data-fixed-size="${size}"'));
  assert.ok(app.includes('StudioLegendMultiDropdown("legend-standard","standard"'));
  assert.ok(app.includes('StudioLegendMultiDropdown("legend-compact-one","compact"'));
  assert.ok(app.includes('StudioLegendMultiDropdown("legend-compact-two","compact"'));
  assert.ok(app.includes('class="sc-legend-examples"'));
  assert.ok(app.includes('class="sc-legend-specimen sc-legend-specimen-standard"'));
  assert.ok(app.includes('class="sc-legend-specimen sc-legend-specimen-compact"'));
  assert.match(css, /\.sc-legend-multi\[data-size="compact"\]\s*\{[^}]*--sc-height:var\(--sc-compact-height\)/s);
  assert.match(css, /@media\s*\(max-width:700px\)\s*\{[^}]*\.sc-legend-examples[^}]*grid-template-columns:1fr/s);
});


test("Legend Multi uses the source X-checkbox mark and exposes menu visibility to assistive technology", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes("M 10 10 L 40 40"));
  assert.ok(app.includes("M 40 10 L 10 40"));
  assert.ok(app.includes('aria-multiselectable="true" aria-hidden="true"'));
  assert.ok(app.includes('setAttribute("aria-hidden", "false")'));
  assert.match(css, /\.sc-legend-checkbox svg\s*\{[^}]*stroke-dasharray:60;[^}]*stroke-dashoffset:60/s);
  assert.match(css, /\.sc-legend-option\[data-selected="true"\] \.sc-legend-checkbox svg\s*\{[^}]*stroke-dashoffset:0/s);
  assert.match(css, /@keyframes sc-legend-menu-open/);
});


test("Legend Multi is nested inside the canonical Dropdown family, not rendered as a separate primitive section", async () => {
  const app = await read("../app.js");
  assert.ok(app.includes('dropdownFamily = host.querySelector(\'[data-primitive="StudioDropdown"]\')'));
  assert.ok(app.includes('dropdownFamily?.querySelector(".sc-family-container")'));
  assert.ok(app.includes('dropdownExamples.after(legendFamily)'));
  assert.ok(app.includes('className = "sc-legend-family"'));
  assert.ok(!app.includes("dropdownFamily.after(renderLegendDropdownFamily())"));
});


test("Legend Multi composes the shared dropdown trigger, menu, option and button primitives", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('class="sc-dropdown sc-legend-multi"'));
  assert.ok(app.includes('class="sc-control sc-dropdown-trigger sc-legend-trigger"'));
  assert.ok(app.includes('class="sc-dropdown-label sc-legend-trigger-text"'));
  assert.ok(app.includes('class="sc-menu sc-legend-menu"'));
  assert.ok(app.includes('class="sc-option sc-legend-option"'));
  assert.ok(app.includes('class="sc-control sc-button sc-legend-clear"'));
  assert.match(css, /\.sc-legend-multi\[data-split="none"\] \.sc-legend-trigger-text[^}]*text-align:center/s);
  assert.match(css, /\.sc-legend-option[^}]*justify-content:center/s);
  assert.match(css, /\.sc-legend-option-text[^}]*text-align:center/s);
});

test("Legend Multi chevron inherits the dropdown chevron rail sizing and motion contract", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('class="sc-dropdown-chevron-inline" data-chevron-rail="true"'));
  assert.ok(app.includes('kind === "chevron" ? "sc-chevron"'));
  assert.ok(css.includes('.sc-dropdown[data-open="true"] .sc-dropdown-trigger [data-chevron-rail="true"] > svg'));
  assert.ok(!css.includes('.sc-legend-multi[data-open="true"] .sc-legend-chevron'));
  assert.ok(!css.includes('.sc-legend-option[aria-selected="true"]'));
  assert.ok(!css.includes('.sc-legend-chevron {'));
});

test("Legend Multi count badge is square and uses global sizing and typography tokens", async () => {
  const css = await read("../studio-controls.css");
  const start = css.indexOf(".sc-legend-count-badge {");
  const end = css.indexOf("}", start);
  const badge = css.slice(start, end);
  assert.match(badge, /width:calc\(var\(--sc-height\)\*\.5\)/);
  assert.match(badge, /height:calc\(var\(--sc-height\)\*\.5\)/);
  assert.match(badge, /aspect-ratio:1/);
  assert.match(badge, /font-size:calc\(var\(--sc-height\)\*\.32\)/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("binary controls library loads as a separate section on the current direct-primitives page", async () => {
  const html = await read("../index.html");
  const app = await read("../binary-controls.js");
  assert.ok(html.includes('id="direct-primitives"'));
  assert.ok(html.includes('src="./binary-controls.js"'));
  assert.ok(app.includes('section.dataset.primitiveFamily = "binary-controls"'));
});

test("library defines round and rectangular switches in all four skins", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  for (const shape of ["round", "rect"]) assert.ok(app.includes(shape));
  for (const skin of ["solid", "color-swap", "black-indicator", "white-indicator"]) {
    assert.ok(app.includes(skin));
    assert.ok(css.includes(".is-" + skin));
  }
  assert.ok(app.includes('kind: "switch"'));
  assert.ok(app.includes("SKINS.map"));
});

test("library defines radio, check and X checkbox variants in all four skins", async () => {
  const app = await read("../binary-controls.js");
  for (const control of ['id: "radio"', 'id: "checkbox"', 'id: "x-checkbox"']) assert.ok(app.includes(control));
  assert.ok(app.includes("kind: choice.id"));
});

test("all binary controls inherit the active global eight-tier geometry", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  assert.ok(!app.includes('setAttribute("data-size", "standard")'));
  assert.ok(!app.includes('button.dataset.size = "standard"'));
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(tokens.includes(`:root[data-size="${tier}"]`), "missing global tier " + tier);
  }
  assert.ok(css.includes("height:var(--sc-height)"));
  assert.ok(css.includes("width:var(--sc-height)"));
  assert.ok(css.includes("border-radius:var(--sc-radius)"));
  assert.ok(css.includes("outline:var(--sc-focus)"));
  assert.ok(css.includes("calc(var(--sc-height)*1.72)"));
  assert.ok(css.includes("calc(var(--sc-height)*.833333)"));
  assert.ok(css.includes("calc(var(--sc-height)*.083333)"));
  assert.ok(!css.includes("width:44px"));
  assert.ok(!css.includes("height:44px"));
  assert.ok(!css.includes("transform:scale(.82)"));
  assert.ok(!css.includes("transform:scale(.72)"));
});

test("radio control cycles through the three library x2 motion designs", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('["build", "orbit", "spiral"]'));
  assert.ok(app.includes("requestAnimationFrame"));
  assert.ok(app.includes("getTotalLength"));
  assert.ok(app.includes("dataset.radioMotion"));
  for (const name of ["sc-binary-radio-ring-outer", "sc-binary-radio-ring-inner", "sc-binary-radio-spiral-a", "sc-binary-radio-spiral-b"]) {
    assert.ok(app.includes(name), "missing radio detail " + name);
  }
  assert.ok(css.includes(".sc-binary-radio-motion circle"));
  assert.ok(css.includes("prefers-reduced-motion:reduce"));
});

test("binary controls expose accessible state and per-control interaction", async () => {
  const app = await read("../binary-controls.js");
  assert.ok(app.includes("aria-checked"));
  assert.ok(app.includes("aria-label"));
  assert.ok(app.includes('addEventListener("click"'));
  assert.ok(app.includes('setAttribute("aria-checked"'));
});

test("binary controls retain their complete visual styling in the shared stylesheet", async () => {
  const css = await read("../studio-controls.css");
  for (const selector of [
    ".sc-binary-matrix", ".sc-binary-matrix-row", ".sc-binary-control",
    ".sc-binary-switch", ".sc-binary-switch.is-round", ".sc-binary-switch.is-rect",
    ".sc-binary-choice.is-radio", ".sc-binary-choice.is-checkbox",
    ".sc-binary-radio-rings",
    ".sc-binary-mark path", ".is-solid", ".is-color-swap",
    ".is-black-indicator", ".is-white-indicator",
    "@media(prefers-reduced-motion:reduce)"
  ]) assert.ok(css.includes(selector), "missing binary-control styling: " + selector);
});

test("check and X marks match the library x2 paths and 8px stroke", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('viewBox="0 0 50 50"'));
  assert.ok(app.includes("M 7 26 L 19 39 L 43 11"));
  assert.ok(app.includes("M 10 10 L 40 40") && app.includes("M 40 10 L 10 40"));
  assert.ok(css.includes("stroke-width:var(--sc-binary-mark-stroke)"));
});

test("binary check and radio marks scale proportionally from the active global tier height", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes("--sc-binary-mark-stroke:calc(var(--sc-height)*.181818)"));
  assert.ok(css.includes("--sc-binary-radio-stroke:calc(var(--sc-height)*.068182)"));
  assert.ok(css.includes("stroke-width:var(--sc-binary-mark-stroke)"));
  assert.ok(css.includes("stroke-width:var(--sc-binary-radio-stroke)"));
  assert.ok(css.includes("calc(var(--sc-height)*.056818)"));
  assert.ok(css.includes("calc(var(--sc-height)*.079545)"));
});

test("X checkbox has its own 8px two-stroke draw animation in every skin", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('kind === "x-checkbox"'));
  assert.ok(app.includes('data-mark", "xwide"'));
  assert.ok(css.includes(".sc-binary-choice.is-x-checkbox .sc-binary-mark"));
  assert.ok(css.includes(".sc-binary-choice.is-x-checkbox .sc-binary-mark path"));
  assert.ok(css.includes("stroke-width:var(--sc-binary-mark-stroke)"));
  assert.ok(css.includes("stroke-dasharray:100"));
  assert.ok(css.includes("stroke-dashoffset:100"));
  assert.ok(css.includes(".sc-binary-choice.is-x-checkbox.is-on .sc-binary-mark path"));
  assert.ok(css.includes("transition-delay:90ms"));
});

test("radio build, orbit and spiral modes have explicit visible motion styling", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('const RADIO_MOTIONS = ["build", "orbit", "spiral"]'));
  assert.ok(app.includes('state.activeMotionIndex = state.motionIndex'));
  assert.ok(app.includes("state.motionIndex = (state.motionIndex + 1) % RADIO_MOTIONS.length"));
  assert.ok(app.includes("spiralA.setAttribute(\"stroke-dashoffset\""));
  assert.ok(app.includes("outer.setAttribute(\"stroke-dasharray\""));
  assert.ok(css.includes(".sc-binary-radio-spirals path"));
  assert.ok(css.includes(".sc-binary-radio-rings"));
  assert.ok(css.includes("prefers-reduced-motion:reduce"));
});

test("bar tooltip and side word face match library x2 geometry", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes("width:calc(var(--sc-height)*2.181818)"));
  assert.ok(css.includes("height:calc(var(--sc-height)*.909091)"));
  assert.ok(css.includes("font:1000 calc(var(--sc-font-size)*.736842)/calc(var(--sc-height)*.909091)"));
  assert.ok(css.includes("--sc-tooltip-spout:12px"));
  assert.ok(css.includes("padding:0 calc(var(--sc-stroke)*1.33)"));
  assert.ok(css.includes('justify-content:flex-start'));
});

test("four binary skins use the exact library x2 resting and selected fill pairing", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes("color-mix(in srgb,var(--pair-a,#36e0f6) 38%,white)"));
  assert.ok(css.includes(".sc-binary-switch.is-color-swap.is-on { background:var(--pair-b,#ff7f6b); }"));
  assert.ok(css.includes(".sc-binary-switch.is-color-swap.is-on .sc-binary-switch-handle { background:var(--pair-a,#36e0f6); }"));
  assert.ok(css.includes(".sc-binary-switch.is-black-indicator.is-on,.sc-binary-switch.is-white-indicator.is-on { background:var(--pair-b,#ff7f6b); }"));
  assert.ok(css.includes(".sc-binary-choice.is-black-indicator.is-on,.sc-binary-choice.is-white-indicator.is-on { background:var(--pair-b,#ff7f6b); }"));
});


test("binary-control skin density follows the global tier contract", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-binary-matrix-viewport\s*\{[^}]*overflow-x:\s*hidden/s);
  assert.match(css, /\.sc-binary-skin-headings\s*,\s*\.sc-binary-matrix-row\s*\{[^}]*grid-template-columns:\s*repeat\(4,/s);
  assert.ok(css.includes('.sc-binary-family[data-size="supreme"] .sc-binary-skin-headings,.sc-binary-family[data-size="supreme"] .sc-binary-matrix-row { grid-template-columns:repeat(2,minmax(0,1fr)); }'));
  for (const tier of ["macro", "titanic"]) {
    assert.ok(css.includes('.sc-binary-family[data-size="' + tier + '"] .sc-binary-skin-headings,.sc-binary-family[data-size="' + tier + '"] .sc-binary-matrix-row { grid-template-columns:repeat(1,minmax(0,1fr)); }'), "missing one-column density for " + tier);
  }
  for (const tier of ["micro", "mini", "compact", "medium"]) {
    assert.ok(!css.includes(':root[data-size="' + tier + '"] .sc-binary-matrix-row'), tier + " should inherit the four-column default");
  }
  assert.ok(css.includes('@media(max-width:360px)'));
  assert.ok(css.includes('.sc-binary-family[data-size="standard"] .sc-binary-skin-headings,.sc-binary-family[data-size="standard"] .sc-binary-matrix-row { grid-template-columns:repeat(2,minmax(0,1fr)); }'));
  assert.match(css, /\.sc-binary-matrix-row\s*\{[^}]*min-height:\s*var\(--sc-height\)/s);
});
test("binary controls use one compact matrix with five component headings and four skin headings", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('data-component-headings'));
  assert.ok(app.includes('data-skin-headings'));
  assert.ok(app.includes('data-control-matrix'));
  assert.ok(app.includes('ROUND') && app.includes('RECTANGLE') && app.includes('RADIO') && app.includes('CHECKBOX') && app.includes('X CHECKBOX'));
  assert.ok(!app.includes("caption.textContent = label"));
  assert.ok(!app.includes('label: skin.label'));
  assert.ok(css.includes(".sc-binary-component-headings"));
  assert.ok(css.includes(".sc-binary-skin-headings"));
  assert.ok(css.includes(".sc-binary-matrix"));
  assert.ok(!css.includes(".sc-binary-shape-row + .sc-binary-shape-row"));
  assert.ok(!css.includes(".sc-binary-choice-row + .sc-binary-choice-row"));
  assert.ok(!css.includes(".sc-binary-group + .sc-binary-group"));
});

test("unchecked X checkbox fully hides both stroke paths without endpoint dots", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes("stroke-dasharray:100 100"));
  assert.ok(css.includes("stroke-dashoffset:100"));
  assert.ok(css.includes(".sc-binary-choice.is-x-checkbox:not(.is-on) .sc-binary-mark path"));
});

test("radio animation modes visibly distinguish build rings, counter-orbit arcs and spiral paths", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('state.svg.dataset.motion = motion'));
  assert.ok(app.includes('outer.setAttribute("stroke-dasharray"'));
  assert.ok(app.includes('element.removeAttribute("stroke-dashoffset")'));
  assert.ok(app.includes('spiralA.setAttribute("stroke-dashoffset"'));
  assert.ok(css.includes('.sc-binary-radio-motion[data-motion="build"]'));
  assert.ok(css.includes('.sc-binary-radio-motion[data-motion="orbit"]'));
  assert.ok(css.includes('.sc-binary-radio-motion[data-motion="spiral"]'));
});


test("binary matrix preserves all twenty specimens while global tier density changes only columns", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /SKINS\.map/);
  assert.match(app, /addRow\(matrix/);
  assert.match(css, /\.sc-binary-skin-headings\s*,\s*\.sc-binary-matrix-row\s*\{[^}]*grid-template-columns/s);
  assert.match(css, /\.sc-binary-control\s*\{[^}]*width:var\(--sc-height\)/s);
  assert.match(css, /\.sc-binary-switch\s*\{[^}]*width:var\(--sc-binary-switch-width\)/s);
});

test("binary specimen description reflects global tier inheritance instead of fixed Standard sizing", async () => {
  const app = await read("../binary-controls.js");
  assert.doesNotMatch(app, /Twenty Standard 44px specimens/i);
  assert.match(app, /eight global size tiers/i);
});


test("standalone binary reference exposes all eight tiers and the 4/2/1 density behavior", async () => {
  const html = await read("../reference-html/binary-controls/eight-tier-binary-controls.html");
  const index = await read("../reference-html/README.md");
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(html.includes('value="' + tier + '"'), "missing reference tier " + tier);
  }
  assert.ok(html.includes('repeat(4,minmax(0,1fr))'));
  assert.ok(html.includes('repeat(2,minmax(0,1fr))'));
  assert.ok(html.includes('repeat(1,minmax(0,1fr))'));
  assert.ok(index.includes("./binary-controls/eight-tier-binary-controls.html"));
});


test("binary controls own a live global-tier scope so primitive geometry follows the selected tier", async () => {
  const app = await read("../binary-controls.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /section\.className\s*=\s*"sc-section sc-tier-scope sc-binary-family"/);
  assert.match(app, /section\.dataset\.size\s*=\s*"standard"/);
  assert.match(app, /section\.dataset\.sizeTierScope\s*=\s*"specimen"/);
  assert.match(app, /section\.dataset\.sizeTierPolicy\s*=\s*"largest"/);
  assert.ok(css.includes('.sc-binary-family[data-size="supreme"] .sc-binary-matrix-row'));
  assert.ok(css.includes('.sc-binary-family[data-size="macro"] .sc-binary-matrix-row'));
  assert.ok(css.includes('.sc-binary-family[data-size="titanic"] .sc-binary-matrix-row'));
  assert.ok(!css.includes(':root[data-size="supreme"] .sc-binary-matrix-row'));
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const sliderGeometry = readFileSync(new URL("../slider-geometry.css", import.meta.url), "utf8");
const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const railElements = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");

test("StudioSlider exposes only full split-left, mirrored split-right, and split-left reset designs", () => {
  assert.ok(app.includes('["Slider Split Left", "left"'));
  assert.ok(app.includes('["Slider Split Right", "right"'));
  assert.ok(app.includes('["Slider Split Left Reset", "left-reset"'));
  assert.ok(!app.includes('["Slider Double Split", "double"'));
  assert.ok(!app.includes('["Slider Double Split Reset", "double-reset"'));
  assert.ok(app.includes('if (layout === "right") root.append(readout, track, makeRail("end"))'));
  assert.ok(app.includes('else if (layout === "left-reset") root.append(resetRail, makeRail("start"), track, readout)'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
  assert.ok(app.includes('root.dataset.vtStudioSlider = layout === "left-reset" ? "split-left-reset" : "split-" + layout'));
});

test("slider values snap to min-anchored steps and expose accessible range state", () => {
  for (const contract of ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "sliderchange", "slidercommit", "root.setValue", "root.getValue"]) {
    assert.ok(app.includes(contract), "missing slider contract: " + contract);
  }
  assert.ok(app.includes("Math.round((clamp(safe, min, max) - min) / step)"));
  assert.ok(app.includes("toFixed"));
  assert.ok(app.includes("--sc-slider-pct"));
});

test("slider rails import the canonical chevrons and retain their hold-repeat behavior", () => {
  const canonical = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
  assert.ok(app.includes("window.StudioChevronButtons.createRail"));
  assert.ok(canonical.includes('railClass="sc-word-rail sc-split-rail"'));
  assert.ok(canonical.includes('sc-rail-chevron--stacked sc-side-action'));
  assert.ok(canonical.includes('sc-rail-chevron--full sc-value-arrow'));
  assert.ok(css.includes(".sc-value-arrow,.sc-side-action {"));
  assert.ok(app.includes("button.stopHold=stopHold"));
  assert.ok(app.includes("window.setInterval"));
});

test("slider shell follows Library X2 full-height split-cell geometry", () => {
  assert.ok(css.includes("grid-template-columns:var(--sc-split-rail-track) minmax(0,1fr) var(--sc-split-rail-track)"));
  assert.ok(css.includes("height:var(--sc-height)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("border-radius:var(--sc-radius)"));
  assert.ok(css.includes("background:var(--sc-secondary)"));
  assert.ok(css.includes("overflow:hidden"));
  assert.ok(sliderGeometry.includes('.sc-slider-control[data-layout="left"]'));
  assert.ok(sliderGeometry.includes('.sc-slider-control[data-layout="right"]'));
  assert.ok(css.includes('.sc-slider-control[data-layout="left-reset"]'));
  assert.ok(css.includes('.sc-slider-control[data-layout="right"] > .sc-slider-readout'));
  assert.ok(css.includes('border-right:var(--sc-stroke) solid var(--sc-border)'));
});

test("slider center keeps the Library X2 track thickness and shortens only its length", () => {
  assert.ok(css.includes("--sc-slider-track-height:max(6px,calc(var(--sc-height)*.428571))"));
  assert.ok(css.includes("--sc-slider-track-width:70%"));
  assert.ok(css.includes("width:var(--sc-slider-track-width)"));
  assert.ok(css.includes("max-width:var(--sc-slider-track-width)"));
  assert.ok(css.includes("margin:0 auto"));
  assert.ok(css.includes("padding:0"));
  assert.ok(css.includes("height:var(--sc-slider-track-height)"));
  assert.ok(css.includes("border-radius:var(--sc-slider-radius)"));
});

test("slider progress uses secondary fill on the left and a 50-percent secondary mix on the right", () => {
  assert.ok(css.includes("linear-gradient(to right,var(--sc-secondary) 0 var(--sc-slider-pct),color-mix(in srgb,var(--sc-secondary) 50%,var(--sc-primary)) var(--sc-slider-pct) 100%)"));
  assert.ok(css.includes("box-shadow:inset 0 0 0 var(--sc-slider-track-stroke) var(--sc-border)"));
  assert.ok(css.includes("--sc-slider-track-stroke:var(--sc-stroke)"));
});

test("slider thumb follows the tall rectangular Library X2 dimensions and white fill", () => {
  assert.ok(css.includes("width:var(--sc-slider-thumb-width)"));
  assert.ok(css.includes("height:var(--sc-slider-thumb-height)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("background:#fff"));
  assert.ok(css.includes("border-radius:calc(var(--sc-slider-radius)*.5)"));
  assert.ok(css.includes("--sc-slider-thumb-width:max(7px,calc(var(--sc-rail-size)*.333333 + 2px))"));
  assert.ok(css.includes("--sc-slider-thumb-height:max(12px,calc(var(--sc-height)*.666667 + 4px))"));
  assert.ok(!css.includes("transform:translateY(calc(var(--sc-stroke)*-1))"));
  assert.ok(css.includes("margin-top:calc((var(--sc-slider-track-height) - var(--sc-slider-thumb-height))/2)"));
});

test("slider center field stays fully primary while the unfilled range uses a 50-percent secondary mix", () => {
  const trackRule = css.match(/\.sc-slider-track \{[\s\S]*?\n\}/)?.[0] ?? "";
  assert.ok(trackRule.includes("background:var(--sc-primary)"));
  assert.ok(!css.includes(".sc-slider-control:focus-within .sc-slider-track"));
  assert.ok(css.includes("color-mix(in srgb,var(--sc-secondary) 50%,var(--sc-primary)) var(--sc-slider-pct) 100%"));
});

test("slider value readout uses complete global tier typography and its dedicated wide Element geometry", () => {
  const readout = css.match(/\.sc-slider-control > \.sc-slider-readout,\s*\.sc-fillbar-control > \.sc-slider-readout\s*\{([^}]*)\}/)?.[1] ?? "";
  for (const declaration of [
    "font-size:var(--sc-font-size)",
    "font-weight:var(--sc-weight)",
    "line-height:var(--sc-line)",
    "letter-spacing:var(--sc-tracking)",
    "text-transform:var(--sc-case)",
    "-webkit-text-stroke:var(--sc-text-stroke) currentColor"
  ]) assert.ok(readout.includes(declaration), "missing global readout typography: " + declaration);
  assert.ok(css.includes(".sc-slider-control > .sc-slider-readout,\n.sc-fillbar-control > .sc-slider-readout"));
  assert.ok(!readout.includes("*.72"));
  assert.ok(!readout.includes("-.055em"));
  assert.ok(app.includes('readout.dataset.studioElement = "slider-value-readout"'));
  assert.ok(app.includes('readout.dataset.geometryException = "wide-readout-1-75"'));
  assert.ok(css.includes("color:color-mix(in srgb,#fff var(--sc-number-default-white-mix),var(--sc-secondary))"));
  assert.ok(css.includes("color:var(--sc-number-active-color)"));
  assert.ok(css.includes("-webkit-text-stroke-color:var(--sc-number-active-stroke)"));
});

test("reset uses the ViewTube reset icon and remains visually transparent", () => {
  assert.ok(railElements.includes('className="vt-studio-side-counter__reset sc-rail-element sc-rail-element--reset"'));
  assert.ok(railElements.includes('class="vt-studio-side-counter__reset-icon sc-rail-element__reset-icon"'));
  assert.ok(railElements.includes('"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"'));
  assert.ok(railElements.includes('"M21 3v5h-5"'));
  assert.ok(railElements.includes('"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"'));
  assert.ok(railElements.includes('"M8 16H3v5"'));
  const railRule = css.match(/\.sc-slider-control\[data-layout="left-reset"\] > \.sc-slider-reset-rail\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(railRule, /background:transparent/);
  assert.match(railCss, /\.sc-rail-element--reset\s*\{\s*background:transparent;\s*\}/);
});

test("slider remains keyboard-accessible, disabled-safe and reduced-motion aware", () => {
  assert.ok(css.includes(".sc-slider-range:focus-visible"));
  assert.ok(css.includes(".sc-slider-range:disabled"));
  assert.ok(css.includes("prefers-reduced-motion"));
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(tokens.includes("--sc-" + tier + "-height"), "missing global tier height: " + tier);
  }
});

test("slider script is loaded after the base application script", () => {
  assert.ok(html.indexOf("./app.js") < html.indexOf("./slider-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-controls.js"></script>'));
  assert.ok(html.indexOf("./slider-controls.js") < html.indexOf("./slider-input-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-input-controls.js"></script>'));
});

test("slider module parses as valid JavaScript", () => {
  const path = fileURLToPath(new URL("../slider-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

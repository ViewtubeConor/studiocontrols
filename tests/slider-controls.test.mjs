import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const app = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("StudioSliderInput composes the reset, divided-chevron rail, track and editable value cell", () => {
  const input = readFileSync(new URL("../slider-input-controls.js", import.meta.url), "utf8");
  assert.ok(input.includes('heading.textContent = "Slider Input · Reset + Divided Chevrons"'));
  assert.ok(input.includes('layout: "left-reset", resetValue: initialReset'));
  assert.ok(input.includes('id: "studio-slider-input-standard"') || input.includes("createStudioSlider({"));
  assert.ok(app.includes('else if (layout === "left-reset") root.append(resetRail, makeRail("start"), track, readout)'));
  assert.ok(app.includes('if (layout === "right") root.append(readout, track, makeRail("end"))'));
  assert.ok(app.includes('else root.append(makeRail("start"), track, readout)'));
});
test("slider values snap to min-anchored steps and expose accessible range state", () => {
  for (const contract of ["aria-valuemin", "aria-valuemax", "aria-valuenow", "aria-valuetext", "sliderchange", "slidercommit", "root.setValue", "root.getValue"]) {
    assert.ok(app.includes(contract), "missing slider contract: " + contract);
  }
  assert.ok(app.includes("Math.round((clamp(safe, min, max) - min) / step)"));
  assert.ok(app.includes("toFixed"));
  assert.ok(app.includes("--sc-slider-pct"));
});

test("slider rails reuse the shared counter chevrons with the lighter secondary glyph color", () => {
  assert.ok(app.includes('rail.className = "sc-word-rail sc-split-rail"'));
  assert.ok(css.includes(".sc-value-arrow,.sc-side-action {"));
  assert.ok(css.includes("color:color-mix(in srgb,#fff 50%,var(--sc-secondary))"));
  assert.ok(app.includes('button.className = "sc-side-action"'));
  assert.ok(app.includes('makeButton("increment", "up", "Increase value")'));
  assert.ok(app.includes('makeButton("decrement", "down", "Decrease value")'));
  assert.ok(app.includes("button.stopHold = stopHold"));
  assert.ok(app.includes("window.setInterval"));
});

test("slider shell follows Library X2 full-height split-cell geometry", () => {
  assert.ok(css.includes("grid-template-columns:var(--sc-height) minmax(0,1fr) var(--sc-height)"));
  assert.ok(css.includes("height:var(--sc-height)"));
  assert.ok(css.includes("border:var(--sc-stroke) solid var(--sc-border)"));
  assert.ok(css.includes("border-radius:var(--sc-radius)"));
  assert.ok(css.includes("background:var(--sc-secondary)"));
  assert.ok(css.includes("overflow:hidden"));
  assert.ok(css.includes('.sc-slider-control[data-layout="left"]'));
  assert.ok(css.includes('.sc-slider-control[data-layout="right"]'));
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

test("slider readout retains the Library X2 value cell typography and focus state", () => {
  assert.ok(css.includes("font-size:calc(var(--sc-font-size)*.72)"));
  assert.ok(css.includes("font-weight:var(--sc-font-weight)"));
  assert.ok(css.includes("line-height:inherit"));
  assert.ok(css.includes("letter-spacing:-.055em"));
  assert.ok(css.includes("color:color-mix(in srgb,#fff var(--sc-number-default-white-mix),var(--sc-secondary))"));
  assert.ok(css.includes("color:var(--sc-number-active-color)"));
  assert.ok(css.includes("-webkit-text-stroke-color:var(--sc-number-active-stroke)"));
});

test("reset uses the ViewTube reset icon and remains visually transparent", () => {
  assert.ok(app.includes('resetButton.className = "vt-studio-side-counter__reset"'));
  assert.ok(app.includes('class="vt-studio-side-counter__reset-icon"'));
  assert.ok(app.includes('d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"'));
  assert.ok(app.includes('d="M21 3v5h-5"'));
  assert.ok(app.includes('d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"'));
  assert.ok(app.includes('d="M8 16H3v5"'));
  const railRule = css.match(/\.sc-slider-control\[data-layout="left-reset"\] > \.sc-slider-reset-rail\s*\{([^}]*)\}/)?.[1] ?? "";
  const buttonRule = css.match(/\.sc-slider-control\[data-layout="left-reset"\] \.vt-studio-side-counter__reset\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(railRule, /background:transparent/);
  assert.match(buttonRule, /background:transparent/);
});

test("slider remains keyboard-accessible, disabled-safe and reduced-motion aware", () => {
  assert.ok(css.includes(".sc-slider-range:focus-visible"));
  assert.ok(css.includes(".sc-slider-range:disabled"));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(tokens.includes("--sc-supreme-height") && tokens.includes("--sc-standard-height"));
});

test("slider factories load before the app renderer mounts StudioSliderInput", () => {
  assert.ok(html.indexOf("./slider-controls.js") < html.indexOf("./slider-input-controls.js"));
  assert.ok(html.indexOf("./slider-input-controls.js") < html.indexOf("./app.js"));
  assert.ok(html.includes('<script defer src="./slider-controls.js"></script>'));
  assert.ok(html.indexOf("./slider-controls.js") < html.indexOf("./slider-input-controls.js"));
  assert.ok(html.includes('<script defer src="./slider-input-controls.js"></script>'));
});

test("slider module parses as valid JavaScript", () => {
  const path = fileURLToPath(new URL("../slider-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

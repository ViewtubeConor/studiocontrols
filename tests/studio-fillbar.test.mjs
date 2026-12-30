import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../studio-fillbar.js", import.meta.url), "utf8");
const slider = readFileSync(new URL("../slider-controls.js", import.meta.url), "utf8");
const sliderGeometry = readFileSync(new URL("../slider-geometry.css", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-fillbar.css", import.meta.url), "utf8");
const sharedCss = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("StudioFillBar styles and renderer load before library grouping", () => {
  assert.ok(html.includes("./studio-fillbar.css"));
  assert.ok(html.indexOf("./slider-geometry.css") < html.indexOf("./studio-fillbar.css"));
  assert.ok(html.indexOf("./studio-fillbar.js") < html.indexOf("./library-groups.js"));
});

test("library mounts StudioFillBar before taking the one-time subgroup inventory", () => {
  assert.match(groups, /window\.StudioFillBar\?\.mount\?\.\(\)/);
});

test("StudioFillBar is registered exactly once under Buttons", () => {
  const buttons = groups.match(/id: "buttons",[\s\S]*?\n    },/)?.[0] || "";
  assert.ok(buttons.includes('[data-primitive="StudioFillBar"]'));
  assert.equal((groups.match(/\[data-primitive="StudioFillBar"\]/g) || []).length, 1);
});

test("one StudioFillBar family exposes five split layouts and one Download action", () => {
  for (const variant of [
    "standard",
    "double-split",
    "reverse-double-split",
    "split-left",
    "split-right",
    "download"
  ]) {
    assert.ok(script.includes('"'+variant+'"'), "missing variant " + variant);
  }
  assert.match(script, /setAttribute\("data-primitive",\s*"StudioFillBar"\)/);
  assert.match(script, /data-fillbar-variant/);
});

test("static previews start at 50 percent and expose accessible progress values", () => {
  assert.match(script, /DEFAULT_PROGRESS\s*=\s*50/);
  assert.match(script, /role="progressbar"/);
  assert.match(script, /aria-valuenow/);
  assert.match(script, /data-fillbar-progress/);
});

test("clicking a fill bar animates from empty to full over three seconds", () => {
  assert.match(script, /DURATION_MS\s*=\s*3000/);
  assert.match(script, /requestAnimationFrame/);
  assert.match(script, /addEventListener\("click"/);
});

test("Download action displays its pending label over the progress fill", () => {
  assert.match(script, /DOWNLOADING…/);
  assert.match(script, /DOWNLOADED/);
  assert.match(script, /data-fillbar-download/);
  assert.match(script, /data-fillbar-label/);
});

test("progress fill is distinct from the empty track and download label is vertically centered", () => {
  assert.match(css, /\.sc-fillbar-control > \.sc-fillbar-track[^{]*\{[^}]*background:\s*#fff/s);
  assert.match(css, /\.sc-fillbar-progress[^{]*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-fillbar-progress[^{]*\{[^}]*width:\s*50%/s);
  assert.match(css, /transition:\s*width\s+3000ms/);
  assert.doesNotMatch(css, /\.sc-fillbar-(?:track|progress)[^}]*border-(?:left|right):/s);
  assert.match(css, /\.sc-fillbar-label[^{]*\{[^}]*align-items:\s*center/s);
  assert.doesNotMatch(css, /\.sc-fillbar-control\[data-fillbar-variant="download"\] \.sc-fillbar-label\s*\{[^}]*transform:/s);
});

test("StudioFillBar renderer parses as browser JavaScript", () => {
  const result = spawnSync(process.execPath, ["--check", new URL("../studio-fillbar.js", import.meta.url).pathname], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr);
});

test("StudioFillBar stylesheet has balanced rule blocks", () => {
  assert.equal((css.match(/\{/g) || []).length, (css.match(/\}/g) || []).length);
});

test("mount hydrates an existing heading-only StudioFillBar specimen instead of skipping it", () => {
  const mount = script.slice(script.indexOf("function mount()"), script.indexOf("globalThis.StudioFillBar"));
  assert.match(mount, /let section\s*=\s*host\.querySelector\(/);
  assert.match(mount, /if\s*\(!section\)\s*\{/);
  assert.match(mount, /stage\.append\(createControl\(variant\)\)/);
  assert.doesNotMatch(mount, /if\s*\(!host\s*\|\|\s*host\.querySelector\(/);
});

test("Fill Bar previews use shared visible specimen foundations", () => {
  for (const [hook, base] of [
    ["sc-fillbar-specimen-card", "sc-card-base"],
    ["sc-fillbar-specimen-label", "sc-label-base"],
    ["sc-fillbar-stage", "sc-stage-base"]
  ]) {
    assert.ok(script.includes('class="' + base + " " + hook + '"'));
    assert.ok(sharedCss.includes("." + base + " {"));
  }
  assert.match(sharedCss, /\.sc-card-base[^}]*padding:\s*10px/s);
  assert.match(sharedCss, /\.sc-label-base[^}]*margin-bottom:\s*10px/s);
  assert.match(sharedCss, /\.sc-stage-base[^}]*min-height:\s*var\(--sc-height\)/s);
  assert.doesNotMatch(css, /\.sc-(?:card|label|stage)-base/);
});

test("FillBar value split reuses the Slider Split Left and Right factories", () => {
  assert.match(slider, /function createSliderValueSplit\s*\(/);
  assert.match(slider, /function createSliderValueRail\s*\(/);
  assert.match(slider, /function createSliderValueReadout\s*\(/);
  assert.match(slider, /createValueSplit:\s*createSliderValueSplit/);
  assert.match(script, /window\.StudioSlider\.createValueSplit\(/);
  assert.match(script, /data-layout.*left|layout:\s*"left"/s);
  assert.match(script, /data-layout.*right|layout:\s*"right"/s);
  assert.match(slider, /readout\.className = "sc-slider-readout"/);
  assert.match(slider, /StudioChevronButtons\.createRail\(/);
  assert.match(slider, /sliderRail:\s*true/);
  assert.doesNotMatch(script, /sc-fillbar-value-rail/);
});

test("FillBar split-left and split-right use the slider geometry contract", () => {
  assert.match(script, /className\s*=\s*"sc-control sc-fillbar-control"\s*\+\s*\(isSliderSplit\s*\?\s*" sc-slider-control"/);
  assert.match(script, /dataset\.layout\s*=\s*variant\.sliderLayout/);
  assert.match(css, /\.sc-fillbar-control\.sc-slider-control/);\n  assert.match(css, /\.sc-fillbar-control\\.sc-slider-control\\[data-layout="right"\\] > \\.sc-fillbar-track[^}]*background:\\s*#fff/s);
  assert.match(sliderGeometry, /\.sc-slider-control\[data-layout="left"\]/);
  assert.match(sliderGeometry, /\.sc-slider-control\[data-layout="right"\]/);
  assert.doesNotMatch(css, /\.sc-fillbar-value-rail/);
});

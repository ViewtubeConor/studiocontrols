import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const script = readFileSync(new URL("../studio-fillbar.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-fillbar.css", import.meta.url), "utf8");
const sharedCss = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const geometryCss = readFileSync(new URL("../slider-geometry.css", import.meta.url), "utf8");
const f = script;
const c = css;

test("StudioFillBar styles and renderer load before library grouping", () => {
  assert.ok(html.includes("./studio-fillbar.css"));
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
  assert.match(css, /\.sc-fillbar-track[^{]*\{[^}]*background:\s*color-mix\(in srgb,\s*var\(--sc-primary\)\s+15%,\s*#fff\)/s);
  assert.match(css, /\.sc-fillbar-progress[^{]*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-fillbar-progress[^{]*\{[^}]*width:\s*50%/s);
  assert.match(css, /transition:\s*width\s+3000ms/);
  assert.doesNotMatch(css, /\.sc-fillbar-(?:track|progress)[^}]*border-(?:left|right):/s);
  assert.match(css, /\.sc-fillbar-label[^{]*\{[^}]*align-items:\s*center/s);
  assert.doesNotMatch(css, /\.sc-fillbar-control\[data-fillbar-variant="download"\] \.sc-fillbar-label\s*\{[^}]*transform:/s);
});


test("Standard inline-value variant overlays a left-aligned number and colors each bar region for contrast", () => {
  assert.match(script, /id:\s*"standard-inline-value"[^}]*inlineValue:\s*true/);
  assert.match(script, /data-fillbar-value-region="filled"/);
  assert.match(script, /data-fillbar-value-region="empty"/);
  assert.match(script, /querySelectorAll\("\[data-fillbar-value\]"\)/);
  assert.match(script, /--sc-fillbar-value-progress/);
  assert.match(css, /\.sc-fillbar-inline-value[^}]*text-align:\s*left/s);
  assert.match(css, /data-fillbar-value-region="filled"[^}]*color:\s*color-mix\(in srgb,\s*var\(--sc-primary\)\s+15%,\s*#fff\)/s);
  assert.match(css, /data-fillbar-value-region="empty"[^}]*color:\s*var\(--sc-primary\)/s);
  assert.match(css, /clip-path:\s*inset\(0\s+calc\(100%\s*-\s*var\(--sc-fillbar-value-progress\)\)\s+0\s+0\)/);
  assert.match(css, /clip-path:\s*inset\(0\s+0\s+0\s+var\(--sc-fillbar-value-progress\)\)/);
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

test("Fill Bar previews use unboxed labels and full-width stages", () => {
  assert.ok(script.includes('class="sc-label-base sc-fillbar-specimen-label"'));
  assert.ok(script.includes('class="sc-stage-base sc-fillbar-stage"'));
  assert.doesNotMatch(script, /sc-card-base/);
  assert.match(css, /\.sc-fillbar-specimen-card\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.sc-fillbar-specimen-card\s*\{[^}]*background:\s*transparent/s);
  assert.match(css, /\.sc-fillbar-stage\s*\{[^}]*width:\s*100%/s);
});

test("Fill Bar value rails reuse the Slider numeric readout Element contract", () => {
  assert.match(script, /document\.createElement\(["']output["']\)/);
  assert.match(script, /className\s*=\s*["']sc-slider-readout sc-fillbar-value-rail["']/);
  assert.match(script, /dataset\.studioElement\s*=\s*["']slider-value-readout["']/);
  assert.match(script, /dataset\.geometryException\s*=\s*["']wide-readout-1-75["']/);
  assert.doesNotMatch(script, /sc-number-face sc-fillbar-value-rail/);
});

test("Fill Bar split columns use Slider split-track and wide-readout geometry", () => {
  assert.match(geometryCss, /--sc-slider-readout-width:\s*calc\(var\(--sc-height\)\s*\*\s*1\.75\)/);
  assert.match(geometryCss, /grid-template-columns:\s*var\(--sc-split-rail-track\)\s+minmax\(0,1fr\)\s+var\(--sc-slider-readout-width\)/);
  assert.match(geometryCss, /grid-template-columns:\s*var\(--sc-slider-readout-width\)\s+minmax\(0,1fr\)\s+var\(--sc-split-rail-track\)/);
  assert.match(geometryCss, /grid-template-columns:\s*var\(--sc-split-rail-track\)\s+minmax\(0,1fr\)/);
  assert.match(geometryCss, /grid-template-columns:\s*minmax\(0,1fr\)\s+var\(--sc-split-rail-track\)/);
});

test("Fill Bar specimens do not render individual bordered cards", () => {
  assert.match(script, /class="sc-fillbar-specimen-card"/);
  assert.doesNotMatch(script, /class="sc-card-base sc-fillbar-specimen-card"/);
  assert.match(css, /\.sc-fillbar-specimen-card\s*\{[^}]*border:\s*0/s);
  assert.match(css, /\.sc-fillbar-specimen-card\s*\{[^}]*background:\s*transparent/s);
});

test("Fill Bar controls inherit the global size tier instead of pinning Standard", () => {
  assert.doesNotMatch(script, /dataset\.size\s*=\s*["']standard["']/);
});


test("Fill Bar numeric readouts show plain 0-100 values and track the animated progress", () => {
  assert.match(f, /function valueRail\(side, value = DEFAULT_PROGRESS\)/);
  assert.match(f, /readout\.textContent\s*=\s*String\(value\)/);
  assert.match(f, /value\.textContent\s*=\s*String\(progress\)/);
  assert.match(f, /aria-valuenow/);
  assert.doesNotMatch(f, /value\.textContent\s*=\s*["'`]\d+%/);
});

test("Fill Bar rails remain secondary while the bar uses primary with a 15 percent empty tint", () => {
  assert.match(c, /\.sc-fillbar-control\s*>\s*\.sc-rail[^}]*background:\s*var\(--sc-secondary\)/s);
  assert.match(c, /\.sc-fillbar-control\s*>\s*\.sc-slider-readout[^}]*background:\s*var\(--sc-secondary\)/s);
  assert.match(c, /\.sc-fillbar-track[^}]*background:\s*color-mix\(in srgb,\s*var\(--sc-primary\)\s+15%,\s*#fff\)/s);
  assert.match(c, /\.sc-fillbar-progress[^}]*background:\s*var\(--sc-primary\)/s);
});

test("Download arrow cycles high, middle and low only while the progress bar is filling", () => {
  assert.match(f, /data-fillbar-arrow/);
  assert.match(f, /dataset\.animating\s*=\s*"true"/);
  assert.match(railCss, /@keyframes\s+sc-download-arrow-cycle[\s\S]*translateY\(-3px\)[\s\S]*translateY\(0\)[\s\S]*translateY\(3px\)/);
  assert.match(railCss, /\.sc-fillbar-control\[data-animating="true"\] \[data-fillbar-arrow\][^}]*animation:sc-download-arrow-cycle 3s linear infinite/s);
  assert.match(railCss, /prefers-reduced-motion:\s*reduce[\s\S]*sc-fillbar-control\[data-animating="true"\] \[data-fillbar-arrow\]/);
});


test("Fill Bar consumes global Focus Mode outline and halo tokens", () => {
  assert.match(css, /:root\[data-focus-mode\]\s+\.sc-fillbar-control:is\(:focus,:focus-visible,:focus-within,\[data-vt-interaction-focus="true"\]\)\s*\{[^}]*outline:\s*var\(--sc-focus-outline\)[^}]*outline-offset:\s*var\(--sc-focus-offset\)[^}]*box-shadow:\s*var\(--sc-focus-halo\)/s);
});

test("Fill Bar split rails stay secondary even when the button is selected", () => {
  assert.match(css, /\.sc-fillbar-control\.sc-button\[data-vt-studio-button="true"\]\[data-selected="true"\]\s*>\s*\.sc-rail\s*\{[^}]*background:\s*var\(--sc-secondary\)/s);
  assert.match(css, /\.sc-fillbar-control\.sc-button\[data-vt-studio-button="true"\]\[data-selected="true"\]\s*>\s*\.sc-slider-readout\s*\{[^}]*background:\s*var\(--sc-secondary\)/s);
});

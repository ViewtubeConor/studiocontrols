import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("canonical rail chevron tokens live on :root and scale from --sc-height", async () => {
  const tokens = await read("tokens.css");
  assert.match(tokens, /--sc-rail-chevron-ratio:\s*0\.82/);
  assert.match(tokens, /--sc-rail-chevron-stacked-ratio:\s*0\.41/);
  assert.match(tokens, /--sc-rail-chevron-stroke:\s*2\.5/);
  assert.match(tokens, /--sc-rail-chevron-stacked-stroke:\s*calc\(var\(--sc-rail-chevron-stroke\) \* var\(--sc-rail-chevron-ratio\) \/ var\(--sc-rail-chevron-stacked-ratio\)\)/);
  assert.match(tokens, /--sc-rail-glyph-size:\s*calc\(var\(--sc-height\) \* var\(--sc-rail-chevron-ratio\)\)/);
  assert.match(tokens, /--sc-rail-glyph-size-stacked:\s*calc\(var\(--sc-height\) \* var\(--sc-rail-chevron-stacked-ratio\)\)/);
  assert.match(tokens, /--sc-rail-icon-color:\s*#000/);
  assert.match(tokens, /--sc-rail-bg:\s*var\(--sc-secondary\)/);
  assert.match(tokens, /--sc-rail-disabled-foreground:\s*color-mix\(in srgb, #fff 50%, var\(--sc-secondary\) 50%\)/);
  assert.match(tokens, /--sc-square-icon-size:\s*var\(--sc-height\)/);
});

test("one chevronSvg factory owns every directional glyph and disclosure rail", async () => {
  const source = await read("studio-rail-elements.js");
  const app = await read("app.js");
  const legend = await read("legend-multi.js");
  assert.match(source, /function chevronSvg\(/);
  assert.match(source, /function disclosureRailMarkup\(/);
  assert.match(source, /m15 18-6-6 6-6/);
  assert.match(source, /m9 18 6-6-6-6/);
  assert.match(source, /m18 15-6-6-6 6/);
  assert.match(source, /m6 9 6 6 6-6/);
  assert.match(source, /viewBox="0 0 24 24"/);
  assert.match(source, /pointerdown/);
  assert.match(source, /220/);
  assert.match(source, /createResetButton[\s\S]*--sc-icon-stroke/);
  assert.match(source, /createIconButton/);
  assert.match(app, /disclosureRailMarkup/);
  assert.match(legend, /disclosureRailMarkup/);
  assert.doesNotMatch(legend, /const CHEVRON_RAIL = '<span class="sc-rail sc-split-rail"/);
  assert.match(source, /sc-rail-chevron--stacked/);
  assert.match(source, /sc-rail-chevron--full/);
});

test("unified rail stylesheet owns chevron geometry, motion, and disabled color without !important", async () => {
  const css = await read("studio-rail-elements.css");
  assert.doesNotMatch(css, /!important/);
  assert.match(css, /aspect-ratio:\s*1\s*\/\s*1/);
  assert.match(css, /background:\s*var\(--sc-rail-bg\)/);
  assert.match(css, /color:\s*var\(--sc-rail-icon-color\)/);
  assert.match(css, /place-items:\s*center/);
  assert.match(css, /var\(--sc-rail-glyph-size\)/);
  assert.match(css, /var\(--sc-rail-glyph-size-stacked\)/);
  assert.match(css, /stroke-width:\s*var\(--sc-rail-chevron-stroke\)/);
  assert.match(css, /stroke-width:\s*var\(--sc-rail-chevron-stacked-stroke\)/);
  assert.match(css, /--sc-icon-stroke/);
  assert.match(css, /opacity:\s*1/);
  assert.match(css, /var\(--sc-rail-disabled-foreground\)/);
  assert.match(css, /scale\(1\.24\)|scale:1\.24|1\.24/);
  assert.match(css, /180ms cubic-bezier\(\.2,\.8,\.2,1\)/);
  assert.match(css, /1\.15s/);
  assert.match(css, /1\.1/);
  assert.match(css, /rotate\(180deg\)|rotate:180deg/);
  assert.match(css, /150ms ease/);
  assert.match(css, /translate:0 2px|translateY\(2px\)|0 2px/);
  assert.doesNotMatch(css, /translateY\(calc\(var\(--sc-height\)/);
  assert.doesNotMatch(css, /scale\(\.96\)|scale:\.96/);
});

test("consumer stylesheets stop overriding the shared chevron and square-icon contract", async () => {
  const css = await read("studio-controls.css");
  const rail = await read("studio-rail-elements.css");
  const groups = await read("library-groups.css");
  const spectrum = await read("spectrum-tag-dropdowns.css");
  const ai = await read("ai-components.css");
  const slider = await read("slider-controls.js");
  const app = await read("app.js");

  assert.doesNotMatch(css, /\.sc-value-arrow svg \{/);
  assert.doesNotMatch(css, /\.sc-side-action svg \{/);
  assert.doesNotMatch(css, /\.sc-rail \.sc-icon \{[^}]*translateY/s);
  assert.doesNotMatch(css, /\.sc-inner-section-rail > \.sc-icon \{[^}]*stroke-width:\s*var\(--sc-icon-stroke\)/s);
  assert.doesNotMatch(css, /--sc-chevron-size:17px/);
  assert.doesNotMatch(css, /--sc-chevron-stroke:1\.55px/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\) \{\s*\*,\*::before,\*::after \{\s*scroll-behavior:auto;\s*transition:none;\s*animation:none;\s*\}/);
  assert.match(rail, /\.sc-square-icon-button/);
  assert.match(rail, /var\(--sc-square-icon-size\)/);
  assert.match(groups, /var\(--sc-rail-glyph-size\)/);
  assert.match(spectrum, /var\(--sc-rail-glyph-size\)/);
  assert.match(spectrum, /var\(--sc-rail-chevron-stroke\)/);
  assert.match(ai, /var\(--sc-rail-glyph-size\)/);
  assert.match(ai, /var\(--sc-rail-chevron-stroke\)/);
  assert.doesNotMatch(slider, /dataset\.size = "standard"/);
  assert.doesNotMatch(slider, /size:"standard"/);
  const squareStart = app.indexOf("const StudioSquareIconButton =");
  const squareEnd = app.indexOf("const StudioSquareIconButtons =", squareStart);
  assert.doesNotMatch(app.slice(squareStart, squareEnd), /data-size="standard"/);
});

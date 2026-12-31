import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("text input subgroup includes editable badge variants for all four split configurations", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioTextInput =");
  const end = app.indexOf("/* Shared DOM form", start);
  const family = app.slice(start, end);

  assert.match(family, /data-variant-group="editable-badge"/);
  assert.match(app, /const SPLITS = \["none", "left", "right", "double"\]/);
  assert.match(family, /SPLITS\.map\(\(split\)/);
  assert.match(family, /data-split="\$\{split\}"/);
  assert.match(family, /editableBadgeInputField/);
  assert.match(app, /data-editable-badge-input/);
  assert.match(app, /aria-label="STUDIO UI"/);
});

test("editable badge input is left aligned and uses global primary fill with black resting text", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-editable-badge-input[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-editable-badge-input[^}]*color:\s*#000/s);
  assert.match(css, /\.sc-editable-badge-input[^}]*text-align:\s*left/s);
  assert.match(css, /\.sc-editable-badge-input:hover[^}]*background:\s*var\(--sc-field-rest\)/s);
  assert.match(css, /\.sc-editable-badge-input:focus[^}]*background:\s*var\(--sc-field-focus\)/s);
});

test("editable badge input returns to badge state on Enter and blur", async () => {
  const app = await read("../app.js");
  assert.match(app, /data-editable-badge-input/);
  assert.match(app, /event\.key\s*===\s*"Enter"/);
  assert.match(app, /field\.blur\(\)/);
  assert.match(app, /focusin/);
  assert.match(app, /focusout/);
});


test("glossy door reveal inherits canonical Studio tier geometry and icon metrics", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = css.indexOf("/* Glossy-to-editable badge door.");
  const end = css.indexOf("/* Four reversible glossy progress", start);
  const doorStyles = css.slice(start, end);
  const startMarkup = app.indexOf("const StudioGlossyEditableInput");
  const endMarkup = app.indexOf("const StudioTextInput", startMarkup);
  const doorMarkup = app.slice(startMarkup, endMarkup);

  assert.match(doorMarkup, /sc-control sc-split-shell sc-split-control/);
  assert.doesNotMatch(doorMarkup, /data-size="standard"/);
  assert.doesNotMatch(doorStyles, /border:\s*2px solid #000/);
  assert.doesNotMatch(doorStyles, /border-right:\s*2px solid/);
  assert.doesNotMatch(doorStyles, /border-radius:\s*7px/);
  assert.doesNotMatch(doorStyles, /width:\s*17px/);
  assert.match(doorStyles, /var\(--sc-stroke\)/);
  assert.match(doorMarkup, /innerRail\("search","start"\)/);
  assert.doesNotMatch(doorStyles, /--sc-icon-size\s*:/);
  assert.doesNotMatch(doorStyles, /background:\s*var\(--sc-field-rest\)/);
  assert.doesNotMatch(doorStyles, /outline:\s*0/);
});

test("glossy door has a still pre-open beat, LED cue, slower travel and smoke variant", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = css.indexOf("/* Glossy-to-editable badge door.");
  const end = css.indexOf("/* Four reversible glossy progress", start);
  const doorStyles = css.slice(start, end);

  assert.match(app, /door\("smoke", "smoke"/);
  assert.match(app, /data-glass-input-led/);
  assert.match(app, /data-glass-input-smoke/);
  assert.match(doorStyles, /--sc-glass-door-duration:\s*760ms/);
  assert.match(doorStyles, /--sc-glass-door-delay:\s*220ms/);
  assert.match(doorStyles, /sc-door-led-preflash/);
  assert.match(doorStyles, /sc-door-smoke-rise/);
  assert.match(doorStyles, /prefers-reduced-motion:\s*reduce/);
});



test("glossy door uses compact mobile copy and slides behind the persistent start rail", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = css.indexOf("/* Glossy-to-editable badge door.");
  const end = css.indexOf("/* Four reversible glossy progress", start);
  const doorStyles = css.slice(start, end);
  const markupStart = app.indexOf("const StudioGlossyEditableInput");
  const markupEnd = app.indexOf("const StudioTextInput", markupStart);
  const markup = app.slice(markupStart, markupEnd);

  assert.ok(markup.includes('data-text-base="EDIT"'));
  assert.ok(markup.includes(">EDIT</span>"));
  assert.ok(!markup.includes("EDITABLE BADGE"));
  assert.ok(doorStyles.includes(".sc-glass-input-cover {"));
  assert.ok(doorStyles.includes("z-index:1;"));
  assert.ok(doorStyles.includes(".sc-glass-input-underlay {"));
  assert.ok(doorStyles.includes("z-index:0;"));
  assert.ok(doorStyles.includes("translateX(calc(-100% + var(--sc-glass-door-edge)))"));
  assert.ok(doorStyles.includes(".sc-glass-input-cover::after"));
  assert.ok(doorStyles.includes(".sc-glass-input-shell > .sc-rail[data-rail=\"start\"]"));
});

test("glossy door has a centered physical LED and varied outlined smoke puffs", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const start = css.indexOf("/* Glossy-to-editable badge door.");
  const end = css.indexOf("/* Four reversible glossy progress", start);
  const doorStyles = css.slice(start, end);
  assert.ok(doorStyles.includes("left:50%;"));
  assert.ok(doorStyles.includes("radial-gradient(circle at 32% 26%"));
  assert.ok(doorStyles.includes("sc-door-smoke-rise"));
  assert.ok(doorStyles.includes("animation-duration:1500ms;"));
  assert.ok(doorStyles.includes("border:var(--sc-stroke) solid #171717;"));
  assert.ok(doorStyles.includes(".puff-f"));
  assert.ok(doorStyles.includes("prefers-reduced-motion:reduce"));
  assert.ok(app.includes('class="sc-glass-input-smoke-puff'));
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("text input subgroup includes editable badge variants for all four split configurations", async () => {
  const app = await read("../app.js");
  // Evaluate the markup helpers from app.js (everything before the DOM-only
  // primitive section) and render the real StudioTextInput family.
  const start = app.indexOf("const SPLITS =");
  const end = app.indexOf("/* Shared DOM form", start);
  const source = app.slice(start, end);
  const sandboxWindow = {
    StudioRailElements: {
      iconRailMarkup: ({ iconMarkup, side, extra = "" }) =>
        `<span class="sc-rail-element sc-rail-element--icon" data-rail-side="${side}" ${extra}>${iconMarkup}</span>`,
      disclosureRailMarkup: ({ side, extra = "" }) =>
        `<span class="sc-rail-element sc-rail-element--disclosure" data-rail-side="${side}" ${extra}></span>`
    }
  };
  const render = new Function("window", `${source}\nreturn StudioTextInput;`);
  const StudioTextInput = render(sandboxWindow);
  const html = StudioTextInput("probe");

  const groupStart = html.indexOf('data-variant-group="editable-badge"');
  assert.notEqual(groupStart, -1, "missing editable badge variant group");
  const rows = html.slice(groupStart).split('class="sc-input-row"').slice(1);
  assert.equal(rows.length, 4, "expected one editable badge row per split");

  const expected = [
    ["none", false, false],
    ["left", true, false],
    ["right", false, true],
    ["double", true, true]
  ];
  rows.forEach((row, i) => {
    const [split, hasStart, hasEnd] = expected[i];
    assert.ok(row.includes(`data-split="${split}"`), `missing editable badge split: ${split}`);
    assert.equal((row.match(/data-editable-badge-input/g) || []).length, 1, `expected one editable input for ${split}`);
    assert.ok(row.includes('aria-label="STUDIO UI"'), `missing accessible label for ${split}`);
    assert.equal(row.includes('data-rail-side="start"'), hasStart, `start rail mismatch for ${split}`);
    assert.equal(row.includes('data-rail-side="end"'), hasEnd, `end rail mismatch for ${split}`);
  });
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

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");
const rule = (css, selector) => {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(escaped + "\\s*\\{([^}]*)\\}"));
  assert.ok(match, `missing CSS rule: ${selector}`);
  return match[1];
};

test("pressed-in groups use the same column layout and shared row geometry as segmented controls", async () => {
  const [pressed, segmented, icon, tokens] = await Promise.all([
    read("../studio-pressed-group.css"),
    read("../studio-controls.css"),
    read("../studio-pressed-icon-group.css"),
    read("../tokens.css")
  ]);

  const segmentedShell = rule(segmented, ".sc-segmented-group.sc-control");
  const segmentedRows = rule(segmented, ".sc-segment-rows");
  const segmentedRow = rule(segmented, ".sc-segmented-row");
  const segmentedFollowingRow = rule(segmented, ".sc-segmented-row + .sc-segmented-row");
  const pressedShell = rule(pressed, ".sc-pressed-group");
  const pressedRow = rule(pressed, ".sc-pressed-row");
  const pressedFollowingRow = rule(pressed, ".sc-pressed-row+.sc-pressed-row");

  // Match the actual donor layout contract, not just its row-height values.
  assert.match(segmentedShell, /display:\s*flex/);
  assert.match(segmentedShell, /flex-direction:\s*column/);
  assert.match(segmentedRows, /display:\s*flex/);
  assert.match(segmentedRows, /flex-direction:\s*column/);
  assert.match(segmentedRow, /box-sizing:\s*border-box/);
  assert.match(segmentedRow, /display:\s*flex/);
  assert.match(segmentedRow, /height:\s*var\(--sc-rail-size\)/);
  assert.match(segmentedFollowingRow, /height:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
  assert.match(segmentedFollowingRow, /border-top:\s*var\(--sc-stroke\)/);

  assert.match(pressedShell, /box-sizing:\s*border-box/);
  assert.match(pressedShell, /display:\s*flex/);
  assert.match(pressedShell, /flex-direction:\s*column/);
  assert.match(pressedShell, /align-items:\s*stretch/);
  assert.match(pressedShell, /height:\s*auto/);
  assert.match(pressedShell, /min-height:\s*var\(--sc-height\)/);
  assert.match(pressedRow, /box-sizing:\s*border-box/);
  assert.match(pressedRow, /display:\s*flex/);
  assert.match(pressedRow, /flex:\s*0\s+0\s+auto/);
  assert.match(pressedRow, /height:\s*var\(--sc-rail-size\)/);
  assert.match(pressedFollowingRow, /height:\s*calc\(var\(--sc-rail-size\)\s*\+\s*var\(--sc-stroke\)\)/);
  assert.match(pressedFollowingRow, /border-top:\s*var\(--sc-stroke\)/);

  assert.match(icon, /\.sc-pressed-icon-row\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\)/s);
  assert.match(icon, /\.sc-pressed-icon-row\[aria-checked="true"\]\s+\.sc-pressed-icon-section\s*\{[^}]*color:\s*var\(--sc-primary\)/s,
    "selected split-left icon section must use the global Primary color");
  assert.match(icon, /\.sc-pressed-icon-section\s+\.sc-icon\s*\{[^}]*stroke:\s*currentColor/s,
    "SVG icon must inherit the selected section's Primary color");

  assert.match(tokens, /--sc-rail-size:\s*calc\(var\(--sc-height\) - \(var\(--sc-stroke\) \* 2\)\)/);
  for (const tier of ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"]) {
    assert.match(tokens, new RegExp("--sc-" + tier + "-height\\s*:"));
    assert.match(tokens, new RegExp("--sc-" + tier + "-stroke\\s*:"));
  }
});

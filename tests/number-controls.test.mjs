import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("number controls provide arrow, left/right side, double-side and labeled compositions", async () => {
  const js = await read("../number-controls.js");
  for (const name of ["Arrow Number Counter", "Left Side Number Counter", "Right Side Number Counter", "Double Side Number Counter", "Labeled Double Side Number Counter"]) {
    assert.ok(js.includes(name), "missing " + name);
  }
  assert.ok(js.includes("function createNumberControl("));
  assert.ok(js.includes('layout:"arrow"') && js.includes('layout:"side"'));
  assert.ok(js.includes('arrowSide:"left"') && js.includes('arrowSide:"right"') && js.includes('arrowSide:"double"'));
  assert.ok(js.includes("numberchange"));
});

test("numeric counter values clamp to bounds and honor step, precision and disabled states", async () => {
  const js = await read("../number-controls.js");
  for (const contract of ["DEFAULT_MIN = 0", "DEFAULT_MAX = 99", "DEFAULT_STEP = 1", "precision", "Math.max(min, Math.min(max", "aria-valuemin", "aria-valuemax", "aria-valuenow", "setValue", "disabled"]) {
    assert.ok(js.includes(contract), "missing numeric contract: " + contract);
  }
  const canonical = await read("../studio-rail-elements.js");
  assert.ok(canonical.includes('left:"Previous"') && canonical.includes('right:"Next"'));
  assert.ok(js.includes("HOLD_DELAY_MS = 350") && js.includes("REPEAT_INTERVAL_MS = 100"));
  assert.ok(js.includes("didRepeat") && js.includes("event.detail>0"));
  for (const event of ["pointerup","pointerleave","pointercancel","lostpointercapture"]) assert.ok(js.includes('"'+event+'"'));
});

test("double-side number controls compose independent counters with divider and appearance variants", async () => {
  const js = await read("../number-controls.js");
  const css = await read("../studio-controls.css");
  assert.ok(js.includes('variant !== "v2"'));
  assert.ok(js.includes("rightAppearance"));
  assert.ok(css.includes(".sc-double-number-counter"));
  assert.ok(css.includes(".sc-number-control"));
  assert.ok(css.includes(".sc-number-face"));
  assert.ok(css.includes(".sc-number-rail"));
  assert.ok(css.includes("grid-template-columns:minmax(112px,180px) minmax(0,1fr)"));
  assert.ok(css.includes(".sc-number-grid > :not(.sc-toggle-label)"));
});

test("number controls inherit all five global tiers, shared focus, rail geometry and reduced motion", async () => {
  const js = await read("../number-controls.js");
  const css = await read("../studio-controls.css");
  const tokens = await read("../tokens.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) assert.ok(tokens.includes("--sc-" + tier + "-height"));
  const railCss = await read("../studio-rail-elements.css");
  for (const rule of ["--sc-split-rail-track", "500ms ease-out", "prefers-reduced-motion"]) assert.ok(css.includes(rule));
  for (const rule of ["sc-rail-chevron-pop", "sc-rail-chevron-hold"]) assert.ok(railCss.includes(rule));
  assert.ok(js.includes("focusHoldMs") && js.includes("vtInteractionFocus"));
});

test("number controls script is loaded after the shared word-toggle implementation and parses", async () => {
  const path = fileURLToPath(new URL("../number-controls.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  const html = await read("../index.html");
  assert.ok(html.indexOf('<script defer src="./word-toggles.js"></script>') < html.indexOf('<script defer src="./number-controls.js"></script>'));
});


test("counter click handlers share repeat state safely and side arrows follow numeric direction", async () => {
  const js = await read("../number-controls.js");
  const canonical = await read("../studio-rail-elements.js");
  assert.ok(js.includes("window.StudioChevronButtons.createRail"), "counters must use the canonical rail factory");
  assert.ok(js.includes("didRepeat"), "counter hold-repeat must suppress the synthetic click");
  assert.ok(canonical.includes("const DELTAS = Object.freeze({ left:-1, down:-1, right:1, up:1 });"), "horizontal and vertical chevrons must preserve direction semantics");
  assert.ok(!js.includes("if (didRepeat && event.detail > 0)"), "rail must not read an out-of-scope repeat variable");
});

test("left, right and arrow number values use the same absolute center alignment", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-number-face\s*\{[^}]*position:\s*absolute/s);
  assert.match(css, /\.sc-number-face\s*\{[^}]*inset:\s*0/s);
  assert.match(css, /\.sc-number-face\s*\{[^}]*pointer-events:\s*none/s);
  assert.match(css, /\.sc-number-rail\s*\{[^}]*z-index:\s*1/s);
});


test("all number-counter chevrons inherit the canonical black arrow-button color", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes(".sc-value-arrow,.sc-side-action {") && css.includes("color:#000"));
});

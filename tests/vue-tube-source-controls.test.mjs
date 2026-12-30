import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const js = readFileSync(new URL("vue-tube-source-controls.js", root), "utf8");
const css = readFileSync(new URL("vue-tube-source-controls.css", root), "utf8");
const html = readFileSync(new URL("index.html", root), "utf8");
const readme = readFileSync(new URL("README.md", root), "utf8");
const docs = readFileSync(new URL("docs/vue-tube-source-controls.md", root), "utf8");

test("VueTube source controls are loaded after the shared Studio icon and primitive renderer", () => {
  assert.ok(html.indexOf("./app.js") >= 0);
  assert.ok(html.indexOf("./app.js") < html.indexOf("./vue-tube-source-controls.js"));
  assert.ok(html.includes("./vue-tube-source-controls.css"));
});

test("the active SplitAccordion source is ported and the retired SplitRailAccordion is not restored", () => {
  assert.ok(js.includes("sc-split-accordion"));
  for (const key of ["ArrowRight", "ArrowLeft", "Home", "End", "ResizeObserver", "prefers-reduced-motion", "planTrain", "trainWidthsAt", "easeTrainInverse"]) assert.ok(js.includes(key));
  assert.ok(docs.includes("StudioSplitAccordion"));
  assert.ok(docs.includes("retired StudioSplitRailAccordion"));
});

test("the accordion uses shared rail geometry and avoids hardcoded legacy five-tier dimensions", () => {
  for (const token of ["var(--sc-rail-size)", "var(--sc-stroke)", "var(--sc-height)"]) assert.ok(css.includes(token));
  assert.doesNotMatch(css, /data-size="(?:supreme|standard|compact|mini|micro)"/);
});

test("the checkbox card keeps native semantics and the source two-tier child relationship", () => {
  assert.ok(js.includes('type="checkbox"'));
  assert.ok(js.includes("lowerTier"));
  assert.ok(js.includes("input.dataset.size = lowerTier(tier)"));
  assert.ok(css.includes("color-mix(in srgb,var(--sc-primary) 10%,#fff)"));
  assert.ok(css.includes("color-mix(in srgb,var(--sc-primary) 25%,#fff)"));
  assert.ok(css.includes(".sc-checkbox-card__input:focus-visible"));
});

test("the resource split button retains icon rail, two-line copy, metadata and selected state", () => {
  for (const token of ["sc-resource-split-button__category", "sc-resource-split-button__title", "sc-resource-split-button__badges", "COMPLETED", "aria-pressed"]) assert.ok(js.includes(token));
  assert.ok(css.includes("var(--sc-rail-size)"));
  assert.ok(css.includes("var(--sc-primary)"));
  assert.ok(css.includes("var(--sc-secondary)"));
});

test("the three controls are assigned to their primary inventory groups", () => {
  for (const group of ['"Modules"', '"Switches and Toggles"', '"Buttons"']) assert.ok(js.includes(group));
  assert.ok(readme.includes("VueTube source controls"));
  assert.ok(docs.includes("## Included controls"));
});

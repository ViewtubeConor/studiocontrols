import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const railSource = await readFile(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railStyles = await readFile(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const appSource = await readFile(new URL("../app.js", import.meta.url), "utf8");
const libraryGroups = await readFile(new URL("../library-groups.js", import.meta.url), "utf8");

test("Rail Elements gallery exposes standalone left and right double-chevron actions", () => {
  assert.match(railSource, /\["left",\s*"right"\]\.forEach\(direction => \{/);
  assert.match(railSource, /"double-chevron-" \+ direction \+ "-rail-action"/);
  assert.match(railSource, /createDoubleChevronRail\(\{\s*direction,/);
  assert.match(railSource, /createDoubleChevronButton\(\{/);
  assert.match(railSource, /label: firstLast \+ " page"/);
});

test("double-chevron actions share canonical chevron rail button and glyph styling", () => {
  assert.match(railStyles, /\.sc-rail-element--double-chevron,\s*\.sc-rail-chevron\s*\{/);
  assert.match(railStyles, /\.sc-double-chevron__glyph,\s*\.sc-rail-chevron--full > svg/);
  assert.match(railStyles, /\.sc-rail-element--double-chevron:active:not\(:disabled\) > svg/);
  assert.doesNotMatch(railStyles, /\.sc-rail-element--double-chevron:active:not\(:disabled\) \{ background:var\(--sc-secondary\); \}/);
});

test("both double-chevron buttons are mounted in the visible Rail Elements specimen", () => {
  assert.match(appSource, /data-chevron-square="double-left"/);
  assert.match(appSource, /data-chevron-square="double-right"/);
  assert.match(appSource, /orientation\.startsWith\("double-"\)/);
  assert.match(appSource, /createDoubleChevronRail\(\{/);
  assert.match(appSource, /railElements\.querySelectorAll\("\[data-chevron-square\]"\)/);
});

test("Rail Elements remains the third specimen in the Elements library group", () => {
  const elementsGroup = libraryGroups.slice(
    libraryGroups.indexOf('id: "elements"'),
    libraryGroups.indexOf('id: "overlays-feedback"')
  );
  const railIndex = elementsGroup.indexOf('[data-primitive="StudioRailElements"]');
  const reusableIndex = elementsGroup.indexOf('[data-primitive="StudioReusableElements"]');
  const labelIndex = elementsGroup.indexOf('[data-primitive="StudioFieldLabel"]');
  assert.ok(labelIndex >= 0 && reusableIndex > labelIndex && railIndex > reusableIndex);
  assert.match(railSource, /section\.dataset\.subgroup = "03"/);
  assert.match(railSource, /section\.dataset\.subgroupTitle = "Rail Elements"/);
});

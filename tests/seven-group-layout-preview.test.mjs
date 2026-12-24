import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(new URL("../prototypes/seven-group-library-layout-preview.html", import.meta.url), "utf8");

test("preview contains the seven agreed groups in order", () => {
  const ids = [...html.matchAll(/<details class="library-group" id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(ids, ["buttons", "text-fields", "modules", "controls", "dropdowns", "tags-badges", "compositions"]);
});

test("all 26 specimen families are collapsible Standard inner sections", () => {
  assert.equal((html.match(/<details class="library-subgroup" data-size="standard"/g) || []).length, 26);
});

test("the page and group shells use full width and fixed Supreme/Standard sizes", () => {
  assert.match(html, /\.sc-page\s*\{[^}]*width:100%[^}]*max-width:none/s);
  assert.match(html, /\.library-group\s*\{[^}]*--sc-height:var\(--sc-supreme-height\)/s);
  assert.match(html, /\.library-subgroup\s*\{[^}]*--sc-height:var\(--sc-standard-height\)/s);
});

test("the preview records the production upload and component-grid event boundary", () => {
  assert.match(html, /upload-frame delegated interactions must remain attached to <code>#direct-primitives<\/code>/);
  assert.match(html, /<code>#component-grid<\/code> must remain outside that event host/);
});

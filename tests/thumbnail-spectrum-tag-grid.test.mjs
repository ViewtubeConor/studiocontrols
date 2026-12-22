import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const dropdownCss = readFileSync(new URL("../spectrum-tag-dropdowns.css", import.meta.url), "utf8");

test("thumbnail module asset tags reuse the exact Add Spectrum Tags matrix layout", () => {
  assert.match(app, /class="sc-thumbnail-asset-tags sc-tagdd-matrix"/);
  assert.match(
    dropdownCss,
    /\.sc-tagdd-matrix\s*\{[^}]*display:\s*flex;[^}]*flex-wrap:\s*wrap;[^}]*gap:\s*4px;[^}]*padding:\s*2px;/
  );
  assert.match(
    dropdownCss,
    /\.sc-tagdd-matrix\s*>\s*\.vt-studio-spectrum-tag\s*\{[^}]*flex:\s*1 1 auto;[^}]*justify-content:\s*center;[^}]*text-align:\s*center;/
  );
});

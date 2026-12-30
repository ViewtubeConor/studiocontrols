import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

test("toggle tooltip bubble uses compact horizontal and vertical padding", () => {
  const css = fs.readFileSync(new URL("../overlays-feedback.css", import.meta.url), "utf8");
  const bubble = css.match(/\.sc-overlay-tooltip__bubble\s*\{([^}]*)\}/)?.[1] || "";
  assert.match(bubble, /padding:\s*calc\(var\(--sco-stroke\)\*\.35\)\s+calc\(var\(--sco-stroke\)\*1\)\s*;/);
});

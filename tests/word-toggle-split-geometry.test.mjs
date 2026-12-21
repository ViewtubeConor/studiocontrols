import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

const declaration = (source, selector, property) => {
  const escaped = selector.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
  const match = source.match(new RegExp(escaped + "\\s*\\{([^}]*)\\}"));
  assert.ok(match, "missing rule: " + selector);
  const value = match[1].match(new RegExp("(?:^|;)\\s*" + property + "\\s*:\\s*([^;]+)"));
  assert.ok(value, "missing " + property + " in " + selector);
  return value[1].trim();
};

test("word-toggle rails share the canonical border-aware split track token", () => {
  assert.match(tokens, /--sc-split-rail-track:\\s*calc\\(var\\(--sc-rail-size\\)\\s*\\+\\s*var\\(--sc-stroke\\)\\)/);
  assert.equal((tokens.match(/--sc-split-rail-track\\s*:/g) || []).length, 1);
  assert.doesNotMatch(css, /\\.sc-split-shell\\s*\\{[^}]*--sc-split-rail-track\\s*:/s);

  for (const [layout, side] of [
    ["arrow", "left"],
    ["arrow", "right"],
    ["arrow", "double"],
    ["side", "left"],
    ["side", "right"]
  ]) {
    const selector = '.sc-word-control[data-layout="' + layout + '"]' +
      (layout === "arrow" ? '[data-arrow-side="' + side + '"]' : (side === "left" ? '[data-arrow-side="left"]' : ""));
    assert.match(declaration(css, selector, "grid-template-columns"), /var\\(--sc-split-rail-track\\)/,
      layout + " " + side + " must use the shared split rail track");
    assert.doesNotMatch(declaration(css, selector, "grid-template-columns"), /var\\(--sc-rail-size\\)/);
  }

  const rail = declaration(css, ".sc-word-rail", "width");
  assert.equal(rail, "var(--sc-split-rail-track)");
  assert.equal(declaration(css, ".sc-word-rail", "min-width"), "var(--sc-split-rail-track)");
  assert.equal(declaration(css, ".sc-word-rail", "max-width"), "var(--sc-split-rail-track)");
});

test("arrow and up/down rail dividers retain the global tier stroke", () => {
  assert.equal(declaration(css, '.sc-word-rail[data-rail="start"]', "border-right"), "var(--sc-stroke) solid #000");
  assert.equal(declaration(css, '.sc-word-rail[data-rail="end"]', "border-left"), "var(--sc-stroke) solid #000");
  assert.match(css, /\\.sc-word-rail\\s*>\\s*\\.sc-side-action:first-child\\s*\\{[^}]*border-bottom:\\s*var\\(--sc-stroke\\) solid #000/s);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

const declaration = (source, selector, property) => {
  const selectorStart = source.indexOf(selector);
  assert.notEqual(selectorStart, -1, "missing rule: " + selector);
  const open = source.indexOf("{", selectorStart);
  const close = source.indexOf("}", open);
  assert.ok(open > selectorStart && close > open, "invalid rule block: " + selector);
  const value = source.slice(open + 1, close).match(new RegExp("(?:^|;)\\s*" + property + "\\s*:\\s*([^;]+)"));
  assert.ok(value, "missing " + property + " in " + selector);
  return value[1].trim();
};

test("word-toggle rails share the canonical border-aware split track token", () => {
  assert.ok(tokens.includes("--sc-split-rail-track: calc(var(--sc-rail-size) + var(--sc-stroke))"));
  assert.equal(tokens.split("--sc-split-rail-track:").length - 1, 1);
  assert.ok(!css.includes("--sc-split-rail-track:calc(var(--sc-rail-size) + var(--sc-stroke))"),
    "the shared track must not be redefined locally by a component");

  const variants = [
    [':is(.sc-word-control,.sc-number-control)[data-layout="arrow"][data-arrow-side="left"]', "left arrow"],
    [':is(.sc-word-control,.sc-number-control)[data-layout="arrow"][data-arrow-side="right"]', "right arrow"],
    [':is(.sc-word-control,.sc-number-control)[data-layout="arrow"][data-arrow-side="double"]', "double arrow"],
    [':is(.sc-word-control,.sc-number-control)[data-layout="side"]', "right side toggle"],
    [':is(.sc-word-control,.sc-number-control)[data-layout="side"][data-arrow-side="left"]', "left side toggle"]
  ];
  for (const [selector, label] of variants) {
    const columns = declaration(css, selector, "grid-template-columns");
    assert.ok(columns.includes("var(--sc-split-rail-track)"), label + " must use the shared split rail track");
    assert.ok(!columns.includes("var(--sc-rail-size)"), label + " must not use the narrower inner-height token");
  }

  assert.equal(declaration(css, ".sc-word-rail", "width"), "var(--sc-split-rail-track)");
  assert.equal(declaration(css, ".sc-word-rail", "min-width"), "var(--sc-split-rail-track)");
  assert.equal(declaration(css, ".sc-word-rail", "max-width"), "var(--sc-split-rail-track)");
});

test("arrow and up/down rail dividers retain the global tier stroke", () => {
  assert.equal(declaration(css, '.sc-word-rail[data-rail="start"]', "border-right"), "var(--sc-stroke) solid #000");
  assert.equal(declaration(css, '.sc-word-rail[data-rail="end"]', "border-left"), "var(--sc-stroke) solid #000");
  const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
  assert.match(css + railCss, /\.sc-chevron-button-rail\[data-orientation="vertical"\]::after/);
  assert.doesNotMatch(css, /\.sc-word-rail\s*>\s*\.sc-side-action:first-child\s*\{[^}]*border-bottom/);
  assert.match(css + railCss, /\.sc-chevron-button-rail\[data-orientation="single"\]::after\s*\{\s*display:\s*none;?/);
});

test("up/down action icons have one authoritative sizing rule with no later override", async () => {
  const { readFileSync } = await import("node:fs");
  const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
  assert.equal(css.split(".sc-side-action svg {").length - 1, 0, "side-action SVG sizing must not live on the stacked action class");
  assert.match(railCss, /\.sc-rail-chevron--stacked > svg/);
  assert.match(railCss, /width:var\(--sc-rail-glyph-size-stacked\)/);
  assert.match(railCss, /stroke-width:var\(--sc-rail-chevron-stacked-stroke\)/);
});

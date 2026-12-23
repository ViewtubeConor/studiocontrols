import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("horizontal Word Toggle family exposes five canonical tiers and four skins", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  for (const tier of ["supreme", "standard", "compact", "mini", "micro"]) assert.ok(script.includes(tier));
  for (const skin of ["solid", "color-swap", "black-indicator", "white-indicator"]) assert.ok(script.includes(skin));
  assert.ok(script.includes("StudioWordToggle"));
  assert.ok(css.includes(".sc-word-toggle"));
  assert.ok(css.includes("prefers-reduced-motion"));
});

test("Vertical Word Toggle family exposes five tiers and four documented variants", async () => {
  const script = await read("../word-toggle-controls.js");
  const css = await read("../word-toggle-controls.css");
  for (const variant of ["primary-secondary", "black-fill", "primary-white-handle", "white-fill"]) assert.ok(script.includes(variant));
  assert.ok(script.includes("StudioVerticalWordToggle"));
  assert.ok(css.includes(".sc-vertical-word-toggle"));
  assert.ok(css.includes("height:auto"));
});

test("both word-toggle families mount independently without replacing legacy value toggles", async () => {
  const script = await read("../word-toggle-controls.js");
  const html = await read("../index.html");
  const legacy = await read("../word-toggles.js");
  assert.ok(script.includes("data-primitive-family"));
  assert.ok(script.includes("horizontal-word-toggle-family"));
  assert.ok(script.includes("vertical-word-toggle-family"));
  assert.ok(html.includes("./word-toggle-controls.css"));
  assert.ok(html.includes("./word-toggle-controls.js"));
  assert.ok(legacy.includes("Left Side Toggle"));
  assert.ok(legacy.includes("Bar Toggle"));
});

test("toggle controls expose independent state, keyboard activation and reduced-motion behavior", async () => {
  const script = await read("../word-toggle-controls.js");
  assert.ok(script.includes("aria-pressed"));
  assert.ok(script.includes("onValueChange"));
  assert.ok(script.includes("keydown"));
  assert.ok(script.includes("prefers-reduced-motion"));
  assert.ok(script.includes("ResizeObserver"));
});

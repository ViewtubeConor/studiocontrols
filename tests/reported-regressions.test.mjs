import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const legendRuntime = readFileSync(new URL("../legend-multi.js", import.meta.url), "utf8");

test("collapsing module headers use the shared right chevron rail for none and split-left", () => {
  const start = app.indexOf("const StudioCollapsingTopSplitModule");
  const end = app.indexOf("\n};", start) + 3;
  const factory = app.slice(start, end);
  assert.match(factory, /rail\("chevron",\s*"end",\s*'data-chevron-rail="true"'\)/);
  assert.match(factory, /data-end-rail="true"/);
  assert.doesNotMatch(factory, /sc-disclosure/);
});

test("none and split-left collapsing headers use shared shell geometry with an end rail", () => {
  assert.match(css, /\.sc-split-shell\[data-split="none"\]\[data-end-rail="true"\]\s*\{[^}]*grid-template-columns:\s*minmax\(0,1fr\)\s+var\(--sc-split-rail-track\)/s);
  assert.match(css, /\.sc-split-shell\[data-split="left"\]\[data-end-rail="true"\]\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\)\s+minmax\(0,1fr\)\s+var\(--sc-split-rail-track\)/s);
});

test("dropdown triggers do not hide their right chevron in none or split-left layouts", () => {
  assert.doesNotMatch(css, /\.sc-dropdown-trigger\[data-split="none"\][^}]*display:\s*none/);
  assert.doesNotMatch(css, /\.sc-dropdown-trigger\[data-split="left"\][^}]*display:\s*none/);
  assert.match(app, /const right = rail\("chevron",\s*"end",\s*'data-chevron-rail="true"'\)/);
});

test("Legend Multi dropdown keeps its right chevron visible in its none layout", () => {
  const start = legendRuntime.indexOf("const CHEVRON_RAIL =");
  const end = legendRuntime.indexOf("\n", start);
  const chevronRail = legendRuntime.slice(start, end);
  assert.match(chevronRail, /data-rail="end"[^>]*data-chevron-rail="true"/);
  assert.match(legendRuntime, /\$\{CHEVRON_RAIL\}/);
  assert.doesNotMatch(css, /\.sc-dropdown-trigger\[data-split="none"\][^}]*display:\s*none/);
});

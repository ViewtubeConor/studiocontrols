import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");

test("square icon button exposes four independent visual skins", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const variant of ["v1", "v2", "v3", "v4"]) assert.ok(app.includes('variant:"' + variant + '"'));
  assert.ok(css.includes('.sc-square-icon-button[data-icon-variant="v2"] { background:var(--pair-b); color:#000; }'));
  assert.ok(css.includes('.sc-square-icon-button[data-icon-variant="v4"] { background:#000; color:var(--pair-a); }'));
});

test("square icon button glyphs inherit global ninety-percent tier sizing and stroke", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes(".sc-square-icon-button .sc-icon {"));
  assert.ok(css.includes("width:min(var(--sc-icon-size, var(--sc-font-size)),90%);"));
  assert.ok(css.includes("height:min(var(--sc-icon-size, var(--sc-font-size)),90%);"));
  assert.ok(css.includes(".sc-square-icon-stage .sc-icon { width:min(var(--sc-icon-size, var(--sc-font-size)),90%); height:min(var(--sc-icon-size, var(--sc-font-size)),90%); }"));
  assert.ok(css.includes("stroke-width:var(--sc-icon-stroke);"));
});

test("heart, bell, refresh, like, and download-check specimens expose activation feedback and counters", async () => {
  const app = await read("../app.js");
  for (const preset of ["heart", "bell", "refresh", "like", "download-check"]) assert.ok(app.includes('preset:"' + preset + '"'));
  for (const effect of ["heart-pop", "bell-ring", "refresh", "like", "download-success"]) assert.ok(app.includes('effect:"' + effect + '"'));
  for (const marker of ["data-vt-square-badge", "data-vt-square-tooltip", "data-vt-square-alert-dot", "data-vt-square-icon-current"]) assert.ok(app.includes(marker));
});

test("square icon animations are activation-triggered, keep outer geometry fixed, and respect reduced motion", async () => {
  const css = await read("../studio-controls.css");
  assert.ok(css.includes('.sc-square-icon-button[data-pop="true"]'));
  for (const keyframe of ["sc-square-heart-fill", "sc-square-ripple", "sc-square-bell-ring", "sc-square-like-pop", "sc-square-refresh-spin", "sc-square-pop"]) assert.ok(css.includes("@keyframes " + keyframe));
  assert.ok(css.includes("prefers-reduced-motion"));
  assert.ok(css.includes("aspect-ratio:1 / 1"));
});

test("activation increments live counters and download success is a separate confirmed state", async () => {
  const app = await read("../app.js");
  assert.ok(app.includes("counter:true"));
  assert.ok(app.includes("counter.textContent = String(Number(counter.textContent) + 1)"));
  assert.ok(app.includes("studioButton.dataset.success = String(success)"));
  assert.ok(app.includes('aria-live="polite"'));
});

test("square icon counter badges are corner-centered circles with tier-matched strokes", async () => {
  const css = await read("../studio-controls.css");
  const start = css.indexOf(".sc-square-badge {");
  const end = css.indexOf("}", start);
  const badge = css.slice(start, end + 1);
  assert.ok(badge.includes("top:0"));
  assert.ok(badge.includes("right:0"));
  assert.ok(badge.includes("transform:translate(50%,-50%)"));
  assert.ok(badge.includes("width:var(--sc-square-badge-size)"));
  assert.ok(badge.includes("height:var(--sc-square-badge-size)"));
  assert.ok(badge.includes("aspect-ratio:1 / 1"));
  assert.ok(badge.includes("border:var(--sc-stroke) solid"));
  assert.doesNotMatch(badge, /min-width:18px|height:18px|padding:0 4px|border:2px/);
});

test("square icon like feedback animates badge contents without moving the anchored counter", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.ok(app.includes('class="sc-square-badge" data-vt-square-badge'));
  assert.ok(css.includes('.sc-square-icon-button[data-icon-effect="like"][data-pop="true"] [data-vt-square-badge] .sc-square-badge-content { animation:sc-square-like-pop'));
  assert.doesNotMatch(css, /\[data-vt-square-badge\]\s*\{[^}]*animation:sc-square-like-pop/);
});


test("square icon effects specimen is explicitly registered in the Buttons library group", async () => {
  const registry = await read("../library-groups.js");
  const buttons = registry.slice(registry.indexOf('id: "buttons"'), registry.indexOf('id: "text-fields"'));
  assert.ok(buttons.includes('[data-primitive="StudioSquareIconButton"]'));
  assert.ok(buttons.includes('[data-primitive="StudioSquareIconButtonEffects"]'));
});

test("every square icon button opts into the active composition size tier", async () => {
  const app = await read("../app.js");
  const start = app.indexOf("const StudioSquareIconButton =");
  const end = app.indexOf("const StudioSquareIconButtons =", start);
  const component = app.slice(start, end);
  assert.match(component, /data-size="standard"/);
  assert.match(component, /data-vt-studio-square-icon-button="true"/);
  assert.match(app, /document\.querySelectorAll\("\[data-size\]"\)/);
  assert.match(app, /node\.dataset\.size = node\.dataset\.fixedSize \|\| \(node\.dataset\.sizeTierOffset !== undefined \? resolveElementTier\(inheritedTier, node\.dataset\.sizeTierOffset\) : inheritedTier\)/);
});

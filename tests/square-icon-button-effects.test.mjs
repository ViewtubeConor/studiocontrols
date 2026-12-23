import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("square icon button exposes four independent visual skins", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const variant of ["v1", "v2", "v3", "v4"]) assert.match(app, new RegExp('data-icon-variant="'+variant+'"'));
  assert.match(css, /\.sc-square-icon-button\[data-icon-variant="v2"\][^{]*\{[^}]*background:var\(--pair-b\)/s);
  assert.match(css, /\.sc-square-icon-button\[data-icon-variant="v4"\][^{]*\{[^}]*background:#000/s);
});

test("heart, bell, refresh, like, and download-check specimens expose activation feedback and counters", async () => {
  const app = await read("../app.js");
  for (const preset of ["heart", "bell", "refresh", "like", "download-check"]) assert.match(app, new RegExp('data-icon-preset="'+preset+'"'));
  for (const effect of ["heart-pop", "bell-ring", "refresh", "like", "download-success"]) assert.match(app, new RegExp('data-icon-effect="'+effect+'"'));
  assert.match(app, /data-vt-square-badge/);
  assert.match(app, /data-vt-square-tooltip/);
  assert.match(app, /data-vt-square-alert-dot/);
  assert.match(app, /data-vt-square-icon-current/);
});

test("square icon animations are activation-triggered, keep outer geometry fixed, and respect reduced motion", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-square-icon-button\[data-pop="true"\]/);
  for (const keyframe of ["sc-square-heart-fill", "sc-square-ripple", "sc-square-bell-ring", "sc-square-like-pop", "sc-square-refresh-spin", "sc-square-pop"]) {
    assert.match(css, new RegExp('@keyframes '+keyframe));
  }
  assert.match(css, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.sc-square-icon-button/);
  assert.match(css, /\.sc-square-icon-button[^{}]*aspect-ratio:1 \/ 1/);
});

test("activation increments live counters and download success is a separate confirmed state", async () => {
  const app = await read("../app.js");
  assert.match(app, /data-counter-enabled="true"/);
  assert.match(app, /counter\.textContent = String\(Number\(counter\.textContent\) \+ 1\)/);
  assert.match(app, /studioButton\.dataset\.success = String\(success\)/);
  assert.match(app, /aria-live="polite"/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("square icon button exposes four independent visual skins", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  for (const variant of ["v1", "v2", "v3", "v4"]) assert.match(app, new RegExp(`variant:"${variant}"`));
  assert.match(css, /\\.sc-square-icon-button\\[data-icon-variant="v2"\\][^{]*\\{[^}]*background:var\\(--pair-b\\)/s);
  assert.match(css, /\\.sc-square-icon-button\\[data-icon-variant="v4"\\][^{]*\\{[^}]*background:#000/s);
});

test("square icon button glyphs inherit the global 90-percent tier sizing used by split rails", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\\.sc-square-icon-button \\.sc-icon \\{[^}]*width:min\\(var\\(--sc-font-size\\),90%\\)[^}]*height:min\\(var\\(--sc-font-size\\),90%\\)/s);
  assert.match(css, /\\.sc-square-icon-stage \\.sc-icon \\{[^}]*width:min\\(var\\(--sc-font-size\\),90%\\)[^}]*height:min\\(var\\(--sc-font-size\\),90%\\)/s);
  assert.doesNotMatch(css, /\\.sc-square-icon-(?:button|stage) \\.sc-icon \\{[^}]*68%/s);
  assert.match(css, /\\.sc-split-shell > \\.sc-rail > svg \\{[^}]*width:min\\(var\\(--sc-font-size\\),90%\\)[^}]*height:min\\(var\\(--sc-font-size\\),90%\\)/s);
});

test("heart, bell, refresh, like, and download-check specimens expose activation feedback and counters", async () => {
  const app = await read("../app.js");
  for (const preset of ["heart", "bell", "refresh", "like", "download-check"]) assert.match(app, new RegExp(`preset:"${preset}"`));
  for (const effect of ["heart-pop", "bell-ring", "refresh", "like", "download-success"]) assert.match(app, new RegExp(`effect:"${effect}"`));
  assert.match(app, /data-vt-square-badge/);
  assert.match(app, /data-vt-square-tooltip/);
  assert.match(app, /data-vt-square-alert-dot/);
  assert.match(app, /data-vt-square-icon-current/);
});

test("square icon animations are activation-triggered, keep outer geometry fixed, and respect reduced motion", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\\.sc-square-icon-button\\[data-pop="true"\\]/);
  for (const keyframe of ["sc-square-heart-fill", "sc-square-ripple", "sc-square-bell-ring", "sc-square-like-pop", "sc-square-refresh-spin", "sc-square-pop"]) {
    assert.match(css, new RegExp('@keyframes '+keyframe));
  }
  assert.match(css, /@media\\s*\\(prefers-reduced-motion:\\s*reduce\\)[\\s\\S]*\\.sc-square-icon-button/);
  assert.match(css, /\\.sc-square-icon-button\\s*\\{[^}]*aspect-ratio:1 \\/ 1/s);
});

test("activation increments live counters and download success is a separate confirmed state", async () => {
  const app = await read("../app.js");
  assert.match(app, /counter:true/);
  assert.match(app, /counter\\.textContent = String\\(Number\\(counter\\.textContent\\) \\+ 1\\)/);
  assert.match(app, /studioButton\\.dataset\\.success = String\\(success\\)/);
  assert.match(app, /aria-live="polite"/);
});

test("square icon counter badges are corner-centered circles with tier-matched strokes", async () => {
  const css = await read("../studio-controls.css");
  const badge = css.match(/\\.sc-square-badge\\s*\\{([^}]*)\\}/s)?.[1] || "";
  assert.match(badge, /top:0/);
  assert.match(badge, /right:0/);
  assert.match(badge, /transform:translate\\(50%,-50%\\)/);
  assert.match(badge, /width:var\\(--sc-square-badge-size\\)/);
  assert.match(badge, /height:var\\(--sc-square-badge-size\\)/);
  assert.match(badge, /aspect-ratio:1 \\/ 1/);
  assert.match(badge, /border:var\\(--sc-stroke\\) solid/);
  assert.doesNotMatch(badge, /min-width:18px|height:18px|padding:0 4px|border:2px/);
});

test("square icon like feedback animates badge contents without moving the anchored counter", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /class="sc-square-badge"[^>]*data-vt-square-badge[^>]*><span class="sc-square-badge-content">/);
  assert.match(css, /\.sc-square-icon-button\[data-icon-effect="like"\]\[data-pop="true"\] \[data-vt-square-badge\] \.sc-square-badge-content \{[^}]*animation:sc-square-like-pop/);
  assert.doesNotMatch(css, /\[data-vt-square-badge\]\s*\{[^}]*animation:sc-square-like-pop/);
  const badge = css.match(/\.sc-square-badge\s*\{([^}]*)\}/s)?.[1] || "";
  assert.match(badge, /transform:translate\(50%,-50%\)/);
});

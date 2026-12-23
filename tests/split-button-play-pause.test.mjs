import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("StudioSplitButton family appends an accessible play/pause color-swap variant", () => {
  assert.match(app, /StudioSplitButtonPlayPause/);
  assert.match(app, /data-split-play-pause/);
  assert.match(app, /aria-pressed="false"/);
  assert.match(app, /data-play-pause-label/);
  assert.match(app, /data-library-icon="play"/);
  assert.match(app, /icon\(selected \? "pause" : "play"\)/);
});

test("play/pause variant reverses the shared primary and secondary palette when selected", () => {
  assert.match(css, /\.sc-split-play-pause\.is-on\s*\{[^}]*background:\s*var\(--sc-secondary\)/s);
  assert.match(css, /\.sc-split-play-pause\.is-on\s+\.sc-split-label\s*\{[^}]*color:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-split-play-pause\.is-on\s*>\s*\.sc-rail\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
});

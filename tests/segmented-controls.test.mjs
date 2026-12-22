import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../segmented-controls.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("the system loads a dedicated segmented-control module after the base renderer", () => {
  assert.match(html, /<script defer src="\.\/app\.js"><\/script>[\s\S]*<script defer src="\.\/segmented-controls\.js"><\/script>/);
});

test("the four requested segmented button designs are registered", () => {
  for (const name of [
    "Segmented Button",
    "Segmented Multi-Select",
    "Split-Left Segmented Button",
    "Split-Left Segmented Multi-Select"
  ]) assert.ok(app.includes(name), `missing ${name}`);
});

test("segmented controls expose VIDEO, IMAGE and AUDIO choices with exclusive and independent selection modes", () => {
  for (const label of ["VIDEO", "IMAGE", "AUDIO", "ALL"]) assert.ok(app.includes(label));
  assert.match(app, /data-segment-mode=/);
  assert.match(app, /mode === "single"/);
  assert.ok(app.includes('"multi", "none"'));
  assert.ok(app.includes('"multi", "left"'));
  assert.match(app, /aria-pressed=/);
  assert.match(app, /data-segment-option/);
  assert.match(app, /data-segment-all/);
});

test("segmented groups inherit global size tokens and canonical split-left rail geometry", () => {
  assert.match(css, /\.sc-segmented-group\[data-split="none"\][^{]*\{[^}]*grid-template-columns:\s*repeat\(3,minmax\(0,1fr\)\)/s);
  assert.match(css, /\.sc-segmented-group\[data-split="left"\][^{]*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\)\s+repeat\(3,minmax\(0,1fr\)\)/s);
  assert.match(css, /\.sc-segmented-group\s*\{[^}]*height:\s*var\(--sc-height\)/s);
  assert.match(css, /\.sc-split-shell\s*>\s*\.sc-rail/);
  assert.match(app, /class="sc-rail sc-split-rail sc-segment-all"/);
  assert.match(css, /\.sc-segment-option\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
});

test("selected and unselected segments use the primary and secondary palette treatments", () => {
  assert.match(app, /Segmented Button/);
  assert.match(css, /--sc-segment-muted:\s*color-mix\(in srgb,var\(--sc-primary\)/);
  assert.match(css, /--sc-segment-rail-muted:\s*color-mix\(in srgb,var\(--sc-secondary\)/);
  assert.match(css, /\.sc-segment-option\[aria-pressed="true"\][^{]*\{[^}]*color:\s*#000/s);
  assert.match(css, /\.sc-segment-all\[aria-pressed="true"\][^{]*\{[^}]*color:\s*#000/s);
});

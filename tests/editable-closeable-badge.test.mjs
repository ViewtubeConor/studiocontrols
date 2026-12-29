import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const baseJs = readFileSync(new URL("../closeable-badges.js", import.meta.url), "utf8");
const baseCss = readFileSync(new URL("../closeable-badges.css", import.meta.url), "utf8");
const editableJs = readFileSync(new URL("../editable-closeable-badges.js", import.meta.url), "utf8");
const editableCss = readFileSync(new URL("../editable-closeable-badges.css", import.meta.url), "utf8");

test("editable closeable badge is placed inside Tags subgroup 2, beside its canonical specimen", () => {
  assert.match(groups, /id: "tags"[\s\S]*?\[data-primitive="StudioSpectrumTag"\][\s\S]*?\[data-primitive="StudioCloseableBadge"\]/);
  assert.match(editableJs, /data-primitive="StudioCloseableBadge"[\s\S]*?sc-closeable-badge-slot/);
  assert.match(editableJs, /row\.append\(editable\.element\)/);
  assert.doesNotMatch(editableJs, /StudioEditableCloseableBadges|mountEditableBadgeShowcase/);
});

test("editable badge clones the existing subgroup-2 closeable badge as its source", () => {
  assert.match(editableJs, /sourceSlot\.cloneNode\(true\)/);
  assert.match(baseJs, /sc-closeable-badge-slot/);
  assert.match(baseJs, /sc-closeable-badge__close/);
});

test("pencil and X share the exact canonical close button class and geometry", () => {
  assert.match(editableJs, /edit\.className = close\.className/);
  assert.match(editableJs, /close\.before\(edit\)/);
  assert.match(baseCss, /\.sc-closeable-badge__close\s*\{/);
  assert.match(baseCss, /width:\s*var\(--cb-close\)/);
  assert.match(baseCss, /height:\s*var\(--cb-close\)/);
  assert.doesNotMatch(editableCss, /\.sc-closeable-badge__edit\s*\{|\.sc-closeable-badge__remove\s*\{/);
});

test("pencil uses the existing close button icon box and global icon stroke token", () => {
  assert.match(baseCss, /\.sc-closeable-badge__close svg\s*\{[^}]*width:\s*60%[^}]*height:\s*60%/s);
  assert.match(editableCss, /\.sc-closeable-badge__close svg path/);
  assert.match(editableCss, /stroke-width:\s*var\(--sc-icon-stroke\)/);
});

test("edit action opens the Tag Editor split-right field in place of the badge", () => {
  assert.match(editableJs, /sc-te-item/);
  assert.match(editableJs, /sc-te-shell/);
  assert.match(editableJs, /sc-te-input/);
  assert.match(editableJs, /sc-te-apply/);
  assert.match(editableJs, /data-editing/);
  assert.match(editableCss, /\.sc-te-item/);
  assert.match(editableCss, /\.sc-te-apply/);
});

test("the split-right apply action commits; Escape cancels without blur auto-save", () => {
  assert.match(editableJs, /event\.key === "Enter"/);
  assert.match(editableJs, /event\.key === "Escape"/);
  assert.match(editableJs, /sc-te-apply/);
  assert.match(editableJs, /finishEditing\(true\)/);
  assert.match(editableJs, /finishEditing\(false\)/);
  assert.doesNotMatch(editableJs, /addEventListener\("blur",\s*\(\) => finishEditing\(true\)/);
});

test("edit and X circles have reduced inter-button spacing", () => {
  assert.match(editableCss, /\.sc-closeable-badge-slot\[data-variant="editable"\] \.sc-closeable-badge\s*\{[^}]*--cb-gap:\s*calc\(var\(--cb-rail\)\s*\*\s*\.08\)/s);
});

test("inline editing commits on Enter or blur, cancels on Escape, and rejects blank labels", () => {
  assert.match(editableJs, /event\.key === "Enter"/);
  assert.match(editableJs, /event\.key === "Escape"/);
  assert.match(editableJs, /addEventListener\("blur"/);
  assert.match(editableJs, /if \(!value\) return false/);
  assert.match(editableJs, /onLabelChange\(value, previousLabel\)/);
});

test("editable badge loads after the canonical closeable badge source", () => {
  assert.ok(html.indexOf("./closeable-badges.js") < html.indexOf("./editable-closeable-badges.js"));
  assert.ok(html.includes("./editable-closeable-badges.css"));
  assert.doesNotMatch(html, /tag-rank-colors\.js/);
  assert.doesNotMatch(editableJs, /rankColor|createRankedEditableBadge|sc-closeable-badge__rank/);
});

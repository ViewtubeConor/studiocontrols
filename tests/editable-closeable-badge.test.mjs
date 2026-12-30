import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const baseJs = readFileSync(new URL("../closeable-badges.js", import.meta.url), "utf8");
const baseCss = readFileSync(new URL("../closeable-badges.css", import.meta.url), "utf8");
const editableJs = readFileSync(new URL("../editable-closeable-badges.js", import.meta.url), "utf8");
const editableCss = readFileSync(new URL("../editable-closeable-badges.css", import.meta.url), "utf8");
const rankColors = readFileSync(new URL("../tag-rank-colors.js", import.meta.url), "utf8");

test("editable closeable badge is placed inside Tags subgroup 2, beside its canonical specimen", () => {
  assert.match(groups, /id: "tags"[\s\S]*?\[data-primitive="StudioSpectrumTag"\][\s\S]*?\[data-primitive="StudioCloseableBadge"\]/);
  assert.match(editableJs, /data-primitive="StudioCloseableBadge"[\s\S]*?sc-closeable-badge-slot/);
  assert.match(editableJs, /row\.append\(item\.element\)/);
  assert.doesNotMatch(editableJs, /StudioEditableCloseableBadges|mountEditableBadgeShowcase/);
});

test("editable badge clones the existing subgroup-2 closeable badge as its source", () => {
  assert.match(editableJs, /source\.cloneNode\(true\)/);
  assert.match(baseJs, /sc-closeable-badge-slot/);
  assert.match(baseJs, /sc-closeable-badge__close/);
});

test("pencil and X share the exact canonical close button class and geometry", () => {
  assert.match(editableJs, /edit\.className=close\.className/);
  assert.match(editableJs, /close\.before\(edit\)/);
  assert.match(baseCss, /\.sc-closeable-badge__close\s*\{/);
  assert.match(baseCss, /width:\s*var\(--cb-close\)/);
  assert.match(baseCss, /height:\s*var\(--cb-close\)/);
  assert.doesNotMatch(editableCss, /\.sc-closeable-badge__edit\s*\{|\.sc-closeable-badge__remove\s*\{/);
});

test("X icon matches ViewTube badge glyph ratio and heavier stroke", () => {
  assert.match(baseCss, /--cb-close:\s*calc\(var\(--cb-rail\)\s*\*\s*\.8\)/);
  assert.match(baseCss, /--cb-icon:\s*calc\(var\(--cb-close\)\s*\*\s*\.75\)/);
  assert.match(baseCss, /--cb-icon-stroke:\s*2\.34/);
  assert.match(baseCss, /\.sc-closeable-badge__close svg line\s*\{[^}]*stroke-width:\s*var\(--cb-icon-stroke\)/s);
  assert.match(baseJs, /viewBox="0 0 12 12"[^>]*><line x1="2\.5" y1="2\.5" x2="9\.5" y2="9\.5"/);
});

test("pencil is slightly larger with a subtly lighter stroke than the X", () => {
  assert.match(editableCss, /button\[data-action="edit"\] svg,[\s\S]*?width:\s*65%[^}]*height:\s*65%/);
  assert.match(editableCss, /button\[data-action="edit"\] svg path,[\s\S]*?stroke-width:\s*1\.8/);
});

test("all three badge designs use VIDEO as their specimen label", () => {
  assert.match(baseJs, /const LABEL = "VIDEO"/);
  assert.match(baseJs, /<h2>Video badges<\/h2>/);
  assert.match(editableJs, /label="VIDEO"/);
  assert.match(editableJs, /label:"VIDEO"/);
  assert.doesNotMatch(baseJs, /CLOSEABLE/);
  assert.doesNotMatch(editableJs, /EDITABLE TAG|RANKED EDITABLE TAG/);
});

test("ranked closeable badge variants display each official ranking color band", () => {
  assert.match(editableJs, /const RANKED_BADGE_SAMPLES\s*=\s*\[8,\s*15,\s*25,\s*35,\s*45\]/);
  assert.match(editableJs, /mountRankedBadgeVariants/);
  assert.match(editableJs, /createRankedEditableBadge\(\{label:"VIDEO",rank\}/);
  assert.match(rankColors, /rank<=10\)return "#36E0F6"/);
  assert.match(rankColors, /rank<=20\)return "#3FEE56"/);
  assert.match(rankColors, /rank<=30\)return "#FFDA47"/);
  assert.match(rankColors, /rank<=40\)return "#FFA85C"/);
  assert.match(rankColors, /return "#FA618A"/);
});

test("edit action opens the Tag Editor split-right field in place of the badge", () => {
  assert.match(editableJs, /sc-te-item/);
  assert.match(editableJs, /sc-te-shell/);
  assert.match(editableJs, /sc-te-input/);
  assert.match(editableJs, /sc-te-apply/);
  assert.match(editableJs, /classList\.add\("is-editing"\)/);
  assert.match(editableCss, /\.sc-te-item/);
  assert.match(editableCss, /\.sc-te-apply/);
});

test("the split-right apply action commits; Escape cancels without blur auto-save", () => {
  assert.match(editableJs, /e\.key==="Enter"/);
  assert.match(editableJs, /e\.key==="Escape"/);
  assert.match(editableJs, /sc-te-apply/);
  assert.match(editableJs, /finish\(true\)/);
  assert.match(editableJs, /finish\(false\)/);
  assert.doesNotMatch(editableJs, /addEventListener\("blur",\s*\(\) => finishEditing\(true\)/);
});

test("edit and X circles have reduced inter-button spacing", () => {
  assert.match(editableCss, /\.sc-closeable-badge-slot\[data-variant="editable"\] \.sc-closeable-badge__close,\s*\.sc-closeable-badge-slot\[data-variant="ranked-editable"\] \.sc-closeable-badge__close\s*\{[^}]*margin-left:calc\(var\(--cb-rail\)\*-.22\)/s);
});

test("blank values are rejected and committed values notify the caller", () => {
  assert.match(editableJs, /if\(!value\)return false/);
  assert.match(editableJs, /onLabelChange\(value,previous\)/);
  assert.match(editableJs, /input\.value\.toUpperCase\(\)/);
});

test("editable badge loads after the canonical closeable badge source", () => {
  assert.ok(html.indexOf("./closeable-badges.js") < html.indexOf("./editable-closeable-badges.js"));
  assert.ok(html.includes("./editable-closeable-badges.css"));
  assert.ok(html.indexOf("./tag-rank-colors.js") < html.indexOf("./editable-closeable-badges.js"));
  assert.match(editableJs, /createRankedEditableBadge/);
  assert.match(editableJs, /sc-closeable-badge__rank/);
});

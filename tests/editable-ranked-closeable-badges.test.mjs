import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const baseJs = readFileSync(new URL("../closeable-badges.js", import.meta.url), "utf8");
const variants = readFileSync(new URL("../editable-closeable-badges.js", import.meta.url), "utf8");
const baseCss = readFileSync(new URL("../closeable-badges.css", import.meta.url), "utf8");
const css = readFileSync(new URL("../editable-closeable-badges.css", import.meta.url), "utf8");
const rankColors = readFileSync(new URL("../tag-rank-colors.js", import.meta.url), "utf8");

test("rank color adapter mirrors ViewTube's authoritative five-band rank palette", async () => {
  await import("../tag-rank-colors.js");
  const resolve = globalThis.StudioTagRankColors?.getTagRankColor;
  assert.equal(typeof resolve, "function");
  assert.equal(resolve(1), "#36E0F6");
  assert.equal(resolve(10), "#36E0F6");
  assert.equal(resolve(11), "#3FEE56");
  assert.equal(resolve(20), "#3FEE56");
  assert.equal(resolve(21), "#FFDA47");
  assert.equal(resolve(30), "#FFDA47");
  assert.equal(resolve(31), "#FFA85C");
  assert.equal(resolve(40), "#FFA85C");
  assert.equal(resolve(41), "#FA618A");
  assert.equal(resolve(100), "#FA618A");
  assert.equal(resolve(), "#36E0F6");
  assert.equal(resolve(0), null);
  assert.equal(resolve(101), null);
  assert.equal(resolve(10.5), null);
});

test("rank color adapter identifies the ViewTube source contract", () => {
  assert.ok(rankColors.includes("ViewtubeConor/Viewtube"));
  assert.ok(rankColors.includes("TagRankTag.tsx"));
  for (const color of ["#36E0F6", "#3FEE56", "#FFDA47", "#FFA85C", "#FA618A"]) {
    assert.ok(rankColors.includes(color), color);
  }
});

test("library loads rank colors before the editable badge adapter and its base component", () => {
  assert.ok(html.includes("./tag-rank-colors.js"));
  assert.ok(html.includes("./editable-closeable-badges.js"));
  assert.ok(html.includes("./editable-closeable-badges.css"));
  assert.ok(html.indexOf("./closeable-badges.js") < html.indexOf("./editable-closeable-badges.js"));
  assert.ok(html.indexOf("./tag-rank-colors.js") < html.indexOf("./editable-closeable-badges.js"));
});

test("editable badge factory exposes the two-circle and ranked three-circle variants", () => {
  for (const token of [
    "createEditableBadge", "createRankedEditableBadge",
    "sc-closeable-badge__edit", "sc-closeable-badge__remove",
    "sc-closeable-badge__rank", "sc-badge-edit", "sc-badge-remove"
  ]) assert.ok(variants.includes(token), token);
  assert.match(variants, /badge\.append\(edit, close\)/);
  assert.match(variants, /badge\.append\(rankNode\)/);
});

test("editing commits with Enter or blur, cancels with Escape, and rejects empty labels", () => {
  assert.match(variants, /event\.key === "Enter"/);
  assert.match(variants, /event\.key === "Escape"/);
  assert.match(variants, /addEventListener\("blur"/);
  assert.match(variants, /if \(!value\) return false/);
  assert.match(variants, /onLabelChange\(value, previousLabel\)/);
});

test("ranked badge requires a valid 1–100 rank and accepts ViewTube's resolved color", () => {
  assert.match(variants, /Number\.isInteger\(rank\)/);
  assert.match(variants, /rank < 1 \|\| rank > 100/);
  assert.match(variants, /rankColor \|\| globalThis\.StudioTagRankColors/);
  assert.match(variants, /--cb-rank-color/);
  assert.match(variants, /Tag rank #/);
});

test("editable and ranked variants use shared closeable geometry and circle button tokens", () => {
  for (const token of [
    ".sc-closeable-badge__edit", ".sc-closeable-badge__remove",
    ".sc-closeable-badge__rank", "--cb-close", "--cb-gap",
    "--sc-height", "--sc-icon-stroke"
  ]) assert.ok(css.includes(token), token);
  assert.match(baseCss, /--cb-height:\s*var\(--sc-height\)/);
});

test("original closeable badge source and removal behavior remain unchanged", () => {
  assert.match(baseJs, /const LABEL = "CLOSEABLE"/);
  assert.match(baseJs, /mountCloseableBadges/);
  assert.match(baseCss, /transition: opacity 1s ease-out/);
  assert.match(html, /\.\/closeable-badges\.js/);
});

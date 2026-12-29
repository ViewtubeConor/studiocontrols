import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const badges = readFileSync(new URL("../closeable-badges.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../closeable-badges.css", import.meta.url), "utf8");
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
  assert.match(rankColors, /Viewtube\/.*TagRankTag\.tsx/);
  assert.match(rankColors, /#36E0F6/);
  assert.match(rankColors, /#3FEE56/);
  assert.match(rankColors, /#FFDA47/);
  assert.match(rankColors, /#FFA85C/);
  assert.match(rankColors, /#FA618A/);
});

test("library loads the shared rank adapter before closeable badge behaviors", () => {
  assert.ok(html.includes("./tag-rank-colors.js"));
  assert.ok(html.indexOf("./tag-rank-colors.js") < html.indexOf("./closeable-badges.js"));
});

test("editable badge factory exposes two-circle and ranked three-circle variants", () => {
  assert.match(badges, /createEditableBadge/);
  assert.match(badges, /createRankedEditableBadge/);
  assert.match(badges, /sc-closeable-badge__edit/);
  assert.match(badges, /sc-closeable-badge__rank/);
  assert.match(badges, /sc-badge-edit/);
  assert.match(badges, /sc-badge-remove/);
});

test("editable and ranked variants use the same closeable badge geometry tokens", () => {
  assert.match(css, /\.sc-closeable-badge__edit/);
  assert.match(css, /\.sc-closeable-badge__rank/);
  assert.match(css, /--cb-close/);
  assert.match(css, /--cb-gap/);
  assert.match(css, /--sc-height/);
  assert.match(css, /--sc-icon-stroke/);
});

test("original closeable badge behavior and global size inheritance remain present", () => {
  assert.match(badges, /const LABEL = "CLOSEABLE"/);
  assert.match(badges, /mountCloseableBadges/);
  assert.match(css, /--cb-height:var\(--sc-height\)/);
  assert.match(css, /transition: opacity 1s ease-out/);
});

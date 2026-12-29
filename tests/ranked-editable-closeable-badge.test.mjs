import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const editable = readFileSync(new URL("../editable-closeable-badges.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../editable-closeable-badges.css", import.meta.url), "utf8");
const rankColors = readFileSync(new URL("../tag-rank-colors.js", import.meta.url), "utf8");

test("rank palette mirrors the current ViewTube five-band rank contract", async () => {
  await import("../tag-rank-colors.js");
  const color = globalThis.StudioTagRankColors.getTagRankColor;
  assert.equal(color(1), "#36E0F6");
  assert.equal(color(10), "#36E0F6");
  assert.equal(color(11), "#3FEE56");
  assert.equal(color(20), "#3FEE56");
  assert.equal(color(21), "#FFDA47");
  assert.equal(color(30), "#FFDA47");
  assert.equal(color(31), "#FFA85C");
  assert.equal(color(40), "#FFA85C");
  assert.equal(color(41), "#FA618A");
  assert.equal(color(100), "#FA618A");
  assert.equal(color(0), null);
  assert.equal(color(101), null);
  assert.equal(color(2.5), null);
});

test("rank palette documents its ViewTube source and all five color bands", () => {
  assert.match(rankColors, /TagRankTag\.tsx/);
  for (const color of ["#36E0F6", "#3FEE56", "#FFDA47", "#FFA85C", "#FA618A"]) {
    assert.ok(rankColors.includes(color), color);
  }
});

test("rank palette loads before editable badge enhancement", () => {
  assert.ok(html.indexOf("./tag-rank-colors.js") < html.indexOf("./editable-closeable-badges.js"));
});

test("ranked editable factory clones the canonical badge and adds a third informational rank circle", () => {
  assert.match(editable, /createRankedEditableBadge/);
  assert.match(editable, /source\.cloneNode\(true\)/);
  assert.match(editable, /sc-closeable-badge__rank/);
  assert.match(editable, /rankNode\.textContent=String\(rank\)/);
  assert.match(editable, /role","img"|setAttribute\("role","img"\)/);
  assert.match(editable, /Tag rank/);
  assert.match(editable, /close\.after\(rankNode\)/);
});

test("ranked and unranked badges use the same pencil, X, and split-right editor", () => {
  assert.match(editable, /edit\.className=close\.className/);
  assert.match(editable, /close\.before\(edit\)/);
  assert.match(editable, /sc-te-shell/);
  assert.match(editable, /sc-te-input/);
  assert.match(editable, /sc-te-apply/);
  assert.match(editable, /e\.key==="Enter"/);
  assert.match(editable, /e\.key==="Escape"/);
});

test("ranked badge validates integer ranks from 1 through 100 and supports resolved color input", () => {
  assert.match(editable, /Number\.isInteger\(rank\)/);
  assert.match(editable, /rank<1\|\|rank>100/);
  assert.match(editable, /rankColor\|\|globalThis\.StudioTagRankColors/);
  assert.match(editable, /setRank/);
  assert.match(editable, /onRankChange/);
});

test("rank circle is display-only and follows the action circles", () => {
  assert.match(css, /\.sc-closeable-badge__rank/);
  assert.match(css, /pointer-events:none/);
  assert.match(css, /flex:0 0 var\(--cb-close\)/);
  assert.match(css, /background:var\(--cb-rank-color/);
  assert.match(css, /data-variant="ranked-editable"/);
});

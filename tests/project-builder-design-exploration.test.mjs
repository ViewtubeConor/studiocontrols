import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../reference-html/project-builder/project-builder-component-design-exploration.html", import.meta.url), "utf8");

test("Project Builder gallery is a self-contained standalone reference", () => {
  assert.match(html, /<!doctype html>/i);
  assert.match(html, /<html lang="en">/);
  assert.doesNotMatch(html, /<script[^>]+src=/i);
  assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"/i);
});

test("gallery includes 14 uniquely identified design gaps", () => {
  const ids = [...html.matchAll(/\{id:"([^"]+)",group:/g)].map((match) => match[1]);
  assert.equal(ids.length, 14);
  assert.equal(new Set(ids).size, 14);
});

test("all eight canonical tier metrics are represented", () => {
  const tiers = [
    ["micro", "12px", "1px", "10px"], ["mini", "20px", "1.5px", "17.5px"],
    ["compact", "28px", "2px", "24px"], ["medium", "36px", "3px", "30px"],
    ["standard", "44px", "3px", "38px"], ["supreme", "60px", "3px", "52px"],
    ["macro", "76px", "5px", "66px"], ["titanic", "92px", "6px", "80px"],
  ];
  for (const [name, height, stroke, font] of tiers) {
    assert.ok(html.includes(':root[data-size="' + name + '"]{--sc-height:' + height + ';--sc-base-stroke:' + stroke + ';--sc-stroke:calc(var(--sc-base-stroke)*var(--sc-stroke-scale));'));
    assert.ok(html.includes('--sc-font-size:' + font));
  }
});

test("canonical 12-color palette and Pair A/B settings are available", () => {
  const palette = ["#FA618A","#FF7F6B","#FFA85C","#FFDA47","#C0F240","#3FEE56","#4EE4BE","#36E0F6","#528FFA","#A467F4","#F55EFC","#FF7AC8"];
  for (const color of palette) assert.ok(html.includes(color), "Missing " + color);
  assert.match(html, /id="pairA"/);
  assert.match(html, /id="pairB"/);
  assert.match(html, /--sc-primary:var\(--pair-a\)/);
  assert.match(html, /--sc-secondary:var\(--pair-b\)/);
});

test("global settings propagate through shared CSS variables", () => {
  for (const id of ["tier","pairA","pairB","textFormat","focusMode","strokeMode"]) assert.ok(html.includes('id="' + id + '"'));
  assert.match(html, /function applySettings\(\)/);
  assert.match(html, /root\.dataset\.size=tier\.value/);
  assert.match(html, /root\.style\.setProperty\("--pair-a",pairA\.value\)/);
  assert.match(html, /root\.style\.setProperty\("--pair-b",pairB\.value\)/);
});

test("review choices and state demonstrations are interactive", () => {
  assert.match(html, /data-choice=/);
  assert.match(html, /localStorage\.setItem\("pb-design-choice:"/);
  assert.match(html, /data-state="default"/);
  assert.match(html, /data-demo-state/);
});

test("gallery avoids !important, transform scaling and CSS zoom", () => {
  assert.doesNotMatch(html, /!important/i);
  assert.doesNotMatch(html, /transform\s*:\s*scale\s*\(/i);
  assert.doesNotMatch(html, /\bzoom\s*:/i);
});

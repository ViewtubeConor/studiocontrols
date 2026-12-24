import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["micro", "mini", "compact", "standard", "supreme"];
const GROUPS = ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"];

const value = (css, tier, group) => {
  const match = css.match(new RegExp("--sc-" + tier + "-" + group + ":\\s*([\\d.]+)"));
  assert.ok(match, "missing --sc-" + tier + "-" + group);
  return Number(match[1]);
};

test("the five canonical tiers each define a full token group, root map, and chevron token", async () => {
  const css = await read("../tokens.css");
  for (const tier of TIERS) {
    for (const group of GROUPS) value(css, tier, group);
    assert.ok(css.includes(':root[data-size="' + tier + '"]'), "missing root data-size block: " + tier);
    assert.ok(css.includes('[data-size="' + tier + '"]'), "missing element data-size map: " + tier);
    assert.ok(new RegExp("--sc-chevron-" + tier + ":\\s*[\\d.]+px").test(css), "missing chevron token: " + tier);
    assert.ok(css.includes("--sc-chevron-size: var(--sc-chevron-" + tier + ")"), "data-size block must use chevron token: " + tier);
  }
});

test("tier heights increase strictly in ladder order and sit on the 4px grid", async () => {
  const css = await read("../tokens.css");
  const space = Number(css.match(/--sc-space:\\s*(\\d+)px/)[1]);
  assert.equal(space, 4);
  let previous = 0;
  for (const tier of TIERS) {
    const height = value(css, tier, "height");
    assert.equal(height % space, 0, tier + " height " + height + " is off the " + space + "px grid");
    assert.ok(height > previous, tier + " must be taller than the previous tier");
    previous = height;
  }
});

test("all five tiers use the agreed ViewTube geometry and the shared 0.65 focus ratio", async () => {
  const css = await read("../tokens.css");
  const expected = {
    micro: [12, 1, 2, 10, .4, 1.5, .65],
    mini: [20, 1.5, 3, 17.5, .4, 1.6, .975],
    compact: [28, 2, 4, 24, .5, 2, 1.3],
    standard: [44, 3, 6, 38, 1, 1.9, 1.95],
    supreme: [60, 3, 6, 52, 1, 1.9, 1.95],
  };
  for (const [tier, values] of Object.entries(expected)) {
    for (let i = 0; i < GROUPS.length; i++) assert.equal(value(css, tier, GROUPS[i]), values[i], tier + " " + GROUPS[i]);
    assert.ok(Math.abs(value(css, tier, "focus") - value(css, tier, "stroke") * .65) < .001, tier + " focus ratio");
  }
});

test("the global size selector offers only the five canonical tiers", async () => {
  const html = await read("../index.html");
  const options = [...html.matchAll(/<option value="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(options.slice(0, 5), ["supreme", "standard", "compact", "mini", "micro"]);
  for (const retired of ["titanic", "macro", "medium"]) assert.ok(!options.includes(retired), "retired tier remains: " + retired);
});

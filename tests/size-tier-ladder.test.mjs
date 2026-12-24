import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["micro", "mini", "compact", "standard", "supreme"];
const GROUPS = ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"];
const PAIRS = [
  ["micro", "compact"],
  ["mini", "standard"],
  ["compact", "supreme"],
];

const value = (css, tier, group) => {
  const match = css.match(new RegExp(`--sc-${tier}-${group}:\\s*([\\d.]+)`));
  assert.ok(match, `missing --sc-${tier}-${group}`);
  return Number(match[1]);
};

test("five canonical size tiers each define a full token group, a data-size block and a chevron token", async () => {
  const css = await read("../tokens.css");
  for (const tier of TIERS) {
    for (const group of GROUPS) value(css, tier, group);
    assert.ok(css.includes(`:root[data-size="${tier}"]`), `missing data-size block: ${tier}`);
    assert.ok(new RegExp(`--sc-chevron-${tier}:\\s*[\\d.]+px`).test(css), `missing chevron token: ${tier}`);
    assert.ok(css.includes(`--sc-chevron-size: var(--sc-chevron-${tier})`), `data-size block must use chevron token: ${tier}`);
  }
});

test("tier heights increase strictly in ladder order and sit on the 4px grid", async () => {
  const css = await read("../tokens.css");
  const space = Number(css.match(/--sc-space:\s*(\d+)px/)[1]);
  assert.equal(space, 4);
  let previous = 0;
  for (const tier of TIERS) {
    const height = value(css, tier, "height");
    assert.equal(height % space, 0, `${tier} height ${height} is off the ${space}px grid`);
    assert.ok(height > previous, `${tier} must be taller than the previous tier`);
    previous = height;
  }
});

test("paired tiers follow lower x 2 + 4px spacing", async () => {
  const css = await read("../tokens.css");
  const space = Number(css.match(/--sc-space:\s*(\d+)px/)[1]);
  for (const [lower, upper] of PAIRS) {
    assert.equal(value(css, upper, "height"), value(css, lower, "height") * 2 + space, `${lower} x 2 + ${space} must equal ${upper}`);
  }
});

test("all five tiers preserve the agreed height, stroke, radius and focus ladder", async () => {
  const css = await read("../tokens.css");
  const expected = {
    micro: [12, 1, 2, .65],
    mini: [20, 1.5, 3, .975],
    compact: [28, 2, 4, 1.3],
    standard: [44, 3, 6, 1.95],
    supreme: [60, 3, 6, 1.95]
  };
  for (const [tier, [height, stroke, radius, focus]] of Object.entries(expected)) {
    assert.equal(value(css, tier, "height"), height);
    assert.equal(value(css, tier, "stroke"), stroke);
    assert.equal(value(css, tier, "radius"), radius);
    assert.ok(Math.abs(value(css, tier, "focus") - focus) < .001);
  }
});

test("the global size selector offers only the five canonical tiers", async () => {
  const html = await read("../index.html");
  for (const [tier, height] of [["supreme", 60], ["standard", 44], ["compact", 28], ["mini", 20], ["micro", 12]]) {
    assert.ok(html.includes(`<option value="${tier}"`), `missing size option: ${tier}`);
    assert.ok(html.includes(`${tier.toUpperCase()} · ${height}`), `missing size label: ${tier}`);
  }
});

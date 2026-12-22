import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const TIERS = ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"];
const GROUPS = ["height", "stroke", "radius", "font", "text-stroke", "icon-stroke", "focus"];
const PAIRS = [
  ["micro", "compact"],
  ["mini", "standard"],
  ["compact", "supreme"],
  ["medium", "macro"],
  ["standard", "titanic"],
];

const value = (css, tier, group) => {
  const match = css.match(new RegExp(`--sc-${tier}-${group}:\\s*([\\d.]+)`));
  assert.ok(match, `missing --sc-${tier}-${group}`);
  return Number(match[1]);
};

test("eight size tiers each define a full token group, a data-size block and a chevron token", async () => {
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

test("paired tiers follow lower x 2 + 4px spacing; medium has no lower partner", async () => {
  const css = await read("../tokens.css");
  const space = Number(css.match(/--sc-space:\s*(\d+)px/)[1]);
  for (const [lower, upper] of PAIRS) {
    assert.equal(value(css, upper, "height"), value(css, lower, "height") * 2 + space, `${lower} x 2 + ${space} must equal ${upper}`);
  }
  const paired = new Set(PAIRS.map(([, upper]) => upper));
  const unpaired = TIERS.filter((tier) => !paired.has(tier));
  assert.deepEqual(unpaired, ["micro", "mini", "medium"]);
});

test("new tiers use the agreed values and keep the focus ratio", async () => {
  const css = await read("../tokens.css");
  const expected = { medium: [36, 3], macro: [76, 5], titanic: [92, 6] };
  for (const [tier, [height, stroke]] of Object.entries(expected)) {
    assert.equal(value(css, tier, "height"), height);
    assert.equal(value(css, tier, "stroke"), stroke);
    assert.ok(Math.abs(value(css, tier, "focus") - stroke * 0.65) < 0.001, `${tier} focus must be stroke x .65`);
    assert.ok(value(css, tier, "font") <= height - stroke * 2, `${tier} font must fit inside the stroke`);
  }
});

test("the global size selector offers all eight tiers", async () => {
  const html = await read("../index.html");
  for (const [tier, height] of [["titanic", 92], ["macro", 76], ["supreme", 60], ["standard", 44], ["medium", 36], ["compact", 28], ["mini", 20], ["micro", 12]]) {
    assert.ok(html.includes(`<option value="${tier}"`), `missing size option: ${tier}`);
    assert.ok(html.includes(`${tier.toUpperCase()} · ${height}`), `missing size label: ${tier}`);
  }
});

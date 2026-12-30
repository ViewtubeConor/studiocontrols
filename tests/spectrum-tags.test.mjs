import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../spectrum-tags.css", import.meta.url), "utf8");
const script = readFileSync(new URL("../spectrum-tags.js", import.meta.url), "utf8");
const sandbox = {};
runInNewContext(script, sandbox);
const {
  VT_SPECTRUM_PALETTE_06,
  resolveAlphabeticalSpectrumPosition,
  getAlphabeticalSpectrumColor,
  createStudioSpectrumTag,
} = sandbox.StudioSpectrumTag;

test("spectrum uses the canonical ViewTube 12-color order", () => {
  assert.deepEqual([...VT_SPECTRUM_PALETTE_06], [
    "#FA618A", "#FF7F6B", "#FFA85C", "#FFDA47",
    "#C0F240", "#3FEE56", "#4EE4BE", "#36E0F6",
    "#528FFA", "#A467F4", "#F55EFC", "#FF7AC8",
  ]);
});

test("alphabetical position is normalized and continuously interpolated", () => {
  assert.equal(resolveAlphabeticalSpectrumPosition("  alpha  "), resolveAlphabeticalSpectrumPosition("ALPHA"));
  assert.equal(resolveAlphabeticalSpectrumPosition("!!!"), 0);
  assert.ok(resolveAlphabeticalSpectrumPosition("ALPHA") < resolveAlphabeticalSpectrumPosition("ALPHABET"));
  assert.ok(resolveAlphabeticalSpectrumPosition("BETA") < resolveAlphabeticalSpectrumPosition("DELTA"));
  assert.ok(resolveAlphabeticalSpectrumPosition("Z") <= 1);
});

test("alphabetical spectrum colors are deterministic and use RGB interpolation", () => {
  assert.equal(getAlphabeticalSpectrumColor("A"), "#FA618A");
  assert.equal(getAlphabeticalSpectrumColor("  a "), getAlphabeticalSpectrumColor("A"));
  assert.match(getAlphabeticalSpectrumColor("CONOR"), /^#[0-9A-F]{6}$/);
  assert.notEqual(getAlphabeticalSpectrumColor("ALPHA"), getAlphabeticalSpectrumColor("OMEGA"));
});

test("static spectrum tags render as spans with the exact default bracket", () => {
  const tag = createStudioSpectrumTag({ label: "  asset  " });
  assert.match(tag, /^<span/);
  assert.match(tag, /class="vt-studio-spectrum-tag"/);
  assert.match(tag, /data-size="16px"/);
  assert.match(tag, /data-tag="ASSET"/);
  assert.match(tag, /ASSET<\/span>$/);
  assert.match(tag, /--vt-spectrum-tag-color:/);
});

test("interactive spectrum tags render as accessible buttons and preserve spectrum identity", () => {
  const tag = createStudioSpectrumTag({
    label: "★ VIDEO",
    spectrumKey: "Video",
    selected: true,
    size: "20px",
    interactive: true,
    ariaLabel: "Toggle video",
  });
  assert.match(tag, /^<button/);
  assert.match(tag, /data-size="20px"/);
  assert.match(tag, /data-tag="VIDEO"/);
  assert.match(tag, /aria-label="Toggle video"/);
  assert.match(tag, /aria-pressed="true"/);
  assert.match(tag, /class="[^"]*is-20px[^"]*is-selected/);
});

test("tag text and attributes are escaped", () => {
  const tag = createStudioSpectrumTag({ label: '<img src=x onerror="x">' });
  assert.doesNotMatch(tag, /<img/);
  assert.match(tag, /&lt;IMG/);
});

test("standalone library loads the spectrum family stylesheet and classic script", () => {
  assert.match(html, /spectrum-tags\.css/);
  assert.match(html, /<script defer src="\.\/spectrum-tags\.js"><\/script>/);
  assert.doesNotMatch(html, /type="module"/);
});

test("spectrum tag geometry preserves the donor exception in both brackets", () => {
  assert.match(css, /height:\s*16px/);
  assert.match(css, /border:\s*2px solid/);
  assert.match(css, /border-radius:\s*4px/);
  assert.match(css, /font-size:\s*10px/);
  assert.match(css, /35%,\s*white/);
  assert.match(css, /font-weight:\s*900/);
  assert.match(css, /letter-spacing:\s*0/);
  assert.match(css, /\.is-20px[\s\S]*height:\s*20px[\s\S]*border-width:\s*2px[\s\S]*border-radius:\s*5px[\s\S]*font-size:\s*16px/);
  assert.match(css, /\.is-selected[\s\S]*transform:\s*none/);
});

test("the specimen exposes exactly 50 unique tags in alphabetical order", () => {
  const labels = sandbox.StudioSpectrumTag.SPECTRUM_DEMO_LABELS;
  assert.equal(labels.length, 50);
  assert.equal(new Set(labels).size, 50);
  assert.deepEqual([...labels], [...labels].sort((a, b) => a.localeCompare(b)));
});

test("every specimen tag is an interactive button with an initially unselected state", () => {
  const labels = sandbox.StudioSpectrumTag.SPECTRUM_DEMO_LABELS;
  for (const label of labels) {
    const tag = createStudioSpectrumTag({ label, interactive: true });
    assert.match(tag, /^<button/);
    assert.match(tag, /aria-pressed="false"/);
    assert.doesNotMatch(tag, /is-selected/);
  }
});

test("tapping a spectrum tag selects it and tapping again restores its default state", () => {
  const classes = new Set(["vt-studio-spectrum-tag"]);
  let pressed = "false";
  const tag = {
    getAttribute(name) { return name === "aria-pressed" ? pressed : null; },
    setAttribute(name, value) { if (name === "aria-pressed") pressed = value; },
    classList: {
      toggle(name, force) {
        if (force) classes.add(name);
        else classes.delete(name);
      },
    },
  };

  assert.equal(sandbox.StudioSpectrumTag.toggleStudioSpectrumTag(tag), true);
  assert.equal(pressed, "true");
  assert.equal(classes.has("is-selected"), true);

  assert.equal(sandbox.StudioSpectrumTag.toggleStudioSpectrumTag(tag), false);
  assert.equal(pressed, "false");
  assert.equal(classes.has("is-selected"), false);
});


test("the direct primitive specimen exposes both 16px and 20px spectrum tag variants", () => {
  const family = sandbox.StudioSpectrumTag.mountStudioSpectrumTagFamily;
  const specimenSource = script.match(/family\\.innerHTML = `([\\s\\S]*?)`;/)?.[1] ?? "";
  assert.match(specimenSource, /data-spectrum-size="16px"/);
  assert.match(specimenSource, /data-spectrum-size="20px"/);
  assert.match(specimenSource, /size:\\s*"20px"/);
  assert.equal(typeof family, "function");
});

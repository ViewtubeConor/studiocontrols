import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("marquee geometry, stroke, radius and type come from global tier tokens", async () => {
  const css = await read("studio-marquee.css");
  for (const token of [
    "var(--sc-height)", "var(--sc-rail-size)", "var(--sc-split-rail-track)", "var(--sc-stroke)",
    "var(--sc-radius)", "var(--sc-font-size)", "var(--sc-weight)", "var(--sc-text-stroke)", "var(--sc-icon-size)"
  ]) assert.ok(css.includes(token), "missing " + token);
  assert.doesNotMatch(css, /font-size:\s*\d/, "no fixed font sizes");
  const hex = [...css.matchAll(/#[0-9a-f]{3,8}(?![0-9a-z])/gi)].map((match) => match[0].toLowerCase());
  assert.deepEqual(hex.filter((value) => !["#000", "#fff"].includes(value)), [], "no hard-coded palette colours");
});

test("marquee motion pauses on hover, focus and toggle and respects reduced motion", async () => {
  const css = await read("studio-marquee.css");
  assert.match(css, /animation-play-state:\s*paused/);
  assert.ok(css.includes('[data-paused="true"]'));
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test("marquee alternates text and icon scenes with distinct scene colours", async () => {
  const js = await read("studio-marquee.js");
  const start = js.indexOf("const SCENES = [");
  const end = js.indexOf("const palette = ", start);
  const scenes = js.slice(start, end);
  const types = [...scenes.matchAll(/type: '(text|icons)'/g)].map((match) => match[1]);
  assert.ok(types.length >= 6);
  types.forEach((type, index) => assert.equal(type, index % 2 ? "icons" : "text"));
  const colors = [...scenes.matchAll(/color: (\d+), (?:variant: '[^']+', )?(?:parts|tiles)/g)].map((match) => match[1]);
  assert.equal(colors.length, types.length, "every scene declares its own palette colour");
  assert.equal(new Set(colors).size, colors.length, "every scene uses a different colour");
  assert.ok(scenes.includes("tag:"), "spectrum tags are part of the content");
  assert.ok(scenes.includes("fx: 'ring'") && scenes.includes("fx: 'spin'") && scenes.includes("fx: 'pop'"), "animated icons");
});

test("marquee reuses shared building blocks and the global palette", async () => {
  const js = await read("studio-marquee.js");
  assert.ok(js.includes("vt-studio-split-left-spectrum-tag"));
  assert.ok(js.includes("StudioIcon"));
  assert.ok(js.includes("GLOBAL_PALETTE_HEX"));
  assert.doesNotMatch(js, /#[0-9a-f]{6}(?![0-9a-z])/i, "no hard-coded palette hex values");
  assert.ok(js.includes("data-size"));
  assert.ok(js.includes("sizeTierScope = 'composition'"));
  assert.ok(js.includes("ResizeObserver"));
  assert.ok(js.includes("--sc-marquee-distance"));
});

test("marquee is registered in Unique Designs and loaded before the library registry", async () => {
  const groups = await read("library-groups.js");
  const html = await read("index.html");
  const unique = groups.slice(groups.indexOf('id: "unique-designs"'), groups.indexOf('id: "overlays-feedback"'));
  assert.ok(unique.includes('[data-primitive="StudioMarquee"]'));
  assert.ok(unique.includes("StudioMarquee: "));
  const css = html.indexOf('href="./studio-marquee.css"');
  const script = html.indexOf('src="./studio-marquee.js"');
  assert.ok(css > html.indexOf('href="./studio-scroll-strip.css"'));
  assert.ok(script > html.indexOf('src="./app.js"'));
  assert.ok(script < html.indexOf('src="./library-groups.js"'));
});

test("the V4 source and stacked Mini specimen are preserved and indexed", async () => {
  const index = await read("reference-html/README.md");
  const uniqueIndex = await read("reference-html/unique-designs/README.md");
  const html = await read("reference-html/unique-designs/viewtube-v4-marquis-source-2026-12-30.html");
  const stacked = await read("reference-html/unique-designs/marquee-style-sections-stacked-mini-2026-12-30.html");
  assert.ok(index.includes("unique-designs/viewtube-v4-marquis-source-2026-12-30.html"));
  assert.ok(html.includes("V4 marquee"));
  assert.ok(index.includes("unique-designs/marquee-style-sections-stacked-mini-2026-12-30.html"));
  assert.ok(uniqueIndex.includes("marquee-style-sections-stacked-mini-2026-12-30.html"));
  assert.ok(stacked.includes("Stacked · Standard over Mini"));
  assert.ok(stacked.includes("animation-duration:12s"));
});

test("marquee includes distinct snap-reference scene treatments", async () => {
  const css = await read("studio-marquee.css");
  const js = await read("studio-marquee.js");
  for (const variant of ["contrast", "outline", "soft", "reverse", "glow"]) {
    assert.ok(css.includes("sc-marquee__scene--" + variant), "missing " + variant + " scene treatment");
    assert.ok(js.includes("variant: '" + variant + "'"), "missing " + variant + " scene assignment");
  }
});

test("stacked marquee uses a canonical Mini child lane and a faster independent track", async () => {
  const css = await read("studio-marquee.css");
  const js = await read("studio-marquee.js");
  assert.ok(css.includes(".sc-marquee--stacked"));
  assert.ok(css.includes("data-size=\"mini\""));
  assert.ok(js.includes("variant = 'standard'"));
  assert.ok(js.includes("sc-marquee__mini-viewport"));
  assert.ok(js.includes("MINI_SPEED_MULTIPLIER"));
  assert.ok(js.includes("studio-marquee-stacked"));
});

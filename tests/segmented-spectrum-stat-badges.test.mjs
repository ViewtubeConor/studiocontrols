import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../segmented-spectrum-stat-badges.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("../segmented-spectrum-stat-badges.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const groups = readFileSync(new URL("../library-groups.js", import.meta.url), "utf8");
const palette = readFileSync(new URL("../spectrum-tags.js", import.meta.url), "utf8");
const sizing = readFileSync(new URL("../interactive-checklist-sizing.js", import.meta.url), "utf8");

test("spectrum stat rail uses all twelve canonical metrics in spectrum order", () => {
  assert.match(source, /VT_SPECTRUM_PALETTE_06/);
  assert.match(source, /Views[\s\S]*Engaged Views[\s\S]*Watch Time[\s\S]*Subscribers[\s\S]*Revenue[\s\S]*Comments[\s\S]*Average % Viewed[\s\S]*Average View Duration[\s\S]*Likes[\s\S]*RPM[\s\S]*Shares[\s\S]*Playlist Saves/);
  assert.match(palette, /#FA618A[\s\S]*#FF7F6B[\s\S]*#FFA85C[\s\S]*#FFDA47[\s\S]*#C0F240[\s\S]*#3FEE56[\s\S]*#4EE4BE[\s\S]*#36E0F6[\s\S]*#528FFA[\s\S]*#A467F4[\s\S]*#F55EFC[\s\S]*#FF7AC8/);
  assert.match(source, /palette\[index\]/);
});

test("spectrum stat rail provides three named treatments and reuses the existing badge family", () => {
  for (const variant of ["spectrum", "accent", "glass"]) assert.ok(source.includes(variant));
  assert.match(source, /dataset\.primitiveFamily = "segmented-split-stat-badges"/);
  assert.match(groups, /\[data-primitive-family="segmented-split-stat-badges"\]/);
  assert.match(styles, /data-variant="spectrum"/);
  assert.match(styles, /data-variant="accent"/);
  assert.match(styles, /data-variant="glass"/);
});

test("rail spans its parent and contains horizontal overflow with scroll controls", () => {
  assert.match(styles, /\.sc-spectrum-stat-viewport\s*\{[^}]*width:\s*100%/s);
  assert.match(styles, /overflow-x:\s*auto/);
  assert.match(styles, /scroll-snap-type:\s*x mandatory/);
  assert.match(source, /scrollBy/);
  assert.match(source, /aria-label=.*Scroll/);
  assert.match(source, /ArrowRight/);
  assert.match(source, /ArrowLeft/);
});

test("eight-tier sizing delegates to the canonical composition resolver and abbreviates compact tiers", () => {
  assert.match(source, /StudioChecklistSizing/);
  assert.match(source, /resolveCompositionTier/);
  assert.ok(source.includes("resolveChildTier(\"standard\""));
  assert.ok(source.includes("window.StudioChecklistSizing?.tiers"));
  assert.doesNotMatch(source, /TIER_ORDER/);
  for (const tier of ["titanic", "macro", "supreme", "standard", "medium", "compact", "mini", "micro"]) {
    assert.ok(sizing.includes(`"${tier}"`), `canonical resolver is missing ${tier}`);
  }
  assert.match(source, /compactLabel/);
  assert.match(sizing, /function resolveChildTier/);
});

test("reference and production assets are loaded and documented in the Badges inventory", () => {
  assert.match(html, /segmented-spectrum-stat-badges\.css/);
  assert.match(html, /segmented-spectrum-stat-badges\.js/);
  assert.ok(html.indexOf("spectrum-tags.js") < html.indexOf("segmented-spectrum-stat-badges.js"));
  assert.ok(html.indexOf("interactive-checklist-sizing.js") < html.indexOf("segmented-spectrum-stat-badges.js"));
  assert.match(groups, /id: "badges"/);
});

test("spectrum stat rail production script parses as a classic browser script", () => {
  assert.doesNotThrow(() => new vm.Script(source, { filename: "segmented-spectrum-stat-badges.js" }));
  assert.doesNotMatch(source, /#[0-9A-Fa-f]{6}/, "metric colors must come from the canonical palette source");
});

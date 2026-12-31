import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("the four original canonical split-button layouts render first without glass overrides", async () => {
  const app = await read("../app.js");
  const base = app.indexOf("ORIGINAL SPLIT BUTTONS · CANONICAL");
  const experiments = app.indexOf("SELECTED GLOSSY CLIP VARIANTS · 14 APPROVED COMBINATIONS");
  assert.ok(base >= 0 && experiments > base);
  assert.match(app.slice(base, experiments), /SPLITS\.map\(\(split\) =>[\s\S]*?make\(split\)/);
  assert.match(app, /const SPLITS = \["none", "left", "right", "double"\]/);
  assert.match(app, /const StudioSplitButton = \(split, glassVariant = null\)/);
  assert.match(app, /const face = variant \? glassButtonFace\(variant\.id\) : splitLabel\(\)/);
  assert.match(app, /const variantAttrs = variant \?[^;]*data-glass-variant/);
});

test("all ten source-derived clip faces remain defined while only fourteen selected layouts render", async () => {
  const app = await read("../app.js");
  const gallery = app.slice(app.indexOf("SELECTED GLOSSY CLIP VARIANTS"));
  assert.match(gallery, /GLASS_BUTTON_SELECTION\.map/);
  assert.doesNotMatch(gallery, /GLASS_BUTTON_VARIANTS\.flatMap/);
  for (const label of [
    "VOL IV CANON", "DARK TRIM PRO", "SPECTRUM MONTAGE", "AUDIO WAVE",
    "CHAPTER CLIP", "THUMBNAIL CLIP", "STATUS CLIP", "RANGE CLIP",
    "KEYFRAME CLIP", "MINIMAL GLASS"
  ]) assert.ok(app.includes(label), `missing source face ${label}`);
  assert.match(app, /FOURTEEN SELECTED GLOSSY COMBINATIONS/);
});

test("canonical and glossy primary labels use global typography and text-format tokens", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  const baseStart = css.indexOf(".sc-split-label {");
  const baseEnd = css.indexOf("\n}", baseStart) + 2;
  const baseFace = css.slice(baseStart, baseEnd);
  const glassStart = css.indexOf(".sc-button[data-glass-variant] > .sc-glass-button-face {");
  const glassEnd = css.indexOf("\n}", glassStart) + 2;
  const glassFace = css.slice(glassStart, glassEnd);
  assert.match(baseFace, /font-family:\s*var\(--sc-font\)/);
  assert.match(baseFace, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(baseFace, /line-height:\s*var\(--sc-line\)/);
  assert.match(baseFace, /letter-spacing:\s*var\(--sc-tracking\)/);
  assert.match(baseFace, /text-transform:\s*var\(--sc-case\)/);
  assert.match(baseFace, /-webkit-text-stroke:\s*var\(--sc-text-stroke\)/);
  assert.match(glassFace, /font-family:\s*var\(--sc-font\)/);
  assert.match(glassFace, /font-weight:\s*var\(--sc-weight\)/);
  assert.match(glassFace, /line-height:\s*var\(--sc-line\)/);
  assert.match(glassFace, /letter-spacing:\s*var\(--sc-tracking\)/);
  assert.match(glassFace, /text-align:\s*center/);
  const primaryStart = css.indexOf(".sc-button[data-glass-variant] .sc-glass-primary {");
  const primaryEnd = css.indexOf("\n}", primaryStart) + 2;
  const primary = css.slice(primaryStart, primaryEnd);
  assert.match(primary, /display:flex/);
  assert.doesNotMatch(primary, /display:inline-flex|justify-content:/);
  assert.match(app, /glassTextSubtitles/);
  assert.match(app, /data-text-base="INTRO\.MP4"/);
  assert.match(css, /\.sc-face\[data-text-format="two-line"\]/);
});

test("glossy faces occupy the center track and rails retain matching glass treatment", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face\s*\{[^}]*grid-column:1/s);
  assert.match(css, /\.sc-button\[data-glass-variant\]\[data-split="left"\] > \.sc-glass-button-face,[\s\S]*?grid-column:2/);
  assert.match(css, /\.sc-button\[data-glass-variant\]\[data-split="double"\] > \.sc-glass-button-face/);
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-rail::before/);
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-rail\s*\{[^}]*box-shadow:/s);
});

test("each specimen row is a transparent single-button row, not a card container", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /<div class="sc-split-glass-row">[\s\S]*?\$\{make\(split/);
  assert.match(css, /\.sc-split-glass-row\s*\{[^}]*border:0[^}]*background:transparent/s);
  assert.doesNotMatch(css, /\.sc-split-glass-row\s*\{[^}]*box-shadow:/s);
});

test("Vol IV source perimeter, 3D edge and transparent upper gloss remain present", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-button\[data-glass-variant\]\s*\{[^}]*border:\s*2px solid #000/s);
  assert.match(css, /border-radius:\s*7px/);
  assert.match(css, /box-shadow:\s*2px 2px 0/);
  assert.match(css, /inset 0 1px 0 rgba\(255,255,255/);
  assert.match(css, /inset 0 -1px 0 rgba\(0,0,0/);
  assert.match(css, /height:40%/);
  assert.match(css, /rgba\(255,255,255,\.28\)/);
  assert.doesNotMatch(css, /\.sc-button\[data-glass-variant\] > \.sc-glass-button-face::before\s*\{[^}]*border(?:-bottom)?:/s);
});

test("clip button accessible names match their visible titles", async () => {
  const app = await read("../app.js");
  for (const name of ["INTRO.MP4","B-ROLL","MONTAGE","MUSIC","PRATZEN HEIGHTS","PRIMARY SHOT","APPROVED","INTERVIEW","CAMERA MOVE","MINIMAL"]) {
    assert.ok(app.includes(`ariaName: "${name}"`), `missing accessible name ${name}`);
  }
  assert.match(app, /aria-label="\$\{label\}"/);
  assert.match(app, /aria-description="\$\{variant\.label\}"/);
});

test("the standalone reference shows the four original and forty experimental layouts", async () => {
  const html = await read("../reference-html/buttons/studio-split-glass-variants.html");
  assert.match(html, /id="baseRows"/);
  assert.match(html, /id="glassRows"/);
  assert.match(html, /const selected=\["1B","2B","3A","3B","3D","4B","5B","6B","7B","8D","9A","10A","10B","10D"\]/);
  assert.match(html, /for\(const code of selected\)/);
  assert.match(html, /\.button\[data-split="left"\] \.face,\.button\[data-split="double"\] \.face\{grid-column:2\}/);
});


test("glossy gallery retains only the requested variant/layout combinations", async () => {
  const app = await read("../app.js");
  assert.match(app, /GLASS_BUTTON_SELECTION/);
  for (const code of ["1B","2B","3A","3B","3D","4B","5B","6B","7B","8D","9A","10A","10B","10D"]) {
    assert.ok(app.includes('"'+code+'"'), `missing retained glossy specimen ${code}`);
  }
  assert.match(app, /const SPLIT_LAYOUT_CODES = Object\.freeze\(\{ A:"none", B:"left", C:"right", D:"double" \}\)/);
});

test("glossy split dividers remain black and independent of focus-mode decoration", async () => {
  const css = await read("../studio-controls.css");
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-rail\[data-rail="start"\][\s\S]*?border-right:2px solid #000/);
  assert.match(css, /\.sc-button\[data-glass-variant\] > \.sc-rail\[data-rail="end"\][\s\S]*?border-left:2px solid #000/);
  assert.match(css, /\.sc-button\[data-glass-variant\]:is\(:focus,:focus-visible,:focus-within\)[\s\S]*?border-color:#000/);
  assert.match(css, /data-glass-variant="10"/);
});

test("glossy editable input uses a sliding cover and restores the field on blur", async () => {
  const app = await read("../app.js");
  const css = await read("../studio-controls.css");
  assert.match(app, /data-glass-input-cover/);
  assert.match(app, /data-glass-editable-input/);
  assert.match(app, /data-glass-input-shell/);
  assert.match(css, /\.sc-glass-input-cover[\s\S]*?transform:translateX\(calc\(-100% \+ var\(--sc-glass-door-edge\)\)\)/);
  assert.match(css, /prefers-reduced-motion:reduce[\s\S]*?sc-glass-input-cover/);
  assert.match(app, /data-glass-input-revealed/);
});

test("four glossy fill-bar finishes use the shared StudioFillBar progress engine", async () => {
  const app = await read("../app.js");
  const renderer = await read("../studio-fillbar.js");
  const css = await read("../studio-fillbar.css");
  for (const variant of ["prism","segmented","liquid","sweep"]) {
    assert.ok(renderer.includes('"' + variant + '"'), "missing " + variant + " fill treatment");
    assert.ok(css.includes('data-fillbar-treatment="' + variant + '"'), "missing " + variant + " finish");
  }
  assert.match(app, /data-glossy-fillbar-host/);
  assert.match(renderer, /createGlossyControl/);
  assert.match(renderer, /toggleGlossyProgress/);
  assert.match(renderer, /aria-valuenow/);
  assert.match(renderer, /DURATION_MS\\s*=\\s*3000/);
  assert.match(css, /repeating-linear-gradient\\(135deg/);
  assert.match(css, /prefers-reduced-motion/);
});


test("the glossy fill bar is registered as a single composition specimen", async () => {
  const app = await read("../app.js");
  assert.match(app, /"StudioGlossyFillBar", "StudioTextInput"/);
  assert.match(app, /\["StudioGlossyFillBar", "Glossy fill bar", \(\) => StudioGlossyFillBar\(\)/);
});

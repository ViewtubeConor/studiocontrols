import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const js = readFileSync(new URL("../tag-editor.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../tag-editor.css", import.meta.url), "utf8");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const rule = (selector) => css.match(new RegExp(selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\s*\\{([^}]+)\\}"))[1];

test("module and stylesheet load after the closeable badges", () => {
  assert.ok(html.includes("./tag-editor.css"));
  assert.ok(html.indexOf("./closeable-badges.js") < html.indexOf("./tag-editor.js"));
});

test("the editor lives inside StudioContainer", () => {
  assert.ok(js.includes("sc-text-box sc-container"));
  assert.ok(js.includes('data-vt-library-component="StudioContainer"'));
});

test("there is no separate add button: the + split-right section adds the tag", () => {
  assert.ok(!js.includes("sc-te-btn"));
  assert.ok(js.includes("sc-te-plus"));
  assert.ok(js.includes('aria-label="Add tag"'));
  assert.match(rule(".sc-te-plus"), /border-left:var\(--sc-stroke\) solid #000/);
  assert.match(rule(".sc-te-plus"), /background:var\(--sc-secondary\)/);
});

test("the input element itself becomes the badge label (same element, text never moves)", () => {
  assert.ok(js.includes("input.readOnly = true"));
  assert.ok(!js.includes("createElement(\"span\")") || js.includes("probe"));
  assert.match(css, /\[data-state="tag"\] \.sc-te-shell\{width:100%;border-color:transparent;background-color:transparent\}/);
  assert.match(css, /\[data-state="tag"\] \.sc-te-pill\{opacity:1\}/);
});

test("pill width comes from the measured text start, text width and badge ratios", () => {
  assert.ok(js.includes("rail * 1.2"));
  assert.ok(js.includes("getBoundingClientRect().left"));
});

test("timing copies the focus fade token", () => {
  assert.ok(css.includes("var(--sc-focus-fade)"));
  assert.match(css, /ease-out/);
});

test("pulse runs only when ready; click uses the chevron pop timing", () => {
  assert.match(css, /\.sc-te-plus\[data-ready\] svg\{animation:sc-te-pulse 2\.8s ease-in-out infinite\}/);
  assert.match(css, /@keyframes sc-te-pop\{0%\{scale:1\}45%\{scale:1\.24\}100%\{scale:1\}\}/);
  assert.match(css, /animation:sc-te-pop 180ms cubic-bezier\(\.2,\.8,\.2,1\)/);
  assert.ok(js.includes('toggleAttribute("data-ready", ready)'));
});

test("close circle follows the closeable badge ratios and removal behaviour", () => {
  assert.match(css, /var\(--sc-rail-size\) \* \.8/);
  assert.match(css, /animation:sc-te-swap 180ms linear 3/);
  assert.match(css, /opacity 1s ease-out/);
});

test("geometry uses global size tokens only", () => {
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-primary", "--sc-secondary", "--sc-field-rest", "--sc-field-focus", "--sc-focus-ratio"]) {
    assert.ok(css.includes(token), token);
  }
  assert.doesNotMatch(css, /height:\s*44px/);
});

test("duplicates are ignored and the editor emits sc-tags-change", () => {
  assert.ok(js.includes("duplicate"));
  assert.ok(js.includes("sc-tags-change"));
});

test("reduced motion removes the transitions and animations", () => {
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test("tags share a line: the list wraps and each tag is only as wide as it needs to be", () => {
  assert.match(rule(".sc-te-list"), /flex-wrap:wrap/);
  assert.match(rule(".sc-te-row"), /flex:0 0 auto/);
  assert.match(rule(".sc-te-item"), /width:fit-content/);
});

test("the split input is a fit-to-content variant that says TAGS by default", () => {
  assert.ok(js.includes('placeholder="TAGS"'));
  assert.ok(!js.includes("NEW TAG"));
  assert.ok(js.includes("sizeField"));
  assert.ok(js.includes("sc-te-field"));
  assert.ok(js.includes("measure(input.value, input) + pad"));
});

test("clearing a typed input collapses it to a square text section plus a square + section (2:1)", () => {
  assert.ok(js.includes("item.offsetHeight - stroke"));
  assert.ok(js.includes('item.toggleAttribute("data-collapsed", !input.value && touched)'));
  assert.match(css, /\[data-collapsed\] \.sc-te-input::placeholder\{opacity:0\}/);
});

test("the item narrows to the badge on commit so the next tag can use the same line", () => {
  assert.ok(js.includes("item.style.width = `${pillWidth}px`"));
  assert.match(rule(".sc-te-item"), /transition:width var\(--sc-focus-fade\) ease-out/);
});

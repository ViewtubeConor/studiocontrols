import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

// The primitive only touches the DOM in create(); markup() is pure, so it can run in Node.
const loadMarkup = async () => {
  const source = await read("../studio-button.js");
  const sandbox = {};
  new Function("globalThis", source)(sandbox);
  return sandbox.StudioButton.markup;
};

test("StudioButton is a shared module loaded before its first consumer", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('src="./studio-button.js"'));
  assert.ok(html.indexOf('src="./studio-button.js"') < html.indexOf('src="./playlist-dropdown.js"'));
  const js = await read("../studio-button.js");
  assert.match(js, /globalThis\.StudioButton = Object\.freeze\(\{ create: createButton, markup: buttonMarkup \}\)/);
});

test("StudioButton owns one perimeter with the shared split-shell button anatomy and no rails", async () => {
  const markup = await loadMarkup();
  const html = markup({ label: "CREATE" });
  assert.match(html, /^<button class="sc-control sc-split-shell sc-split-control sc-button sc-studio-button"/);
  assert.match(html, /data-geometry="shared-split"/);
  assert.match(html, /data-vt-studio-button="true"/);
  assert.match(html, /data-vt-studio-split="none"/);
  assert.match(html, /data-split="none"/);
  assert.doesNotMatch(html, /sc-rail|data-vt-split-icon-section/);
  assert.equal(html.match(/<button/g).length, 1, "a single native button owns the perimeter");
  assert.match(html, /<span class="sc-split-label sc-face" data-vt-studio-button-face><span data-studio-button-label>CREATE<\/span><\/span>/);
});

test("StudioButton face keeps the shared label hook and an optional two-line variant", async () => {
  const markup = await loadMarkup();
  const single = markup({ label: "CREATE" });
  assert.match(single, /data-studio-button-label/);
  assert.doesNotMatch(single, /data-text-format="two-line"/);
  const twoLine = markup({ label: "APPLY", subtitle: "TAGS" });
  assert.match(twoLine, /data-text-format="two-line"/);
  assert.match(twoLine, /<span class="sc-text-title" data-studio-button-label>APPLY<\/span>/);
  assert.match(twoLine, /<span class="sc-text-subtitle">TAGS<\/span>/);
  assert.match(twoLine, /aria-label="APPLY TAGS"/);
});

test("StudioButton forwards type, size, disabled state, extra attributes and escapes text", async () => {
  const markup = await loadMarkup();
  const html = markup({
    label: 'SAY "HI" & <BYE>',
    type: "submit",
    size: "compact",
    disabled: true,
    attributes: { "data-create": "", "data-flag": true, "data-skip": false },
  });
  assert.match(html, /type="submit"/);
  assert.match(html, /data-size="compact"/);
  assert.match(html, / disabled /);
  assert.match(html, / data-create/);
  assert.match(html, / data-flag/);
  assert.doesNotMatch(html, /data-skip/);
  assert.match(html, /SAY &quot;HI&quot; &amp; &lt;BYE&gt;/);
  assert.match(html, /aria-label="SAY &quot;HI&quot; &amp; &lt;BYE&gt;"/);
});

test("StudioButton omits aria-label when there is no accessible text and parses as valid JavaScript", async () => {
  const markup = await loadMarkup();
  assert.doesNotMatch(markup({}), /aria-label/);
  const path = fileURLToPath(new URL("../studio-button.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

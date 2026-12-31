import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("PK1 CSS derives geometry from shared tier tokens only", async () => {
  const css = await read("../pk1-twin-ledger.css");
  for (const hook of ['.sc-pk1-half[data-side="A"]', '.sc-pk1-half[data-side="B"]', ".sc-pk1-rail", ".sc-pk1-body", "--sc-split-rail-track"]) {
    assert.ok(css.includes(hook), "missing " + hook);
  }
  assert.doesNotMatch(css, /data-size=/, "no tier overrides");
  assert.doesNotMatch(css, /--sc-(micro|mini|compact|medium|standard|supreme|macro|titanic)-/, "no tier constants");
});

test("PK1 reuses the canonical thumbnail container and center StudioRectSwitch", async () => {
  const js = await read("../pk1-twin-ledger.js");
  for (const hook of ["window.StudioThumbnailContainer", "window.StudioRectSwitch", 'layout: "center"', 'startText: "A"', 'endText: "B"', "window.StudioPK1TwinLedger", "createSplit", "createSwitch", 'data.split = "double"'.replace("data.", "head.dataset.")]) {
    assert.ok(js.includes(hook), "missing " + hook);
  }
});

test("PK1 is wired into index.html after its dependencies", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('href="./pk1-twin-ledger.css"'));
  const at = (name) => html.indexOf('src="./' + name + '"');
  assert.ok(at("pk1-twin-ledger.js") > at("studio-thumbnail-container.js"));
  assert.ok(at("pk1-twin-ledger.js") > at("rect-switch.js"));
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("colored and black side labels live in the Field Labels subgroup, not standalone Elements entries", async () => {
  const groups = await read("library-groups.js");
  const elements = groups.slice(groups.indexOf('id: "elements"'), groups.indexOf('id: "modules"'));
  assert.ok(elements.includes('[data-primitive="StudioFieldLabel"]'));
  assert.doesNotMatch(elements, /StudioColoredSideLabel|StudioBlackSideLabel/);
  const js = await read("side-labels.js");
  assert.match(js, /StudioFieldLabel/);
  assert.match(js, /Colored Side Label|COLORED SIDE LABEL/);
  assert.match(js, /Black Side Label|BLACK SIDE LABEL/);
  assert.doesNotMatch(js, /primitive:"StudioColoredSideLabel"|primitive:"StudioBlackSideLabel"/);
});

test("side-label text area, text box and container designs are variants of their native families", async () => {
  const js = await read("side-labels.js");
  for (const factory of ["StudioContainer(", "StudioTextBox(", "StudioTextArea("]) assert.ok(js.includes(factory), factory);
  assert.match(js, /StudioTextArea/);
  assert.match(js, /StudioTextBox/);
  assert.match(js, /StudioContainer/);
  assert.match(js, /L7 SPINE/);
  assert.match(js, /L24 EDGE TAPE/);
  assert.match(js, /NOTES/);
  assert.match(js, /SCRIPT/);
  assert.match(js, /htmlFor/);
});

test("colored spine and black edge-tape label treatments reuse global geometry and tier typography", async () => {
  const css = await read("side-labels.css");
  assert.match(css, /background:\s*var\(--sc-secondary\)/);
  assert.match(css, /background:\s*#000/);
  assert.match(css, /color:\s*#fff/);
  assert.match(css, /border:\s*var\(--sc-stroke\) solid var\(--sc-border\)/);
  assert.match(css, /border-radius:\s*var\(--sc-radius\)/);
  assert.match(css, /font-family:\s*var\(--sc-font\)/);
  assert.match(css, /writing-mode:\s*vertical-rl/);
  assert.doesNotMatch(css, /!important/);
});

test("side-label assets load before library grouping and Field Labels remains the labels owner", async () => {
  const fields = await read("field-labels.js");
  const html = await read("index.html");
  assert.doesNotMatch(fields, /side\("spine"|side\("tape"/);
  assert.ok(html.includes('href="./side-labels.css"'));
  assert.ok(html.indexOf("./app.js") < html.indexOf("./side-labels.js"));
  assert.ok(html.indexOf("./field-labels.js") < html.indexOf("./side-labels.js"));
  assert.ok(html.indexOf("./side-labels.js") < html.indexOf("./library-groups.js"));
});

test("Vault Asset Grid star is available as a selected square icon button variant", async () => {
  const app = await read("app.js");
  const css = await read("studio-controls.css");
  assert.match(app, /icon:"star",label:"VAULT ASSET GRID STAR"/);
  assert.ok(app.includes("m12 2.8 2.85 5.78 6.38.93"));
  assert.match(app, /effect:"toggle",preset:"asset-pin-star"/);
  assert.match(css, /data-icon-preset="asset-pin-star"/);
  assert.match(css, /fill:#000/);
  assert.match(css, /transform:scale\(1\.06\)/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("the retired Closable Badges family is absent from the library", () => {
  assert.doesNotMatch(html, /closable-badges\.js/);
  assert.doesNotMatch(html, /closeable-badges\.css/);
  assert.doesNotMatch(css, /\.sc-closable-badges|\.sc-closable-badge(?:__|\s|\[)/);
});

test("the removed family is not reintroduced through its former heading or specimen copy", () => {
  assert.doesNotMatch(html, /Closable Badges/);
  assert.doesNotMatch(css, /Closable badge specimens/);
});

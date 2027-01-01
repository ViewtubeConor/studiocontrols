import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("main Studio Controls page exposes the repository HTML index from the top header", async () => {
  const html = await read("../index.html");
  assert.match(html, /class="sc-html-index-button"[^>]*href="\.\/html-index\.html"/);
  assert.match(html, /HTML INDEX/);
});

test("repository HTML index discovers every HTML file from the recursive Git tree", async () => {
  const html = await read("../html-index.html");
  assert.match(html, /api\.github\.com\/repos\/ViewtubeConor\/studiocontrols\/git\/trees\/main\?recursive=1/);
  assert.match(html, /\.html\$\/i/);
  assert.match(html, /encodeURIComponent/);
  assert.match(html, /target="_blank"/);
});

test("repository HTML index supports filtering and reports loading and failure states", async () => {
  const html = await read("../html-index.html");
  assert.match(html, /id="html-search"/);
  assert.match(html, /aria-live="polite"/);
  assert.match(html, /Loading HTML files/);
  assert.match(html, /Unable to load the repository HTML index/);
});

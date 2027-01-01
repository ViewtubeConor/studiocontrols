import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("HTML index uses one alphabetized file selector and an inline same-page preview", async () => {
  const html = await read("../html-index.html");
  assert.match(html, /id="html-file-select"/);
  assert.match(html, /id="html-preview"/);
  assert.match(html, /sort\(\(a, b\) => a\\.name\\.localeCompare/);
  assert.match(html, /html-preview\.src\s*=/);
  assert.doesNotMatch(html, /html-index-group|html-index-groups/);
});

test("HTML index exposes exactly 25 single-word spectrum tags", async () => {
  const html = await read("../html-index.html");
  const tagBlock = html.match(/const TAGS = \[([\s\S]*?)\];/);
  assert.ok(tagBlock, "tag vocabulary must be explicit");
  const tags = [...tagBlock[1].matchAll(/"([A-Za-z]+)"/g)].map((match) => match[1]);
  assert.equal(tags.length, 25);
  assert.equal(new Set(tags).size, 25);
  assert.ok(tags.every((tag) => /^[A-Za-z]+$/.test(tag)));
  assert.match(html, /data-tag-mode/);
  assert.match(html, /ANY/);
  assert.match(html, /ALL/);
});

test("tag filter is positioned in a quarter-width upper-left column and supports multi-tag selection", async () => {
  const html = await read("../html-index.html");
  assert.match(html, /html-index-filter-layout/);
  assert.match(html, /grid-template-columns:\s*minmax\(0,1fr\)\s+3fr/);
  assert.match(html, /id="tag-filter"/);
  assert.match(html, /type="checkbox"/);
  assert.match(html, /id="tag-mode"/);
});

test("tag assignments are derived per HTML file and filter options update the file selector", async () => {
  const html = await read("../html-index.html");
  assert.match(html, /function tagsForFile/);
  assert.match(html, /selectedTags/);
  assert.match(html, /selectedTags\.every/);
  assert.match(html, /selectedTags\.some/);
  assert.match(html, /renderFileOptions/);
});

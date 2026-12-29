import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("word controls and toggles have a dedicated top-level library group", async () => {
  const groups = await read("../library-groups.js");
  const app = await read("../app.js");

  assert.match(groups, /id:\s*"word-controls-toggles"/);
  assert.match(groups, /title:\s*"Word controls and toggles"/);
  assert.match(groups, /\[data-primitive-family="word-toggles"\]/);
  const wordToggleFactory = await read("../word-toggle-controls.js");
  assert.match(wordToggleFactory, /sc-word-toggle-library/);
  assert.equal((groups.match(/\.sc-word-toggle-library/g) || []).length, 0, "the specimen class must not be registered as a second selector for the same node");
  assert.match(groups, /\[data-primitive-family="word-toggle-controls"\]/);
  assert.match(app, /\["word-controls-toggles",\s*"WORD CONTROLS & TOGGLES"\]/);
});

test("switches and toggles group keeps binary and rectangular switches separate", async () => {
  const groups = await read("../library-groups.js");
  const controlsGroup = groups.match(/id:\s*"controls"[\s\S]*?\n\s*\},/);
  assert.ok(controlsGroup, "switches and toggles group must remain");
  assert.match(controlsGroup[0], /binary-controls/);
  assert.match(controlsGroup[0], /rect-switch/);
  assert.doesNotMatch(controlsGroup[0], /word-toggles|word-toggle-controls|sc-word-toggle-library/);
});

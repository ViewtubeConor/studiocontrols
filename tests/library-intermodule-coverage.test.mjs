import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("every additional library section is assigned to an intermodule group", async () => {
  const groups = await read("../library-groups.js");
  const wordToggles = await read("../word-toggle-controls.js");
  assert.match(wordToggles, /sc-word-toggle-library/);
  assert.match(groups, /\[data-primitive-family="word-toggle-controls"\]/);
  assert.doesNotMatch(groups, /\.sc-word-toggle-library/);
  assert.match(groups, /data-primitive-family=["']publish-bar["']/);
  assert.match(groups, /data-primitive-family=["']vault-asset-list-filmstrip["']/);
  assert.match(groups, /function classifyUnassignedSection/);
  assert.match(groups, /unassigned\.forEach\(\(section\) => \{/);
  assert.doesNotMatch(groups, /if \(unassigned\.length \|\| resolved\.some/);
});

test("the twelve-group organizer remains loaded after all specimen modules", async () => {
  const html = await read("../index.html");
  assert.match(html, /<script defer src="\.\/library-groups\.js"><\/script>/);
  assert.ok(html.indexOf('src="./library-groups.js"') > html.indexOf('src="./publish-bar.js"'));
});


test("a missing or newly added specimen cannot abort the twelve intermodule groups", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /function classifyUnassignedSection/);
  assert.match(groups, /resolved\[targetIndex\]\.nodes\.push\(section\)/);
  assert.doesNotMatch(groups, /if \(resolved\.some\(\(group\) => group\.nodes\.some\(\(node\) => !node\)\)\)[\s\S]{0,400}return;/);
  assert.doesNotMatch(groups, /id: "additional-components"/);
  assert.equal((groups.match(/id: "(buttons|text-fields|elements|overlays-feedback|modules|number-controls|controls|word-controls-toggles|dropdowns|tags|badges|compositions)"/g) || []).length, 12);
});

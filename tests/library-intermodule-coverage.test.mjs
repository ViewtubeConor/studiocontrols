import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("every additional library section is assigned to an intermodule group", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /\.sc-word-toggle-library/);
  assert.match(groups, /data-primitive-family=["']publish-bar["']/);
  assert.match(groups, /id: "additional-components"/);
  assert.match(groups, /if \(unassigned\.length\) \{/);
  assert.doesNotMatch(groups, /if \(unassigned\.length \|\| resolved\.some/);
});

test("the seven-group organizer remains loaded after all specimen modules", async () => {
  const html = await read("../index.html");
  assert.match(html, /<script defer src="\.\/library-groups\.js"><\/script>/);
  assert.ok(html.indexOf('src="./library-groups.js"') > html.indexOf('src="./publish-bar.js"'));
});

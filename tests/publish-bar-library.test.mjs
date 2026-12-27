import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Publisher Bar is mounted exactly once in the Dropdowns library group", async () => {
  const groups = await read("../library-groups.js");
  const publisher = await read("../publish-bar.js");

  const dropdowns = groups.match(/id: "dropdowns",[\\s\\S]*?specimens: \\[([\\s\\S]*?)\\n      \\]/);
  const compositions = groups.match(/id: "compositions",[\\s\\S]*?specimens: \\[([\\s\\S]*?)\\n      \\]/);

  assert.ok(dropdowns, "Dropdowns library group is defined");
  assert.ok(compositions, "Compositions library group is defined");
  assert.match(dropdowns[1], /\\[data-primitive-family="publish-bar"\\]/, "Publisher Bar must be mounted in Dropdowns");
  assert.doesNotMatch(compositions[1], /publish-bar/, "Publisher Bar must not be filed under Compositions");
  assert.equal((groups.match(/\\[data-primitive-family="publish-bar"\\]/g) || []).length, 1, "Publisher Bar must have one primary library registration");
  assert.match(publisher, /data-primitive-family = "publish-bar"|dataset\\.primitiveFamily = "publish-bar"/, "Publisher Bar must expose the family key consumed by library groups");
  assert.match(groups, /const specimenId = "sc-specimen-" \\+ specimenKey/, "Library creates stable specimen anchors from family keys");
});

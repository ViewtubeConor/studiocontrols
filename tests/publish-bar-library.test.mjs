import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Publisher Bar is mounted exactly once in the Compositions library group", async () => {
  const groups = await read("../library-groups.js");
  const publisher = await read("../publish-bar.js");

  const dropdowns = groups.match(/id: "dropdowns",[\s\S]*?specimens: \[([\s\S]*?)\n      \]/);
  const compositions = groups.match(/id: "compositions",[\s\S]*?specimens: \[([\s\S]*?)\n      \]/);

  assert.ok(dropdowns, "Dropdowns library group is defined");
  assert.ok(compositions, "Compositions library group is defined");
  assert.doesNotMatch(dropdowns[1], /publish-bar/, "Publisher Bar must not be filed as a dropdown-only specimen");
  assert.match(compositions[1], /\[data-primitive-family="publish-bar"\]/, "Publisher Bar must be mounted in the Compositions group");
  assert.equal((groups.match(/\[data-primitive-family="publish-bar"\]/g) || []).length, 1, "Publisher Bar must have one primary library registration");
  assert.doesNotMatch(groups, /Publisher Bar.*CROSS-LISTED|secondaryReferences:[\s\S]*?Publisher Bar/, "Publisher Bar must not create a duplicate cross-listed specimen");
  assert.match(publisher, /data-primitive-family = "publish-bar"|dataset\.primitiveFamily = "publish-bar"/, "Publisher Bar must expose the family key consumed by library groups");
  assert.match(groups, /const specimenId = "sc-specimen-" \+ specimenKey/, "Library creates stable specimen anchors from family keys");
});

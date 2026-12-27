import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("Publisher Bar is mounted exactly once in Dropdowns and does not open its popover before mounting", async () => {
  const groups = await read("../library-groups.js");
  const publisher = await read("../publish-bar.js");

  const groupBlock = (id) => {
    const start = groups.indexOf(`id: "${id}"`);
    const nextGroup = groups.indexOf("\\n    },", start);
    const end = nextGroup >= 0 ? nextGroup : groups.indexOf("\\n  ];", start);
    return start < 0 || end < 0 ? "" : groups.slice(start, end);
  };

  const dropdowns = groupBlock("dropdowns");
  const compositions = groupBlock("compositions");
  assert.match(dropdowns, /\\[data-primitive-family="publish-bar"\\]/);
  assert.doesNotMatch(compositions, /publish-bar/);
  assert.equal((groups.match(/\\[data-primitive-family="publish-bar"\\]/g) || []).length, 1);
  assert.match(publisher, /dataset\\.primitiveFamily = "publish-bar"/);
  assert.match(publisher, /const bar = create\\(\\{ open: false \\}\\)/,
    "Popover must not open while its trigger is detached from the document");
  assert.ok(publisher.indexOf("const bar = create({ open: false })") < publisher.indexOf("host.append(section)"));
  assert.ok(groups.includes('const specimenId = "sc-specimen-" + specimenKey'));
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("segmented controls are inventoried with Buttons, not the general Controls family", async () => {
  const groups = await read("../library-groups.js");
  const buttons = groups.match(/id: "buttons",[\s\S]*?specimens: \[([\s\S]*?)\]\s*}/)?.[1] || "";
  const controls = groups.match(/id: "controls",[\s\S]*?specimens: \[([\s\S]*?)\]\s*}/)?.[1] || "";
  assert.match(buttons, /StudioSegmentedControls/);
  assert.doesNotMatch(controls, /StudioSegmentedControls|segmented-controls/);
});

test("number controls own numeric counters, sliders, and the combined slider-number input", async () => {
  const groups = await read("../library-groups.js");
  const numberControls = groups.match(/id: "number-controls",[\s\S]*?specimens: \[([\s\S]*?)\]\s*}/)?.[1] || "";
  const controls = groups.match(/id: "controls",[\s\S]*?specimens: \[([\s\S]*?)\]\s*}/)?.[1] || "";
  assert.match(numberControls, /number-controls/);
  assert.match(numberControls, /sliders/);
  assert.match(numberControls, /slider-input/);
  assert.doesNotMatch(controls, /number-controls|sliders|slider-input/);
});

test("Publisher Bar is primarily a Dropdowns specimen and is not duplicated in Compositions", async () => {
  const groups = await read("../library-groups.js");
  const groupBlock = (id) => {
    const start = groups.indexOf(`id: "${id}"`);
    const nextGroup = groups.indexOf("\n    },", start);
    const end = nextGroup >= 0 ? nextGroup : groups.indexOf("\n  ];", start);
    return start < 0 || end < 0 ? "" : groups.slice(start, end);
  };
  const dropdowns = groupBlock("dropdowns");
  const compositions = groupBlock("compositions");
  assert.match(dropdowns, /publish-bar/);
  assert.doesNotMatch(compositions, /publish-bar/);
  assert.ok(groups.includes('const specimenId = "sc-specimen-" + specimenKey'));
  assert.doesNotMatch(groups, /librarySecondaryGroups/);
});
test("fallback classification routes segmented controls, numeric controls, and dropdown compositions to their primary families", async () => {
  const groups = await read("../library-groups.js");
  assert.ok(groups.includes('if (/button|segmented/.test(identity)) return groupIndex("buttons");'));
  assert.ok(groups.includes('if (/number|slider/.test(identity)) return groupIndex("number-controls");'));
  assert.ok(groups.includes('if (/dropdown|catalog|publish|location-input/.test(identity)) return groupIndex("dropdowns");'));
});

test("composition cross-references link to the primary specimen instead of duplicating its DOM", async () => {
  const groups = await read("../library-groups.js");
  assert.match(groups, /secondaryReferences/);
  assert.match(groups, /href = reference\.href/);
  assert.match(groups, /subgroup\.id = specimenId/);
  assert.match(groups, /primaryGroup\.open = true/);
  assert.match(groups, /target\.open = true/);
});

test("Overlays & Feedback owns the six overlay designs as one primary specimen", async () => {
  const groups = await read("../library-groups.js");
  const feedback = groups.match(/id: "overlays-feedback",[\s\S]*?specimens: \[([\s\S]*?)\]\s*}/)?.[1] || "";
  assert.match(feedback, /StudioOverlays/);
  assert.ok(groups.includes('if (/word/.test(identity)) return groupIndex("word-controls-toggles");'));
});


test("Elements subgroup numbering honors the explicit Rail Elements subgroup number", async () => {
  const groups = await read("../library-groups.js");
  assert.ok(groups.includes('subgroupNumber.textContent = node.dataset.subgroup || String(specimenIndex + 1).padStart(2, "0");'));
});

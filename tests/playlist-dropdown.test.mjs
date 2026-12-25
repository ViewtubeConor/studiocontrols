import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

test("playlist dropdown is loaded with its stylesheet and after the Studio foundation", async () => {
  const html = await read("../index.html");
  assert.ok(html.includes('href="./playlist-dropdown.css"'));
  assert.ok(html.includes('src="./playlist-dropdown.js"'));
  assert.ok(html.indexOf('src="./spectrum-tags.js"') < html.indexOf('src="./playlist-dropdown.js"'));
});

test("playlist dropdown exposes a reusable factory and controlled multi-select API", async () => {
  const js = await read("../playlist-dropdown.js");
  const runtime = await read("../legend-multi.js");
  assert.match(js, /createPlaylistDropdown/);
  assert.match(js, /selectedValues/);
  assert.match(js, /onSelectionChange/);
  assert.match(js, /setSelected/);
  assert.match(js, /getSelected/);
  assert.match(js, /root\.setPlaylists/);
  assert.match(runtime, /root\.destroy = \(\) => \{/);
});

test("creation input is the first row in the open menu and creates then selects a playlist", async () => {
  const js = await read("../playlist-dropdown.js");
  const runtime = await read("../legend-multi.js");
  assert.ok(js.indexOf("data-playlist-create-row") < js.indexOf("const menuBottom"));
  assert.match(runtime, /menu\.insertBefore\(topSlot, optionsHost\)/);
  assert.match(js, /data-playlist-name/);
  assert.match(js, /data-playlist-create/);
  assert.ok(js.includes("root.addItem({ value: created.id, label: created.title }, { select: true })"));
  assert.match(js, /onCreate/);
});

test("playlist names are trimmed, required, and duplicate names are rejected case-insensitively", async () => {
  const js = await read("../playlist-dropdown.js");
  assert.match(js, /trim\(\)/);
  assert.match(js, /toLocaleLowerCase/);
  assert.match(js, /already exists/i);
  assert.match(js, /disabled/);
});

test("menu supports filtering, clear selection, select all filtered, and empty states", async () => {
  const js = await read("../playlist-dropdown.js");
  for (const token of ["data-playlist-search", "data-playlist-clear", "data-playlist-select-visible", "No playlists found", "No matching playlists"]) {
    assert.ok(js.includes(token), token);
  }
});

test("dropdown supports keyboard operation, outside dismissal, and synchronized ARIA state", async () => {
  const js = await read("../playlist-dropdown.js");
  const runtime = await read("../legend-multi.js");
  for (const token of ["ArrowDown", "ArrowUp", "Home", "End", "Escape", "Enter", "pointerdown", "aria-expanded", "aria-selected", "aria-multiselectable"]) {
    assert.ok(runtime.includes(token), token);
  }
  assert.match(js, /StudioLegendMulti\.create\(/);
  assert.match(js, /root\.setSelected/);
});

test("playlist dropdown uses global Studio Controls geometry and avoids fixed control heights", async () => {
  const css = await read("../playlist-dropdown.css");
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-weight", "--sc-primary", "--sc-secondary"]) {
    assert.ok(css.includes(token), token);
  }
  assert.doesNotMatch(css, /height:\s*44px/);
  assert.doesNotMatch(css, /box-shadow:\s*[^n]/);
});

test("playlist module parses as valid JavaScript", async () => {
  const path = fileURLToPath(new URL("../playlist-dropdown.js", import.meta.url));
  const result = spawnSync(process.execPath, ["--check", path], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
});

test("playlist create row composes the Studio text input and the StudioButton primitive", async () => {
  const js = await read("../playlist-dropdown.js");
  const css = await read("../playlist-dropdown.css");
  assert.match(js, /inputField\(`playlist-name-\$\{nextFieldId\+\+\}`, "simple", "none"\)/);
  assert.match(js, /StudioButton\.markup\(\{/);
  assert.match(js, /label: "CREATE"/);
  assert.match(js, /type: "submit"/);
  assert.match(js, /attributes: \{ "data-playlist-create": "" \}/);
  assert.match(js, /\$\{nameField\}\s*\n\s*\$\{createButtonMarkup\}/);
  assert.doesNotMatch(js, /sc-playlist-input|sc-playlist-create-button/);
  assert.doesNotMatch(css, /\.sc-playlist-input|\.sc-playlist-create-button/);
});

test("playlist search field is the video catalog double-split search shell", async () => {
  const js = await read("../playlist-dropdown.js");
  const css = await read("../playlist-dropdown.css");
  assert.match(js, /inputField\(`playlist-search-\$\{nextFieldId\+\+\}`, "simple", "double"\)/);
  assert.match(js, /rail\("search", "start"\)/);
  assert.match(js, /rail\("scan-search", "end"\)/);
  assert.match(js, /icon\("x"\)/);
  assert.match(js, /icon\("search"\)/);
  assert.match(js, /data-playlist-search-clear/);
  assert.match(js, /data-playlist-search-go/);
  assert.match(css, /\.sc-playlist-search\s*\{[^}]*background:\s*var\(--sc-primary\)/s);
  assert.match(css, /\.sc-playlist-search \.sc-input-shell\s*\{\s*width:\s*100%/);
  assert.doesNotMatch(js, /sc-playlist-search-row/);
});

test("playlist create button swaps its face label without rebuilding the primitive", async () => {
  const js = await read("../playlist-dropdown.js");
  assert.match(js, /querySelector\("\[data-studio-button-label\]"\)/);
  assert.match(js, /setCreateLabel\("ADDING…"\)/);
  assert.match(js, /setCreateLabel\("CREATE"\)/);
  assert.doesNotMatch(js, /createButton\.textContent/);
});


test("playlist creation validation returns focus only on errors and does not auto-open the mobile keyboard", async () => {
  const js = await read("../playlist-dropdown.js");
  assert.ok(js.includes('setStatus("ENTER A PLAYLIST NAME");\n        nameInput.focus({ preventScroll: true });'));
  assert.ok(js.includes('setStatus("A PLAYLIST WITH THAT NAME ALREADY EXISTS");\n        nameInput.focus({ preventScroll: true });'));
  const successIndex = js.indexOf("CREATED AND SELECTED:");
  const successEnd = js.indexOf(";", successIndex);
  const success = js.slice(successIndex, successEnd);
  assert.notEqual(successIndex, -1);
  assert.doesNotMatch(success, /nameInput\.focus/);
  assert.ok(!js.includes('trigger.addEventListener("click", () => {\n      if (root.dataset.open === "true") searchInput.focus();'));
});

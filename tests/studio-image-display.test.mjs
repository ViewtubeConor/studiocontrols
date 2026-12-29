import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Studio Image Display exposes only the three supported aspect ratios and defaults to 16:9", async () => {
  const source = await read("studio-image-display.js");
  assert.ok(source.includes('"16:9"'));
  assert.ok(source.includes('"1:1"'));
  assert.ok(source.includes('"9:16"'));
  assert.match(source, /aspectRatio\s*=\s*"16:9"/);
  assert.ok(source.includes("Unsupported Studio Image Display aspect ratio"));
});

test("image display uses a canonical black inner frame and secondary outer stroke", async () => {
  const css = await read("studio-image-display.css");
  assert.ok(css.includes("var(--sc-secondary)"));
  assert.ok(css.includes("var(--sc-border)"));
  assert.ok(css.includes("var(--sc-radius)"));
  assert.ok(css.includes("var(--sc-stroke)"));
  assert.ok(css.includes("object-fit:cover"));
  assert.ok(css.includes("overflow:hidden"));
});

test("image display is loaded before the reusable Elements gallery and registered in Elements", async () => {
  const index = await read("index.html");
  const groups = await read("library-groups.js");
  const gallery = await read("studio-reusable-elements.js");
  assert.ok(index.includes('href="./studio-image-display.css"'));
  assert.ok(index.includes('src="./studio-image-display.js"'));
  assert.ok(index.indexOf("studio-image-display.js") < index.indexOf("studio-reusable-elements.js"));
  assert.ok(groups.includes('[data-primitive="StudioReusableElements"]'));
  assert.ok(gallery.includes("StudioImageDisplay.create"));
  assert.ok(gallery.includes("image-display"));
});

test("image display contract documents YouTube landscape, square and Shorts formats", async () => {
  const guide = await read("docs/skills/studio-controls-intelligence/references/element-image-display-system.md");
  for (const ratio of ["16:9", "1:1", "9:16"]) assert.ok(guide.includes(ratio));
  assert.ok(guide.includes("object-fit: cover"));
  assert.ok(guide.includes("secondary"));
});

test("primary-color inset stroke overlays the image inside the black perimeter without replacing the secondary outside outline", async () => {
  const css = await read("studio-image-display.css");
  assert.match(css, /\\.sc-image-display::after\\s*\\{/);
  const overlay = css.match(/\\.sc-image-display::after\\s*\\{([^}]+)\\}/)?.[1] || "";
  assert.match(overlay, /inset:\\s*0/);
  assert.match(overlay, /border:\\s*var\\(--sc-stroke\\)\\s+solid\\s+var\\(--sc-primary\\)/);
  assert.match(overlay, /z-index:\\s*2/);
  assert.match(overlay, /pointer-events:\\s*none/);
  assert.match(css, /border:\\s*var\\(--sc-stroke\\)\\s+solid\\s+var\\(--sc-border\\)/);
  assert.match(css, /outline:\\s*var\\(--sc-stroke\\)\\s+solid\\s+var\\(--sc-secondary\\)/);
});

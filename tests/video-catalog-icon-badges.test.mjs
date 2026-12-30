import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Badges exposes a dedicated Video Catalog Icon Badges subgroup", async () => {
  const badges = await read("badges.js");
  const groups = await read("library-groups.js");

  assert.match(badges, /section\.dataset\.primitiveFamily = family/);
  assert.match(badges, /"video-catalog-icon-badges"/);
  assert.match(badges, /"Video Catalog Icon Badges"/);
  assert.match(badges, /videoCatalogIconBadge\("eye", "128K", "128K views"\)/);
  assert.match(badges, /videoCatalogIconBadge\("clock", "12:48", "Length 12:48"\)/);
  assert.match(badges, /videoCatalogIconBadge\("calendar", "12\/18\/26", "Published 12\/18\/26"\)/);
  const badgesGroup = groups.slice(groups.indexOf('id: "badges"'), groups.indexOf('id: "compositions"'));
  assert.match(badgesGroup, /\\[data-primitive-family="video-catalog-icon-badges"\\]/);
});

test("Video Catalog icon badges preserve the open-row icon, value and accessible-name structure", async () => {
  const badges = await read("badges.js");
  const catalog = await read("video-catalog.js");

  assert.match(badges, /class="vt-studio-split-left-spectrum-tag[\s\S]*?role="img" aria-label=/);
  assert.match(badges, /vt-studio-split-left-spectrum-tag__icon/);
  assert.match(badges, /vt-studio-split-left-spectrum-tag__text/);
  assert.match(badges, /aria-hidden="true"/);
  assert.match(catalog, /const tag = \(iconKind, label, ariaLabel\) =>/);
  assert.match(catalog, /vt-studio-split-left-spectrum-tag__icon/);
});

test("Video Catalog icon badge specimens expose the 16px and 20px brackets", async () => {
  const badges = await read("badges.js");
  const styles = await read("badges.css");
  const catalogStyles = await read("video-catalog-dropdown.css");

  assert.match(badges, /data-catalog-tag-size="16px"/);
  assert.match(badges, /data-catalog-tag-size="20px"/);
  assert.match(badges, /is-20px/);
  assert.match(styles, /--vt-sl-tag-h:16px/);
  assert.match(styles, /--vt-sl-tag-h:20px/);
  assert.match(styles, /--vt-sl-tag-font:10px/);
  assert.match(styles, /--vt-sl-tag-font:16px/);
  assert.match(styles, /--vt-sl-tag-icon:12\.5px/);
  assert.match(styles, /--vt-sl-tag-icon:14px/);
  assert.match(styles, /\.sc-badge-video-catalog-tags > \.vt-studio-split-left-spectrum-tag:nth-child\(2\)[\s\S]*?--vt-spectrum-tag-color:var\(--sc-secondary\)/);
  assert.match(catalogStyles, /--vt-sl-tag-h: 16px/);
  assert.match(catalogStyles, /--vt-sl-tag-icon-stroke: 2\.75/);
  assert.match(catalogStyles, /\.is-20px[\s\S]*--vt-sl-tag-h: 20px[\s\S]*--vt-sl-tag-font: 16px[\s\S]*--vt-sl-tag-icon: 14px/);
});

test("Video Catalog icon badge source loads after the shared icon helper and before library grouping", async () => {
  const html = await read("index.html");
  const catalogIndex = html.indexOf('src="./video-catalog.js"');
  const badgeIndex = html.indexOf('src="./badges.js"');
  const groupingIndex = html.indexOf('src="./library-groups.js"');

  assert.ok(catalogIndex >= 0 && badgeIndex > catalogIndex && groupingIndex > badgeIndex);
});

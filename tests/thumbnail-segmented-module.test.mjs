import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
const css = readFileSync(new URL("../module-controls.css", import.meta.url), "utf8");
const coreCss = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");

test("thumbnail segmented module is registered as a first-class Studio module", () => {
  assert.match(app, /const StudioThumbnailSegmentedModule\s*=\s*\(/);
  assert.match(app, /\["StudioThumbnailSegmentedModule",\s*"Thumbnail \/ segmented module"/);
  assert.ok(app.includes('headerVariant === "text-input" ? "StudioThumbnailTextInputHeaderModule" : "StudioThumbnailSegmentedModule"'));
  assert.match(app, /data-vt-library-component="\$\{headerVariant === "text-input" \? "StudioThumbnailTextInputHeaderModule" : "StudioThumbnailSegmentedModule"\}"/);
  assert.match(app, /data-vt-studio-thumbnail-segmented-module="true"/);
});

test("thumbnail preview preserves a 16:9 media frame and meaningful alternative text", () => {
  assert.match(app, /class="sc-thumbnail-module-preview"[^>]*role="img"/);
  assert.match(app, /aria-label="Thumbnail preview, 16 by 9"/);
  assert.match(css, /\.sc-thumbnail-module-preview\s*\{[^}]*aspect-ratio:16\s*\/\s*9/s);
});

test("module contains an accessible single-select segmented button group", () => {
  assert.match(app, /class="[^"]*sc-segmented-group[^"]*"[^>]*data-segment-mode="single"/);
  assert.match(app, /aria-label="Thumbnail options"/);
  assert.doesNotMatch(app, /PREVIEW FRAMING/);
  assert.match(css, /\.sc-thumbnail-module-content[^{]*\{[^}]*display:flex/s);
  assert.match(css, /\.sc-thumbnail-module-preview[^{]*\{[^}]*width:100%/s);
  assert.match(css, /\.sc-thumbnail-module-segments[^{]*\{[^}]*width:100%/s);
  assert.match(app, /value:"info"/);
  assert.match(app, /value:"tags"/);
  assert.match(app, /value:"notes"/);
});

test("thumbnail module uses the shared collapsing module and disclosure motion", () => {
  assert.match(app, /<details class="sc-module sc-collapsing sc-thumbnail-module"/);
  assert.match(css, /\.sc-thumbnail-module\s*\{[^}]*width:100%/s);
  assert.match(css, /\.sc-thumbnail-module-preview\s*\{[^}]*overflow:hidden/s);
});

test("thumbnail module follows the multi-section module's 220ms disclosure timing", () => {
  assert.match(css, /\.sc-thumbnail-module\s*\{[^}]*transition:grid-template-rows 220ms ease/s);
  assert.match(css, /\.sc-thumbnail-module\[open\]\s*\{[^}]*grid-template-rows:var\(--sc-rail-size\) 1fr/s);
  assert.match(css, /\.sc-thumbnail-module\s*>\s*\.sc-module-body\s*\{[^}]*visibility:hidden[^}]*transition:padding-block 220ms ease,visibility 0s 220ms/s);
  assert.match(css, /\.sc-thumbnail-module\[open\]\s*>\s*\.sc-module-body\s*\{[^}]*visibility:visible/s);
});

test("thumbnail header end rail is a keyboard-accessible X checkbox, not a disclosure chevron", () => {
  assert.ok(app.includes('data-thumbnail-x-checkbox'));
  assert.ok(app.includes('role="checkbox" aria-checked="false"'));
  assert.ok(app.includes("sc-binary-mark-arm-a"));
  assert.ok(app.includes("sc-binary-mark-arm-b"));
  assert.ok(app.includes('event.target.closest("[data-thumbnail-x-checkbox]")'));
  assert.ok(coreCss.includes(".sc-binary-choice.is-x-checkbox"));
  assert.ok(coreCss.includes(".sc-binary-choice.is-x-checkbox .sc-binary-mark path"));
  assert.ok(coreCss.includes("stroke-dashoffset:100;"));
  assert.ok(coreCss.includes(".sc-binary-choice.is-x-checkbox.is-on .sc-binary-mark-arm-b"));
});


test("thumbnail X checkbox is a real button that cannot trigger the details summary", () => {
  assert.match(app, /<button[^>]*data-thumbnail-x-checkbox[^>]*role="checkbox"[^>]*aria-checked="false"/);
  assert.match(app, /type="button" data-vt-studio-split-rail[^>]*data-thumbnail-x-checkbox/);
  assert.match(app, /stopPropagation\(\)/);
});

test("thumbnail module exposes both text-input and standard header variants", () => {
  assert.match(app, /StudioThumbnailSegmentedModule\(id, "text-input"\)/);
  assert.match(app, /sc-thumbnail-module-header-input/);
  assert.match(app, /headerVariant = "standard"/);
});

test("thumbnail INFO TAGS NOTES buttons switch the body content panel", () => {
  assert.match(app, /data-thumbnail-panel="info"/);
  assert.match(app, /data-thumbnail-panel="tags"/);
  assert.match(app, /data-thumbnail-panel="notes"/);
  assert.match(app, /data-thumbnail-panel-switch/);
  assert.match(app, /data-thumbnail-notes/);
});

test("thumbnail notes use the canonical Studio text area and tags use spectrum tag styling", () => {
  assert.match(app, /class="sc-textarea[^"]*"[^>]*data-thumbnail-notes/);
  assert.match(app, /sc-thumbnail-spectrum-tag/);
  assert.match(app, /data-thumbnail-asset-info/);
});

test("thumbnail segmented row bottom divider meets every vertical option divider", () => {
  const moduleRules = [...css.matchAll(/\.sc-thumbnail-module-segments\s*\{([^}]+)\}/g)];
  const moduleRule = moduleRules.at(-1);
  assert.ok(moduleRule, "thumbnail segmented group has a dedicated rule");
  assert.match(moduleRule[1], /border:\s*0/);
  assert.match(moduleRule[1], /height:\s*auto/);
  const rowRules = [...css.matchAll(/\.sc-thumbnail-module-segments\s+\.sc-segmented-row\s*\{([^}]+)\}/g)];
  const rowRule = rowRules.at(-1);
  assert.ok(rowRule, "thumbnail segmented row has a dedicated rule");
  assert.match(rowRule[1], /border-bottom:\s*0/);
  const finalRowRule = [...css.matchAll(/\.sc-thumbnail-module-segments \.sc-segmented-row\s*\{([^}]+)\}/g)].at(-1);
  assert.match(finalRowRule[1], /height:\s*var\(--sc-rail-size\)/);
  assert.match(css, /\.sc-thumbnail-module-detail\s*\{[^}]*border-top:var\(--sc-stroke\) solid var\(--sc-border\)/s);
});


test("thumbnail notes panel has no helper heading and centers the text area in its body", () => {
  assert.doesNotMatch(app, /ASSET NOTES/);
  assert.match(css, /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*\{[^}]*display:flex/s);
  assert.match(css, /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*\{[^}]*align-items:center/s);
  assert.match(css, /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*\{[^}]*justify-content:center/s);
  assert.match(css, /\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*width:100%[^}]*max-width:\s*560px/s);
});

test("thumbnail unselected spectrum tags inherit the canonical StudioSpectrumTag family text and fill", () => {
  assert.match(app, /class="vt-studio-spectrum-tag sc-thumbnail-spectrum-tag"/);
  assert.match(app, /--vt-spectrum-tag-color:/);
  const familyCss = readFileSync(new URL("../spectrum-tags.css", import.meta.url), "utf8");
  assert.ok(familyCss.includes("color: var(--vt-spectrum-tag-text)"));
  assert.ok(familyCss.includes("--vt-spectrum-tag-fill: color-mix(in srgb, var(--vt-spectrum-tag-color) 35%, white)"));
  assert.doesNotMatch(css, /\.sc-thumbnail-spectrum-tag\s*\{[^}]*color:#000/s);
});
test("thumbnail segmented group has no exposed colored backing row beneath its single option rail", () => {
  assert.match(css, /\.sc-thumbnail-module-segments\s*\{[^}]*background:transparent/s);
  assert.match(css, /\.sc-thumbnail-module-segments\s*\{[^}]*padding:0/s);
});

test("thumbnail notes panel and textarea use one balanced eight-pixel inset", () => {
  const panelRules = [...css.matchAll(/\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*\{([^}]+)\}/g)];
  assert.ok(panelRules.length);
  const detailRules = [...css.matchAll(/\.sc-thumbnail-module-detail\s*\{([^}]+)\}/g)];
  const notesRules = [...css.matchAll(/\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*\{([^}]+)\}/g)];
  assert.ok(detailRules.at(-1)[1].includes("padding:calc(var(--sc-height)*.181818)"));
  assert.match(notesRules.at(-1)[1], /padding:0/);
  assert.match(css, /\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*margin:\s*0/s);
  assert.match(css, /\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*max-width:\s*none/s);
});

test("thumbnail tags panel has a three-quarter matrix dropdown and one-quarter two-line apply button", () => {
  assert.match(app, /data-thumbnail-tag-actions/);
  assert.match(app, /data-thumbnail-tag-matrix/);
  assert.match(app, /data-thumbnail-apply-tags/);
  assert.match(app, /<span class="sc-text-title">APPLY<\/span><span class="sc-text-subtitle">TAGS<\/span>/);
  assert.match(css, /\.sc-thumbnail-tag-matrix-wrap\s*\{[^}]*flex:\s*3 1 0/s);
  assert.match(css, /\.sc-thumbnail-apply-tags\s*\{[^}]*flex:\s*1 1 0/s);
});

test("thumbnail tag matrix supports the complete alphabetical spectrum and applies selected tags", () => {
  const dropdowns = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
  assert.match(dropdowns, /mountThumbnailTagMatrix/);
  assert.match(dropdowns, /data-thumbnail-tag-matrix/);
  assert.match(dropdowns, /data-thumbnail-apply-tags/);
  assert.match(dropdowns, /SPECTRUM_DEMO_LABELS/);
  assert.match(dropdowns, /data-thumbnail-tag/);
});


test("thumbnail spectrum matrix menu opens above its trigger", () => {
  assert.ok(css.includes("bottom:calc(100% + (var(--sc-height)*.090909))"));
  assert.doesNotMatch(css, /\.sc-thumbnail-tag-matrix-wrap \.sc-tagdd-menu\s*\{[^}]*top:calc\(100%/s);
});

test("thumbnail tag action switches to REMOVE TAGS when attached tags are selected and the matrix is empty", () => {
  const dropdowns = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
  assert.match(dropdowns, /data-thumbnail-tag-remove/);
  assert.match(dropdowns, /REMOVE/);
  assert.match(dropdowns, /attachedSelected/);
  assert.match(dropdowns, /selected\.clear\(\)/);
  assert.match(dropdowns, /tag\.remove\(\)/);
});

test("thumbnail selected attached tags can be removed without applying dropdown selections", () => {
  const dropdowns = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
  assert.match(dropdowns, /if \(selected\?\.size\)/);
  assert.match(dropdowns, /else \{\s*attachedSelected\(\)\.forEach\(\(tag\) => tag\.remove\(\)\)/);
  assert.match(dropdowns, /attachedSelected\s*=\s*\(\)\s*=>\s*\[\.\.\.tagList\.querySelectorAll/);
});

test("thumbnail INFO metadata uses the Video Catalog split-left spectrum badge treatment", () => {
  assert.match(app, /vt-studio-split-left-spectrum-tag/);
  assert.match(app, /data-thumbnail-info-badge/);
  assert.match(app, /thumbnailInfoBadgeMarkup/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\s*\{/);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag__icon\s*\{/);
});

test("thumbnail segmented separator is single and NOTES field keeps its right edge inside the panel", () => {
  assert.match(css, /\.sc-thumbnail-module-segments \.sc-segmented-row\s*\{[^}]*border-bottom:0/s);
  assert.match(css, /\.sc-thumbnail-module-detail\s*\{[^}]*border-top:var\(--sc-stroke\) solid var\(--sc-border\)/s);
  assert.match(css, /\.sc-thumbnail-notes\.sc-textarea\s*\{[^}]*box-sizing:border-box[^}]*width:100%[^}]*max-width:none/s);
  assert.match(css, /\.sc-thumbnail-module-panel\[data-thumbnail-panel="notes"\]\s*\{[^}]*overflow:visible/s);
});


test("thumbnail APPLY and REMOVE use the shared global two-line Studio button face and type scale", () => {
  const dropdowns = readFileSync(new URL("../spectrum-tag-dropdowns.js", import.meta.url), "utf8");
  assert.match(app, /class="sc-split-label sc-face"[^>]*data-text-format="two-line"[^>]*data-thumbnail-apply-label/);
  assert.match(app, /<span class="sc-text-title">APPLY<\/span><span class="sc-text-subtitle">TAGS<\/span>/);
  assert.match(dropdowns, /title\.textContent = removeMode \? "REMOVE" : "APPLY"/);
  assert.match(dropdowns, /subtitle\.textContent = "TAGS"/);
  assert.match(css, /\.sc-thumbnail-apply-tags \.sc-split-label\s*\{[^}]*display:flex/s);
  assert.doesNotMatch(css, /\.sc-thumbnail-apply-tags\s*\{[^}]*font-size:/s);
  assert.match(coreCss, /\.sc-face\[data-text-format="two-line"\],[\s\S]*?\{[^}]*flex-direction:column/s);
  assert.match(coreCss, /\.sc-face\[data-text-format="two-line"\] \.sc-text-title,[\s\S]*?\{[^}]*font-size:calc\(var\(--sc-font-size\)\*\.72\)/s);
  assert.match(coreCss, /\.sc-text-subtitle\s*\{[^}]*font-size:calc\(var\(--sc-font-size\)\*\.42\)/s);
});

test("thumbnail detail and shared INFO TAGS NOTES panels box their eight-pixel inset on both sides", () => {
  const detailRule = [...css.matchAll(/\.sc-thumbnail-module-detail\s*\{([^}]+)\}/g)].at(-1);
  const panelRule = [...css.matchAll(/\.sc-thumbnail-module-panel\s*\{([^}]+)\}/g)].at(-1);
  assert.ok(detailRule);
  assert.ok(panelRule);
  assert.match(detailRule[1], /box-sizing:border-box/);
  assert.match(panelRule[1], /box-sizing:border-box/);
  assert.match(panelRule[1], /width:100%/);
  assert.match(panelRule[1], /padding:0/);
  const detailRules = [...css.matchAll(/\.sc-thumbnail-module-detail\s*\{([^}]+)\}/g)];
  assert.ok(detailRules.at(-1)[1].includes("padding:calc(var(--sc-height)*.181818)"));
});


test("thumbnail tags are unselected by default and remain unselected when applied", () => {
  const tagStart = app.indexOf("const thumbnailTagMarkup");
  const tagEnd = app.indexOf("const thumbnailInfoBadgeMarkup", tagStart);
  const tagMarkup = app.slice(tagStart, tagEnd);
  assert.ok(tagMarkup.includes('aria-pressed="false"'));
  assert.doesNotMatch(tagMarkup, /aria-pressed="\$\{index===0\}"/);
  assert.match(app, /data-thumbnail-apply-tags/);
});
test("thumbnail header X control exposes checkbox state and uses the square split rail", () => {
  assert.match(app, /data-thumbnail-x-checkbox[^>]*role="checkbox"[^>]*aria-checked="false"/);
  assert.match(app, /getAttribute\("aria-checked"\)\s*!==\s*"true"/);
  assert.match(app, /setAttribute\("aria-checked",\s*String\(checked\)\)/);
  assert.match(coreCss, /\.sc-binary-choice\.is-x-checkbox \.sc-binary-mark\s*\{[^}]*width:96%[^}]*height:96%/s);
});

test("thumbnail tag grid uses the natural-width wrapping layout from the dropdown matrix", () => {
  const tagsRules = [...css.matchAll(/\.sc-thumbnail-asset-tags\s*\{([^}]+)\}/g)];
  assert.ok(tagsRules.at(-1)[1].includes("gap:calc(var(--sc-height)*.181818)"));
  assert.match(css, /\.sc-thumbnail-asset-tags\s*\{[^}]*display:flex[^}]*flex-wrap:wrap/s);
  assert.match(css, /\.sc-thumbnail-spectrum-tag\s*\{[^}]*flex:0 0 auto/);
  assert.doesNotMatch(css, /\.sc-thumbnail-spectrum-tag\s*\{[^}]*width:100%/s);
  const panelRules = [...css.matchAll(/\.sc-thumbnail-module-panel\s*\{([^}]+)\}/g)];
  assert.match(panelRules.at(-1)[1], /padding:0/);
});

test("thumbnail INFO badges are enlarged and use one border without an extra focus outline", () => {
  assert.match(css, /\.sc-thumbnail-asset-info \.vt-studio-split-left-spectrum-tag\s*\{[^}]*--vt-sl-tag-h:28px[^}]*--vt-sl-tag-border:2px[^}]*--vt-sl-tag-font:14px/s);
  assert.match(css, /\.vt-studio-split-left-spectrum-tag\s*\{[^}]*border:var\(--vt-sl-tag-border\) solid/s);
  assert.doesNotMatch(css, /\.sc-thumbnail-asset-info span\s*,/);
  assert.match(css, /\.sc-thumbnail-asset-info\s*\{[^}]*display:flex[^}]*flex-wrap:wrap/s);
});


test("thumbnail X checkbox overrides the shared split-rail stretch rule with a locked square size", () => {
  assert.ok(coreCss.includes(".sc-binary-choice.is-color-swap.is-on .sc-binary-mark path { stroke:var(--pair-a,#36e0f6); }"));
  assert.ok(coreCss.includes(".sc-binary-choice.is-color-swap.is-on,.sc-binary-choice.is-black-indicator.is-on,.sc-binary-choice.is-white-indicator.is-on { background:var(--pair-b,#ff7f6b); }"));
  assert.match(app, /if \(thumbnailCheckbox\) \{\s*event\.preventDefault\(\);\s*event\.stopPropagation\(\);/s);
  assert.match(app, /thumbnailCheckbox\.classList\.toggle\("is-on",\s*checked\)/);
  assert.match(app, /thumbnailCheckbox\.setAttribute\("aria-checked",\s*String\(checked\)\)/);
  assert.match(app, /thumbnailCheckbox\.dataset\.state\s*=\s*checked\s*\?\s*"on"\s*:\s*"off"/);
  assert.match(app, /thumbnailCheckbox\.setAttribute\("aria-label",\s*checked\s*\?\s*"Deselect thumbnail"\s*:\s*"Select thumbnail"\)/);
});
test("thumbnail INFO, TAGS, and NOTES body content uses one balanced inset and consistent internal spacing", () => {
  const detail = [...css.matchAll(/\.sc-thumbnail-module-detail\s*\{([^}]+)\}/g)].at(-1);
  assert.ok(detail);
  assert.match(detail[1], /box-sizing:border-box/);
  assert.ok(detail[1].includes("padding:calc(var(--sc-height)*.181818)"));
  const detailRule = [...css.matchAll(/\.sc-thumbnail-module-detail\s*\{([^}]+)\}/g)].at(-1);
  const panelRule = [...css.matchAll(/\.sc-thumbnail-module-panel\s*\{([^}]+)\}/g)].at(-1);
  const infoRule = [...css.matchAll(/\.sc-thumbnail-asset-info\s*\{([^}]+)\}/g)].at(-1);
  const tagsRule = [...css.matchAll(/\.sc-thumbnail-asset-tags\s*\{([^}]+)\}/g)].at(-1);
  const actionsRule = [...css.matchAll(/\.sc-thumbnail-tag-actions\s*\{([^}]+)\}/g)].at(-1);
  assert.ok(detailRule[1].includes("display:flex") && detailRule[1].includes("gap:calc(var(--sc-height)*.181818)"));
  assert.match(panelRule[1], /padding:0/);
  assert.ok(infoRule[1].includes("gap:calc(var(--sc-height)*.181818)"));
  assert.ok(tagsRule[1].includes("gap:calc(var(--sc-height)*.181818)"));
  assert.ok(actionsRule[1].includes("gap:calc(var(--sc-height)*.181818)"));
});

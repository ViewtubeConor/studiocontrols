import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";

const html=readFileSync(new URL("../index.html",import.meta.url),"utf8");
const groups=readFileSync(new URL("../library-groups.js",import.meta.url),"utf8");
const app=readFileSync(new URL("../vault-studio-components.js",import.meta.url),"utf8");
const css=readFileSync(new URL("../vault-studio-components.css",import.meta.url),"utf8");
const docs=readFileSync(new URL("../docs/vault-studio-components.md",import.meta.url),"utf8");

test("Vault component renderer loads before library grouping",()=>{
 assert.ok(html.indexOf("./vault-studio-components.js")<html.indexOf("./library-groups.js"));
 assert.ok(html.includes("./vault-studio-components.css"));
 assert.doesNotMatch(groups,/secondaryReferences:\s*\[[^\]]*Workbench Slider Bars/s);
});
test("all requested source designs have independent canonical specimen identities",()=>{
 for(const id of ["progress-","color-picker-row","spectrum-strip","drop-zone-element","aspect-ratio-segmented","storyboard-thumbnail","import-dropzone-layout","storyboard-reel"]) assert.ok(app.includes('"'+id+'"'),"missing "+id);
});
test("Progress Bar variants share one factory and expose progress semantics",()=>{
 assert.ok(app.includes("const progress="));
 assert.ok(app.includes("createWorkbenchSlider"));
 assert.ok(app.includes('setAttribute("role","progressbar")'));
 assert.ok(app.includes('setAttribute("aria-valuenow"'));
 assert.ok(app.includes('["upload","segmented","done","queued"]'));
 assert.ok(app.includes('const importProgress=progress("upload",40,"Upload")'));
});
test("color picker and spectrum strip remain separate single-row elements",()=>{
 assert.ok(app.includes('window.StudioSpectrumTag?.VT_SPECTRUM_PALETTE_06'));
 assert.ok(app.includes('className="sc-vault-color-row"'));
 assert.ok(app.includes('className="sc-control sc-button sc-square-icon-button sc-vault-swatch"'));
 assert.ok(app.includes('className="sc-control sc-vault-spectrum"'));
 assert.ok(app.includes('className="sc-control sc-vault-spectrum"'));
 assert.match(css,/\.sc-vault-color-row\s*\{[^}]*display:flex/);
 assert.match(css,/\.sc-vault-color-row\s*\{[^}]*overflow-x:auto/);
 assert.match(css,/\.sc-vault-spectrum\s*\{[^}]*repeat\(12/);
 assert.match(css,/\.sc-vault-spectrum\s*\{[^}]*height:var\(--sc-height\)/);
 assert.match(css,/\.sc-vault-swatch\s*\{[^}]*width:var\(--sc-height\)/);
});
test("aspect ratio variant uses the four requested exclusive choices",()=>{
 for(const label of ["Free","16:9","1:1","9:16"]) assert.ok(app.includes('"'+label+'"'));
 assert.ok(app.includes('setAttribute("aria-pressed"'));
 assert.ok(app.includes('className="sc-control sc-split-shell sc-split-control sc-segmented-group"'));
 assert.ok(app.includes('dataset.segmentVariant="rounded-shared-divider"'));
 assert.match(css,/\.sc-segmented-group\[data-segment-variant="rounded-shared-divider"\].*border-radius/s);
 assert.doesNotMatch(css,/\.sc-vault-aspect-group/);
});
test("storyboard thumbnail owns 16:9 media while reel composes repeated modules",()=>{
 assert.match(css,/\.sc-vault-story-art\s*\{[^}]*aspect-ratio:16\/9/);
 assert.ok(app.includes("createStoryboardThumbnail"));
 assert.ok(app.includes("reel.append(thumbnail"));
});
test("the eight-tier token system remains the only sizing authority",()=>{
 assert.match(css,/var\(--sc-height\)/);
 assert.match(css,/var\(--sc-stroke\)/);
 assert.match(css,/var\(--sc-radius\)/);
 assert.ok(app.includes('stage.dataset.sizeTierScope="composition"'));
 assert.ok(app.includes('content.dataset.sizeTierScaling="follow-base"'));
 assert.doesNotMatch(css,/--sc-(micro|mini|compact|medium|standard|supreme|macro|titanic)-(height|stroke)\s*:/);
});
test("documentation records ownership, source mapping and acceptance gates",()=>{
 for(const phrase of ["Progress Bar","Import composition","Spectrum Strip","eight named tiers","Acceptance gates"]) assert.ok(docs.includes(phrase));
});

test("Vault component renderer parses as browser JavaScript",()=>{
 const result=spawnSync(process.execPath,["--check",new URL("../vault-studio-components.js",import.meta.url).pathname],{encoding:"utf8"});
 assert.equal(result.status,0,result.stderr);
});
test("Vault component stylesheet has balanced rule blocks",()=>{
 assert.equal((css.match(/\{/g)||[]).length,(css.match(/\}/g)||[]).length);
});
test("Vault renderer loads after the canonical spectrum palette provider",()=>{
 assert.ok(html.indexOf("./spectrum-tags.js")<html.indexOf("./vault-studio-components.js"));
});

test("Spectrum Strip is a continuous color surface without internal strokes",()=>{
 assert.match(css,/\.sc-vault-spectrum button\s*\{[^}]*background:var\(--swatch\)/);
 assert.doesNotMatch(css,/\.sc-vault-spectrum button\+button/);
 assert.doesNotMatch(css,/\.sc-vault-spectrum button[^}]*border-left/);
 assert.doesNotMatch(css,/\.sc-vault-spectrum button\[aria-pressed=true\]/);
});
test("Color Picker selection uses a tier-width white inset stroke",()=>{
 assert.match(css,/\.sc-vault-swatch\[aria-pressed=true\]\s*\{[^}]*inset 0 0 0 var\(--sc-stroke\) #fff/s);
 assert.doesNotMatch(css,/\.sc-vault-swatch\[aria-pressed=true\][^}]*outline:/);
});
test("Workbench Bar is one canonical design with tier-height and a split-value variant",()=>{
 assert.ok(app.includes('"workbench-slider"'));
 assert.doesNotMatch(app,/workbench-slider-(brightness|contrast|saturate|warmth|sharpen)/);
 assert.match(css,/\.sc-vault-slider\s*\{[^}]*height:var\(--sc-height\)/);
 assert.ok(app.includes("sc-number-face sc-vault-slider__value"));
 assert.ok(app.includes("dataset.workbenchVariant=variant"));
});

test("Vault-specific designs are grouped under Unique Designs with a Color Components subgroup",()=>{
 assert.match(groups,/id:\s*"unique-designs"[\s\S]*?title:\s*"Unique Designs"/);
 assert.match(groups,/id:\s*"unique-designs"[\s\S]*?StudioVaultElements[\s\S]*?StudioVaultColorComponents/);
 const elementsGroup=groups.match(/id:\s*"elements"[\s\S]*?specimens:\s*\[([\s\S]*?)\]/)?.[1]||"";
 assert.doesNotMatch(elementsGroup,/StudioVaultElements/);
 assert.match(app,/section\("StudioVaultColorComponents"/);
 assert.match(app,/row\(colorComponents,"color-picker-row"/);
 assert.match(app,/row\(colorComponents,"spectrum-strip"/);
 assert.doesNotMatch(app,/row\(elements,"color-picker-row"|row\(elements,"spectrum-strip"/);
});

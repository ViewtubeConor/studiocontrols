import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";
const read=path=>readFile(new URL("../"+path,import.meta.url),"utf8");
test("Vault Asset Grid replaces the old active composition",async()=>{
 const html=await read("index.html"),groups=await read("library-groups.js");
 assert.match(html,/vault-asset-grid\.css/);assert.match(html,/vault-asset-grid\.js/);
 assert.match(groups,/vault-asset-grid/);assert.doesNotMatch(html,/vault-asset-composition/);
 assert.doesNotMatch(groups,/vault-asset-list-filmstrip/);
});
test("grid uses canonical X checkbox, thumbnail, icon rail and spectrum tag factories",async()=>{
 const source=await read("vault-asset-grid.js");
 const app=await read("app.js");
 assert.match(app,/globalThis\.StudioSquareIconButton = StudioSquareIconButton/);
 assert.match(source,/StudioSquareIconButton\(\{icon:"star"/);
 assert.match(source,/preset:"asset-pin-star"/);
 assert.match(source,/StudioXCheckbox\.create/);assert.match(source,/StudioThumbnailContainer\.create/);
 assert.match(source,/StudioIcon\.rail/);assert.match(source,/StudioSpectrumTag\.createStudioSpectrumTag/);
});
test("composition has a Standard reference and immutable Supreme child origins",async()=>{
 const source=await read("vault-asset-grid.js");
 assert.match(source,/sizeTierReference:"standard"/);assert.match(source,/sizeTierBase:"standard"/);
 assert.match(source,/sizeTierPolicy:"preserve-ratios"/);assert.match(source,/sizeTierOrigin=size/);
 assert.match(source,/sizeTierScaling="preserve-ratio"/);
});
test("grid supports ratio, range selection, pinning and inline rename",async()=>{
 const source=await read("vault-asset-grid.js");
 for(const token of ["PREVIEW","NAME","TYPE","PIN","TAGS","SOURCE","data-ratio","assetSelect","assetPin","assetName","shiftKey","16:9","1:1"])assert.ok(source.includes(token),token);
 assert.match(source,/state\.selected/);assert.match(source,/state\.pinned/);assert.match(source,/getState\(\)/);
});
test("layout keeps square canonical faces, ratio-aware previews and visible focus",async()=>{
 const css=await read("vault-asset-grid.css");
 assert.match(css,/grid-template-columns:/);assert.match(css,/--vault-face:/);
 assert.match(css,/aspect-ratio:var\(--vault-preview-ratio/);assert.match(css,/:focus-visible/);
 assert.match(css,/prefers-reduced-motion/);
});
test("historical Vault donor HTML remains indexed",async()=>{
 const ledger=await read("reference-html/vault/README.md");
 assert.match(ledger,/historical donor\/reference material/);
 assert.match(ledger,/vault-asset-grid-standard\.html/);
});
test("Vault Asset Grid browser script parses successfully",async()=>{
 const source=await read("vault-asset-grid.js");
 assert.doesNotThrow(()=>new vm.Script(source));
});
test("row faces use the video-catalog title and metadata row treatment",async()=>{
 const js=await read("vault-asset-grid.js"),css=await read("vault-asset-grid.css"),menu=await read("video-catalog-dropdown.css");
 assert.match(js,/sc-video-catalog-option__title/);
 assert.match(js,/sc-video-catalog-option__tags/);
 assert.match(css,/font-size:\s*14px/);
 assert.match(css,/sc-video-catalog-option__title/);
 assert.match(css,/sc-video-catalog-option__tags/);
 assert.match(css,/--sc-vc-row-h/);
 assert.match(menu,/sc-video-catalog-option__title/);
});
test("asset cells have no nested square border and retain one outer divider",async()=>{
 const css=await read("vault-asset-grid.css");
 assert.match(css,/\.vault-assets__type\s*\{[^}]*border:\s*0/s);
 assert.match(css,/\.sc-square-icon-button\.vault-assets__pin\s*\{[^}]*border:\s*0/s);
 assert.match(css,/\.vault-assets__cell\s*\{[^}]*border-left:/s);
});
test("X checkboxes fill their cells with square corners and row dividers paint above cells",async()=>{
 const css=await read("vault-asset-grid.css");
 assert.match(css,/\.vault-assets__checkbox\.sc-binary-choice\.is-x-checkbox\s*\{[^}]*border-radius:\s*0/s);
 assert.match(css,/\.vault-assets__checkbox\.sc-binary-choice\.is-x-checkbox\s*\{[^}]*background:/s);
 assert.match(css,/\.vault-assets__row::after/);
});
test("spectrum tags are vertically stacked with non-overlapping fixed rows",async()=>{
 const css=await read("vault-asset-grid.css");
 assert.match(css,/\.vault-assets__tags\s*\{[^}]*grid-template-rows:\s*repeat\(3,minmax\(0,1fr\)\)/s);
 assert.match(css,/\.vault-assets__tag\s*\{[^}]*height:\s*100%/s);
 assert.match(css,/\.vault-assets__tag-slot\s*\{[^}]*min-height:\s*0/s);
 assert.match(css,/\.vault-assets__tag\s*\{[^}]*position:\s*relative/s);
});

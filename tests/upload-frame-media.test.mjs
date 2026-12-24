import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("upload frame renders image and video previews in the same full 16:9 canvas", async () => {
  const app = await read("app.js");
  const css = await read("upload-frame.css");
  assert.match(app, /<video data-upload-video muted loop playsinline preload="metadata"><\/video>/);
  assert.match(app, /frame\.dataset\.mode = "image"/);
  assert.match(app, /frame\.dataset\.mode = "video"/);
  assert.match(app, /video\.src = slide\.url/);
  assert.match(css, /\.sc-upload-frame\[data-mode="image"\] \.sc-upload-disc,\.sc-upload-frame\[data-mode="video"\] \.sc-upload-disc\s*\{[^}]*position:absolute[^}]*inset:0[^}]*border-radius:0/s);
  assert.match(css, /\.sc-upload-frame\[data-mode="image"\] \.sc-upload-disc img,\.sc-upload-frame\[data-mode="video"\] \.sc-upload-disc video\s*\{[^}]*object-fit:cover[^}]*object-position:center/s);
});

test("upload preview rotates only supported media and revokes paired object URLs on cleanup", async () => {
  const app = await read("app.js");
  assert.match(app, /const previewable = media\.filter\(\(item\) => item\.kind\)/);
  assert.match(app, /const slide = slides\[active % slides\.length\]/);
  assert.match(app, /media\.forEach\(\(item\) => \{\s*if \(item\.url\) URL\.revokeObjectURL\(item\.url\)/);
  assert.match(app, /video\.pause\(\)[\s\S]*video\.removeAttribute\("src"\)[\s\S]*video\.load\(\)/);
});

test("upload keyboard and dragover handling survives specimen reparenting", async () => {
  const app = await read("app.js");
  assert.match(app, /document\.addEventListener\("keydown"/);
  assert.match(app, /document\.addEventListener\("dragover"/);
});

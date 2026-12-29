#!/usr/bin/env node
/**
 * Build a single-file Confirmed Primitive Library HTML by inlining
 * every CSS/JS referenced from index.html (same order as main).
 *
 * Usage (from repo root):
 *   node scripts/build-standalone-library.mjs
 *   node scripts/build-standalone-library.mjs --out standalone-library-constructions/YYYY-MM-DD-HHMM-Confirmed-Primitive-Library-standalone.html
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const indexPath = path.join(root, "index.html");
const index = fs.readFileSync(indexPath, "utf8");

const cssHrefs = [...index.matchAll(/<link rel="stylesheet" href="\.\/([^"]+)">/g)].map((m) => m[1]);
const jsSrcs = [...index.matchAll(/<script defer src="\.\/([^"]+)"><\/script>/g)].map((m) => m[1]);
if (!cssHrefs.includes("tokens.css") && fs.existsSync(path.join(root, "tokens.css"))) {
  cssHrefs.unshift("tokens.css");
}

const bodyMatch = index.match(/<body>([\s\S]*?)(?:<script\s)/);
const bodyHtml = bodyMatch ? bodyMatch[1].trim() : "";

const now = new Date();
const pad = (n) => String(n).padStart(2, "0");
const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}`;

const argOut = process.argv.includes("--out")
  ? process.argv[process.argv.indexOf("--out") + 1]
  : null;
const outRel =
  argOut ||
  path.join(
    "standalone-library-constructions",
    `${stamp}-Confirmed-Primitive-Library-standalone.html`
  );
const outPath = path.isAbsolute(outRel) ? outRel : path.join(root, outRel);

const parts = [];
parts.push(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="theme-color" content="#ffffff">
  <title>Studio Controls — Confirmed Primitive Library</title>
`);

for (const href of cssHrefs) {
  const p = path.join(root, href);
  if (!fs.existsSync(p)) {
    console.warn("missing CSS", href);
    continue;
  }
  let css = fs.readFileSync(p, "utf8");
  if (!css.endsWith("\n")) css += "\n";
  parts.push(`  <style data-source="./${href}">\n`);
  parts.push(css);
  parts.push(`  </style>\n`);
}
parts.push(`</head>\n<body>\n`);
parts.push(bodyHtml);
parts.push(`\n`);

for (const src of jsSrcs) {
  const p = path.join(root, src);
  if (!fs.existsSync(p)) {
    console.warn("missing JS", src);
    continue;
  }
  let js = fs.readFileSync(p, "utf8");
  if (!js.endsWith("\n")) js += "\n";
  parts.push(`<script data-source="./${src}">\n`);
  parts.push(js);
  parts.push(`</script>\n`);
}
parts.push(`</body>\n</html>\n`);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
const text = parts.join("");
fs.writeFileSync(outPath, text, "utf8");
console.log("Wrote", outPath, `(${Buffer.byteLength(text, "utf8")} bytes)`);
console.log("CSS:", cssHrefs.length, "JS:", jsSrcs.length);

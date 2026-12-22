// One-time cleanup: removes tests that asserted the retired floating/fixed label implementation.
// Run from the repo root: node remove-legacy-label-tests.mjs
import { readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync } from "node:fs";

const dir = "tests";
const DELETE_FILES = ["floating-label-parity.test.mjs"];
const DELETE_TESTS = [
  "textarea labels use ViewTube field hooks and remain full-width",
  "floating and fixed labels match the canonical ViewTube field geometry and typography",
  "floating and fixed labels are not clipped by the split input shell",
  "split input face occupies only the center column and floating/fixed labels escape its clip",
  "floating label transitions share the global focus timing and animate every raised-state property",
  "fixed labels remain static and do not inherit floating-label animation",
  "floating and fixed input labels paint above split rails without moving them",
  "text input examples use Studio UI and label variants stay on unsplit fields",
];
const DROP_LINES = [
  /for \(const variant of \["simple", "floating-label", "fixed-label"\]\) assert\.ok\(app\.includes\(variant\)/,
  /assert\.ok\(tokens\.includes\("--sc-floating-label-scale: \.8"\)\);/,
  /assert\.ok\(css\.includes\("padding-right:0"\)\);/,
  /assert\.match\(focusContract, \/\\\.sc-textarea-field\/\);/,
];
const LEGACY = /floating|fixed-label|fixed-field-label|sc-fixed|textarea-field/i;

const blocks = (src) => {
  const lines = src.split("\n");
  const out = [];
  let start = -1;
  lines.forEach((line, i) => {
    if (start < 0 && /^test\(/.test(line)) start = i;
    if (start >= 0 && /^\}\);\s*$/.test(line)) { out.push([start, i]); start = -1; }
  });
  return { lines, out };
};

for (const name of DELETE_FILES) if (existsSync(`${dir}/${name}`)) { unlinkSync(`${dir}/${name}`); console.log("deleted", name); }

for (const name of readdirSync(dir).filter((f) => f.endsWith(".mjs") && f !== "field-labels.test.mjs")) {
  const path = `${dir}/${name}`;
  const { lines, out } = blocks(readFileSync(path, "utf8"));
  const drop = new Set();
  const review = [];
  for (const [a, b] of out) {
    const text = lines.slice(a, b + 1).join("\n");
    const title = (text.match(/^test\(\s*"([^"]+)"/) || text.match(/^test\(\s*'([^']+)'/) || [])[1] || "";
    if (DELETE_TESTS.includes(title)) { for (let i = a; i <= b; i += 1) drop.add(i); console.log(`${name}: removed "${title}"`); }
  }
  lines.forEach((line, i) => { if (!drop.has(i) && DROP_LINES.some((re) => re.test(line))) { drop.add(i); console.log(`${name}: removed line ${i + 1}`); } });
  const kept = lines.filter((_, i) => !drop.has(i));
  const after = blocks(kept.join("\n"));
  for (const [a, b] of after.out) {
    const text = after.lines.slice(a, b + 1).join("\n");
    if (LEGACY.test(text)) review.push(after.lines[a].slice(0, 110));
  }
  if (drop.size) writeFileSync(path, kept.join("\n"));
  review.forEach((r) => console.log(`REVIEW ${name}: ${r}`));
}

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const baseCss = readFileSync(new URL("../studio-controls.css", import.meta.url), "utf8");
const libraryCss = readFileSync(new URL("../library-groups.css", import.meta.url), "utf8");

function rule(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = css.match(new RegExp(`(?:^|\\n)\\s*${escaped}\\s*\\{([^}]*)\\}`));
  assert.ok(match, `Expected CSS rule for ${selector}`);
  return match[1];
}

test("library page keeps vertical spacing while using narrow horizontal gutters", () => {
  assert.match(rule(baseCss, ".sc-page"), /padding:\\s*24px 8px;/);
  assert.match(libraryCss, /@media\\s*\\(max-width:\\s*700px\\)[\\s\\S]*?\\.sc-page\\s*\\{\\s*padding:\\s*12px 4px;/);
});

test("library subgroup bodies preserve vertical inset but release horizontal room", () => {
  assert.match(rule(libraryCss, ".sc-library-subgroup-body"), /padding:\\s*12px 6px;/);
  assert.match(libraryCss, /@media\\s*\\(max-width:\\s*700px\\)[\\s\\S]*?\\.sc-library-subgroup-body\\s*\\{\\s*padding:\\s*9px 4px;/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const [script,styles,groups,html]=await Promise.all([readFile(new URL("../badges.js",import.meta.url),"utf8"),readFile(new URL("../badges.css",import.meta.url),"utf8"),readFile(new URL("../library-groups.js",import.meta.url),"utf8"),readFile(new URL("../index.html",import.meta.url),"utf8")]);
test("badge catalog has distinct square icon, split badge and switch families",()=>{for(const family of ["square-icon-badges","studio-split-badges","badge-switch-composition"])assert.ok(script.includes(family));});
test("split badge supports none, left, right and double as informational markup",()=>{for(const split of ['"none"','"left"','"right"','"double"'])assert.ok(script.includes(split));assert.match(script,/sc-studio-split-badge/);assert.doesNotMatch(script,/button[^>]*StudioSplitBadge/);});
test("badge switch exposes controlled and uncontrolled modes and accessible switch state",()=>{for(const variant of ["split-left","split-right","single","split-left-two-line","two-line"])assert.ok(script.includes(variant));assert.match(script,/const controlled=checked!==undefined/);assert.match(script,/onCheckedChange/);assert.match(script,/role="switch"/);assert.match(script,/aria-checked=/);});
test("badge inventory is independent from tags and assets are loaded",()=>{assert.match(groups,/id: "badges"/);assert.match(groups,/id: "tags"/);assert.match(html,/badges\.css/);assert.match(html,/badges\.js/);});
test("badge geometry inherits global Studio tokens",()=>{for(const token of ["--sc-height","--sc-stroke","--sc-primary","--sc-secondary","--sc-compact-height"])assert.ok(styles.includes("var("+token+")"));});

import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const styles = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const reusable = readFileSync(new URL("../studio-reusable-elements.js", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../tokens.css", import.meta.url), "utf8");

function loadApi() {
  const sandbox = {
    document: {
      createElement(tag) {
        return {
          tagName: tag.toUpperCase(),
          dataset: {},
          attributes: {},
          listeners: {},
          setAttribute(name, value) { this.attributes[name] = String(value); },
          addEventListener(name, callback) { this.listeners[name] = callback; },
          click() { this.listeners.click?.({ type: "click" }); }
        };
      }
    }
  };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.runInNewContext(source, sandbox);
  return sandbox.StudioRailElements;
}

test("double-chevron SVGs expose two vector paths in the requested direction", () => {
  const api = loadApi();
  const left = api.doubleChevronSvg("left");
  const right = api.doubleChevronSvg("right");
  assert.equal((left.match(/<path /g) || []).length, 2);
  assert.equal((right.match(/<path /g) || []).length, 2);
  assert.match(left, /data-double-chevron-direction="left"/);
  assert.match(right, /data-double-chevron-direction="right"/);
  assert.match(left, /var\(--sc-rail-chevron-stroke\)/);
  assert.throws(() => api.doubleChevronSvg("up"), /Unsupported double-chevron direction/);
});

test("left and right factories create accessible native rail buttons", () => {
  const api = loadApi();
  const left = api.createDoubleChevronButton({ direction: "left" });
  const right = api.createDoubleChevronButton({ direction: "right" });
  assert.equal(left.tagName, "BUTTON");
  assert.equal(left.type, "button");
  assert.equal(left.dataset.railElement, "chevron-action");
  assert.equal(left.dataset.direction, "left");
  assert.equal(left.className, "sc-rail-element--double-chevron sc-rail-chevron sc-rail-chevron--full sc-value-arrow sc-rail-chevron--double");
  assert.equal(left.dataset.chevronButton, "true");
  assert.equal(left.dataset.chevronStack, "full");
  assert.equal(left.attributes["aria-label"], "First page");
  assert.equal(right.attributes["aria-label"], "Last page");
  assert.equal(right.className, "sc-rail-element--double-chevron sc-rail-chevron sc-rail-chevron--full sc-value-arrow sc-rail-chevron--double");
  assert.match(left.innerHTML, /data-double-chevron-direction="left"/);
  assert.match(right.innerHTML, /data-double-chevron-direction="right"/);
});

test("factory supports custom labels, disabled state and activation callback", () => {
  const api = loadApi();
  let activated = 0;
  const button = api.createDoubleChevronButton({
    direction: "right",
    label: "Jump to end",
    onActivate: (event, target, direction) => {
      assert.equal(event.type, "click");
      assert.equal(target, button);
      assert.equal(direction, "right");
      activated += 1;
    }
  });
  assert.equal(button.attributes["aria-label"], "Jump to end");
  button.click();
  assert.equal(activated, 1);
  button.disabled = true;
  button.click();
  assert.equal(activated, 1);
  assert.throws(() => api.createDoubleChevronButton({ direction: "up" }), /Unsupported double-chevron direction/);
});

test("double-chevron buttons inherit canonical rail tokens and preserve a square minimum", () => {
  assert.match(styles, /\.sc-rail-element--double-chevron[\s\S]*?min-width:var\(--sc-rail-size\)/);
  assert.match(styles, /height:var\(--sc-rail-size\)/);
  assert.match(styles, /aspect-ratio:1\s*\/\s*1/);
  assert.match(styles, /stroke-width:var\(--sc-rail-chevron-stroke\)/);
  assert.match(styles, /background:var\(--sc-rail-bg\)/);
  assert.match(tokens, /--sc-rail-bg:\s*var\(--sc-secondary\)/);
  assert.match(styles, /outline:var\(--sc-focus\) solid var\(--sc-secondary\)/);
});

test("expandable rail cells retain square minimum width and grow for intrinsic content", () => {
  const rule = styles.match(/\.sc-expandable-rail-cell\s*\{[^}]+\}/)?.[0] || "";
  assert.match(rule, /width:max-content/);
  assert.match(rule, /min-width:var\(--sc-rail-size\)/);
  assert.match(rule, /height:var\(--sc-rail-size\)/);
  assert.match(rule, /aspect-ratio:1\s*\/\s*1/);
  assert.match(rule, /white-space:nowrap/);
});

test("both directions are catalogued inside the StudioRailElements gallery, not Reusable Elements", () => {
  assert.match(source, /\["left",\s*"right"\]\.forEach\(direction => \{/);
  assert.ok(source.includes('"double-chevron-" + direction + "-rail-action"'));
  assert.ok(source.includes("createDoubleChevronRail({"));
  assert.doesNotMatch(reusable, /double-chevron-left-rail-button|double-chevron-right-rail-button/);
  assert.ok(source.includes('section.dataset.subgroup = "03"'));
  assert.ok(source.includes('section.dataset.subgroupTitle = "Rail Elements"'));
  assert.ok(source.includes('button.addEventListener("pointerdown"'));
});

test("double-chevron specimen rail receives a definite square box before its 100% button", () => {
  const railBox = styles.match(/\.sc-rail-element-square > \.sc-chevron-button-rail\[data-orientation="single"\]\s*\{[^}]+\}/)?.[0] || "";
  const buttonBox = styles.match(/\.sc-rail-element-square > \.sc-chevron-button-rail\[data-orientation="single"\] > \.sc-rail-element--double-chevron\s*\{[^}]+\}/)?.[0] || "";
  assert.match(railBox, /display:grid/);
  assert.match(railBox, /width:100%/);
  assert.match(railBox, /height:100%/);
  assert.match(buttonBox, /width:100%/);
  assert.match(buttonBox, /height:100%/);
  assert.match(buttonBox, /flex:1 1 auto/);
});

import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import vm from "node:vm";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");

const layouts = [
  ["double-reset-left", ["reset", "chevron-left", "value", "chevron-right"]],
  ["double-reset-right", ["chevron-left", "value", "chevron-right", "reset"]],
  ["side-reset-left-rail-first", ["reset", "chevron-up-down", "value"]],
  ["side-reset-left-value-first", ["reset", "value", "chevron-up-down"]],
  ["side-reset-right-rail-first", ["chevron-up-down", "value", "reset"]],
  ["side-reset-right-value-first", ["value", "chevron-up-down", "reset"]]
];

test("number controls expose all six reset variants in the exact requested section order", async () => {
  const js = await read("../number-controls.js");
  const normalized = js.replace(/\s/g, "");
  for (const [layout, sections] of layouts) {
    assert.ok(js.includes(layout), "missing reset layout " + layout);
    assert.ok(normalized.includes(JSON.stringify(sections)), "missing ordered section contract for " + layout);
  }
  assert.ok(js.includes("createResetNumberControl"));
  assert.ok(js.includes("Reset Number Counter"));
});

test("reset variants reuse canonical reset, horizontal chevron, vertical chevron and number-value primitives", async () => {
  const js = await read("../number-controls.js");
  const rail = await read("../studio-rail-elements.js");
  assert.ok(js.includes("window.StudioRailElements.createResetButton"));
  assert.ok(js.includes("window.StudioChevronButtons.createRail"));
  assert.ok(js.includes('directions:["up","down"]'));
  assert.ok(js.includes('directions:["left"]') && js.includes('directions:["right"]'));
  assert.ok(js.includes('face.className = "sc-number-face"'));
  assert.ok(rail.includes("function createResetButton("));
});

test("reset variants restore the configured baseline and keep reset and adjustment states synchronized", async () => {
  const js = await read("../number-controls.js");
  assert.ok(js.includes("resetValue"));
  assert.ok(js.includes("resetButton.disabled"));
  assert.ok(js.includes("root.resetValue"));
  assert.ok(js.includes("numberchange"));
  assert.ok(js.includes("stopRepeat()"));
});

test("reset number layouts use shared split geometry and remain in the Number Controls library group", async () => {
  const css = await read("../studio-controls.css");
  const groups = await read("../library-groups.js");
  assert.ok(css.includes(".sc-number-reset-control"));
  assert.ok(css.includes(".sc-number-reset-control .sc-number-reset-cell"));
  assert.ok(css.includes("var(--sc-height)"));
  assert.ok(css.includes("var(--sc-stroke)"));
  assert.ok(groups.includes('[data-primitive-family="number-controls"]'));
});

test("number reset variants are mounted as six distinct Number Controls specimens", async () => {
  const js = await read("../number-controls.js");
  for (const title of [
    "Double-Sided Counter · Reset Left",
    "Double-Sided Counter · Reset Right",
    "Side Counter · Reset Left · Rail Before Value",
    "Side Counter · Reset Left · Rail After Value",
    "Side Counter · Reset Right · Rail Before Value",
    "Side Counter · Reset Right · Rail After Value"
  ]) assert.ok(js.includes(title), "missing specimen " + title);
});


class FakeElement {
  constructor() {
    this.children = [];
    this.dataset = {};
    this.attributes = {};
    this.listeners = new Map();
    this.classList = { add: (name) => { this.className = [this.className, name].filter(Boolean).join(" "); } };
    this.disabled = false;
  }
  append(...children) { this.children.push(...children); }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  addEventListener(type, callback) {
    const list = this.listeners.get(type) || [];
    list.push(callback);
    this.listeners.set(type, list);
  }
  dispatchEvent(event) {
    this.dispatched = this.dispatched || [];
    this.dispatched.push(event);
    for (const callback of this.listeners.get(event.type) || []) callback(event);
    return true;
  }
  trigger(type, event = {}) {
    for (const callback of this.listeners.get(type) || []) callback({ detail: 0, ...event, type });
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    if (selector === "button") return this.children.filter((child) => child.tagName === "button");
    return [];
  }
  contains(node) { return this === node || this.children.includes(node); }
}

class FakeCustomEvent {
  constructor(type, options = {}) { this.type = type; Object.assign(this, options); }
}

async function loadNumberControls() {
  const source = await read("../number-controls.js");
  const document = { createElement: () => new FakeElement(), querySelector: () => null };
  const window = {
    setTimeout, clearTimeout,
    StudioRailElements: {
      createResetButton({ label, disabled, className, onActivate }) {
        const button = new FakeElement();
        button.tagName = "button";
        button.className = className;
        button.disabled = Boolean(disabled);
        button.setAttribute("aria-label", label);
        button.dataset.resetSection = "X";
        button.addEventListener("click", onActivate);
        return button;
      }
    },
    StudioChevronButtons: {
      createRail({ directions, disabled, onStep, onButton }) {
        const rail = new FakeElement();
        rail.dataset.directions = directions.join(",");
        for (const direction of directions) {
          const button = new FakeElement();
          button.tagName = "button";
          button.disabled = Boolean(disabled);
          const delta = direction === "left" || direction === "down" ? -1 : 1;
          button.dataset.direction = direction;
          button.addEventListener("click", (event) => onStep(delta, event));
          onButton(button, direction, delta);
          rail.append(button);
        }
        return rail;
      }
    }
  };
  vm.runInNewContext(source, { window, document, CustomEvent: FakeCustomEvent, Number, Math, String, TypeError });
  return window.StudioNumberControls;
}

test("runtime DOM child order matches all six reset arrangements", async () => {
  const api = await loadNumberControls();
  const expected = [
    ["double-reset-left", ["reset", "chevron-left", "value", "chevron-right"]],
    ["double-reset-right", ["chevron-left", "value", "chevron-right", "reset"]],
    ["side-reset-left-rail-first", ["reset", "chevron-up-down", "value"]],
    ["side-reset-left-value-first", ["reset", "value", "chevron-up-down"]],
    ["side-reset-right-rail-first", ["chevron-up-down", "value", "reset"]],
    ["side-reset-right-value-first", ["value", "chevron-up-down", "reset"]]
  ];
  const describe = (node) => {
    if (node.dataset.resetSection === "X") return "reset";
    if (node.className === "sc-number-face") return "value";
    if (node.dataset.directions === "left") return "chevron-left";
    if (node.dataset.directions === "right") return "chevron-right";
    if (node.dataset.directions === "up,down") return "chevron-up-down";
    return "unknown";
  };
  for (const [layout, order] of expected) {
    const control = api.createResetNumberControl({ id: layout, value: 12, layout });
    assert.deepEqual(control.children.map(describe), order, layout);
  }
});

test("reset restores the configured baseline, emits reset/change events and disables at baseline", async () => {
  const api = await loadNumberControls();
  const control = api.createResetNumberControl({ id: "reset-runtime", value: 12, resetValue: 4, layout: "double-reset-left" });
  const reset = control.children[0];
  const events = [];
  control.addEventListener("numberreset", (event) => events.push(event));
  control.addEventListener("numberchange", (event) => events.push(event));
  assert.equal(control.getValue(), 12);
  assert.equal(reset.disabled, false);
  reset.trigger("click");
  assert.equal(control.getValue(), 4);
  assert.equal(reset.disabled, true);
  assert.deepEqual(events.map((event) => event.type), ["numberreset", "numberchange"]);
  assert.equal(control.reset(), false);
});

test("reset stays disabled for disabled counters and setValue synchronizes its state", async () => {
  const api = await loadNumberControls();
  const control = api.createResetNumberControl({ id: "disabled-reset", value: 5, layout: "side-reset-left-rail-first", disabled: true });
  const reset = control.children[0];
  assert.equal(reset.disabled, true);
  assert.equal(control.reset(), false);
  assert.equal(control.getValue(), 5);
  const active = api.createResetNumberControl({ id: "set-value-reset", value: 5, layout: "side-reset-right-value-first" });
  const activeReset = active.children[2];
  active.setValue(8);
  assert.equal(activeReset.disabled, false);
  active.setValue(5);
  assert.equal(activeReset.disabled, true);
});


test("horizontal and vertical chevrons retain decrease/increase direction semantics", async () => {
  const api = await loadNumberControls();
  const horizontal = api.createResetNumberControl({ id: "horizontal-directions", value: 10, layout: "double-reset-left" });
  horizontal.children[1].children[0].trigger("click");
  assert.equal(horizontal.getValue(), 9);
  horizontal.children[3].children[0].trigger("click");
  assert.equal(horizontal.getValue(), 10);

  const vertical = api.createResetNumberControl({ id: "vertical-directions", value: 10, layout: "side-reset-left-rail-first" });
  vertical.children[1].children[0].trigger("click");
  assert.equal(vertical.getValue(), 11);
  vertical.children[1].children[1].trigger("click");
  assert.equal(vertical.getValue(), 10);
});

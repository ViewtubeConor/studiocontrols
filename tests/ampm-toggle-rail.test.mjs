import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const railJs = readFileSync(new URL("../studio-rail-elements.js", import.meta.url), "utf8");
const railCss = readFileSync(new URL("../studio-rail-elements.css", import.meta.url), "utf8");
const publishJs = readFileSync(new URL("../publish-bar.js", import.meta.url), "utf8");
const publishCss = readFileSync(new URL("../publish-bar.css", import.meta.url), "utf8");
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");

test("AM/PM toggle is a canonical rail element with exclusive, accessible options", () => {
  assert.match(railJs, /function createAmPmToggleRail\(/);
  assert.match(railJs, /rail\.dataset\.railElement = "ampm-toggle"/);
  assert.match(railJs, /dataset\.half = option/);
  assert.match(railJs, /aria-pressed/);
  assert.match(railJs, /createAmPmToggleRail/);
});

test("AM/PM rail uses shared tier geometry and selected-state styling", () => {
  assert.match(railCss, /\.sc-ampm-toggle-rail/);
  assert.match(railCss, /var\(--sc-stroke\)/);
  assert.match(railCss, /var\(--sc-font-size\)/);
  assert.match(railCss, /aria-pressed=["']true["']/);
  assert.doesNotMatch(railCss, /--sc-(micro|mini|compact|medium|standard|supreme|macro|titanic)-/);
});

test("Rail Elements inventory includes AM/PM inside the canonical Elements subgroup", () => {
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.match(app, /railElements\.dataset\.subgroup = "03"/);
  assert.match(app, /data-rail-demo="ampm"/);
  assert.match(app, /createAmPmToggleRail/);
  assert.match(app, /AM\/PM TOGGLE/);
  assert.doesNotMatch(index, /studio-rail-elements-specimen\.js/);
});

test("Publisher Bar consumes the canonical AM/PM rail instead of owning separate buttons", () => {
  assert.match(publishJs, /createAmPmToggleRail/);
  assert.doesNotMatch(publishJs, /<button[^>]+data-half=["']AM["'][^>]*>AM<\/button>/);
  assert.doesNotMatch(publishCss, /\.pb-stack \[data-half\]\[aria-pressed=["']true["']\]/);
});

test("Publisher Bar synchronization maps minute-of-day boundaries to the correct AM/PM state", async () => {
  const { runInNewContext } = await import("node:vm");
  const browserWindow = {};
  runInNewContext(publishJs, { window: browserWindow, document: undefined });
  const syncAmPmRail = browserWindow.StudioPublishBar.syncAmPmRail;
  assert.equal(typeof syncAmPmRail, "function");
  assert.match(publishJs, /syncAmPmRail\s*\(\s*s\.t\s*,\s*ampmRail\s*\)/);

  const rail = { value: null, setValue(value) { this.value = value; } };
  syncAmPmRail(11 * 60 + 59, rail);
  assert.equal(rail.value, "AM");
  syncAmPmRail(12 * 60, rail);
  assert.equal(rail.value, "PM");
  syncAmPmRail(23 * 60 + 59, rail);
  assert.equal(rail.value, "PM");
  syncAmPmRail(0, rail);
  assert.equal(rail.value, "AM");
});

test("AM/PM rail changes exactly one selected value and respects disabled state", async () => {
  const { runInNewContext } = await import("node:vm");
  class FakeElement {
    constructor(tag) { this.tagName = tag; this.dataset = {}; this.attributes = {}; this.listeners = {}; this.children = []; this.disabled = false; }
    setAttribute(name, value) { this.attributes[name] = String(value); }
    getAttribute(name) { return this.attributes[name] ?? null; }
    addEventListener(type, listener) { (this.listeners[type] ||= []).push(listener); }
    append(child) { this.children.push(child); }
    dispatchEvent(event) { (this.listeners[event.type] || []).forEach(listener => listener(event)); return true; }
    click() { if (!this.disabled) this.dispatchEvent({ type: "click", target: this }); }
  }
  class FakeCustomEvent {
    constructor(type, options = {}) { this.type = type; this.detail = options.detail; this.bubbles = options.bubbles; }
  }
  const sandbox = {
    window: {},
    document: { createElement: tag => new FakeElement(tag) },
    CustomEvent: FakeCustomEvent
  };
  runInNewContext(railJs, sandbox);
  const changes = [];
  const rail = sandbox.window.StudioRailElements.createAmPmToggleRail({
    value: "AM", onChange: value => changes.push(value)
  });
  const [am, pm] = rail.children;
  assert.equal(rail.getValue(), "AM");
  assert.equal(am.getAttribute("aria-pressed"), "true");
  assert.equal(pm.getAttribute("aria-pressed"), "false");
  pm.click();
  assert.equal(rail.getValue(), "PM");
  assert.equal(am.getAttribute("aria-pressed"), "false");
  assert.equal(pm.getAttribute("aria-pressed"), "true");
  am.click();
  assert.equal(rail.getValue(), "AM");
  assert.deepEqual(changes, ["PM", "AM"]);
  rail.setDisabled(true);
  pm.click();
  assert.equal(rail.getValue(), "AM");
  assert.equal(pm.disabled, true);
});

test("AM/PM toggle owns only its outer perimeter and never adds a second side-action edge", () => {
  assert.match(railJs, /railClass\s*=\s*"sc-ampm-toggle-rail"/);
  assert.match(railJs, /button\.className\s*=\s*"sc-ampm-toggle__option"/);
  assert.doesNotMatch(railJs, /sc-side-action sc-ampm-toggle__option/);
  assert.match(railCss, /\.sc-ampm-toggle-rail[\s\S]*?\{[^}]*border-inline:\s*0/s);
  assert.match(railCss, /\.sc-ampm-toggle-rail\s*>\s*\.sc-ampm-toggle__option[\s\S]*?\{[^}]*border-inline:\s*0/s);
});

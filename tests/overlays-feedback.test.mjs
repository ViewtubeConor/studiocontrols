import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");

test("overlay runtime exposes exactly the eight supported Studio tiers", () => {
  const runtime = read("overlays-feedback.js");
  assert.match(runtime, /OVERLAY_TIERS\\s*=\\s*\\["titanic",\\s*"macro",\\s*"supreme",\\s*"standard",\\s*"medium",\\s*"compact",\\s*"mini",\\s*"micro"\\]/);
  assert.match(runtime, /dataset\.size/);
  assert.match(runtime, /sizeVariant/);
  assert.doesNotThrow(() => new vm.Script(runtime), "overlay runtime must parse as browser JavaScript");
  for (const component of ["StudioTooltip", "StudioPopover", "StudioModal", "StudioDrawer", "StudioAlert", "StudioToastStack", "useStudioToasts"]) {
    assert.match(runtime, new RegExp(component));
  }
});

test("overlay styles resolve geometry and pair colors from canonical sc tokens", () => {
  const css = read("overlays-feedback.css");
  for (const token of ["--sc-height", "--sc-stroke", "--sc-radius", "--sc-font-size", "--sc-primary", "--sc-secondary", "--sc-focus", "--sc-focus-outline", "--sc-focus-halo"]) {
    assert.ok(css.includes(token), `missing canonical token ${token}`);
  }
  assert.doesNotMatch(css, /--vt-studio-control-/);
  assert.match(css, /\.sc-overlay/);
});

test("overlay specimen includes all six designs and uses the canonical shared styles/runtime", () => {
  const html = read("reference-html/overlays-feedback/studio-overlays-feedback.html");
  for (const phrase of ["STUDIO OVERLAYS &amp; FEEDBACK", "HOVER ME", "FILTERS", "API QUOTA 90% USED", "CHANNEL AUTH EXPIRED", "SCHEDULED", "OPEN MODAL", "OPEN DRAWER", "PUSH TOAST"]) {
    assert.ok(html.includes(phrase), `missing specimen content: ${phrase}`);
  }
  for (const asset of ["../../studio-controls.css", "../../studio-button.js", "../../overlays-feedback.css", "../../overlays-feedback.js"]) {
    assert.ok(html.includes(asset), `specimen must load shared asset: ${asset}`);
  }
  for (const api of ["createTooltip", "createPopover", "createAlert", "createModal", "createDrawer", "createToastManager", "mountToastStack"]) {
    assert.ok(html.includes(api), `missing specimen API: ${api}`);
  }
  assert.doesNotMatch(html, /\.alert\s*\{|\.rail\s*\{|\.copy\s*\{|font-size:\s*var\(--small\)/);
});

test("overlay stylesheet and runtime are loaded by the library entry point", () => {
  const html = read("index.html");
  assert.match(html, /overlays-feedback\.css/);
  assert.match(html, /overlays-feedback\.js/);
});

test("overlay family is indexed as a single primary feedback family", () => {
  const index = read("reference-html/README.md");
  assert.match(index, /overlays-feedback/);
  const domain = read("reference-html/overlays-feedback/README.md");
  assert.match(domain, /studio-overlays-feedback\.html/);
});

test("overlays are assigned once to the dedicated Overlays & Feedback library group", () => {
  const groups = read("library-groups.js");
  const family = groups.match(/id: "overlays-feedback",[\s\S]*?specimens: \[([\s\S]*?)\]\s*}/)?.[1] || "";
  assert.match(family, /StudioOverlays/);
  assert.match(read("index.html"), /overlays-feedback\.js[\s\S]*library-groups\.js/);
});

test("global settings bar exposes the Overlays & Feedback inventory group", () => {
  const app = read("app.js");
  assert.match(app, /\["overlays-feedback", "OVERLAYS & FEEDBACK"\]/);
});

test("modal and drawer share pointer scrim dismissal and focus containment", () => {
  const runtime = read("overlays-feedback.js");
  assert.match(runtime, /portal\.addEventListener\("pointerdown"/);
  assert.match(runtime, /event\.key !== "Tab"/);
  assert.match(runtime, /aria-modal/);
  assert.match(runtime, /tone === "danger" \? "alertdialog"/);
});

test("new toast alerts inherit the live five-tier host size", () => {
  const runtime = read("overlays-feedback.js");
  assert.match(runtime, /sizeVariant: tierOf\(host\.dataset\.size \|\| size\)/);
  assert.match(runtime, /durationMs = 5000/);
});

test("overlay runtime retains dismissal, focus, tone and toast lifecycle contracts", () => {
  const runtime = read("overlays-feedback.js");
  for (const behavior of [
    'event.key === "Escape"',
    'event.key !== "Tab"',
    'aria-modal',
    'document.addEventListener("pointerdown"',
    'const TONES = ["info", "success", "warning", "danger"]',
    'durationMs = 5000',
    'slice(-Math.max(1, max))',
    'timers.forEach(clearTimeout)'
  ]) assert.ok(runtime.includes(behavior), `missing behavior contract: ${behavior}`);
});


test("alerts and toasts preserve semantic two-tone fills while inheriting split-shell geometry", () => {
  const css = read("overlays-feedback.css");
  const runtime = read("overlays-feedback.js");
  const controls = read("studio-controls.css");
  assert.match(controls, /\.sc-split-shell\s*\{[^}]*height:\s*var\(--sc-height\)/s);
  assert.match(controls, /\.sc-split-shell\[data-split="left"\]\s*\{[^}]*grid-template-columns:\s*var\(--sc-split-rail-track\) minmax\(0,1fr\)/s);
  assert.match(controls, /\.sc-split-shell\[data-split="left"\]\[data-end-rail="true"\]\s*\{[^}]*var\(--sc-split-rail-track\)/s);
  assert.match(controls, /\.sc-split-shell\s*>\s*\.sc-rail\s*\{[^}]*width:\s*var\(--sc-split-rail-track\)/s);
  assert.match(controls, /\.sc-split-shell\s*>\s*\.sc-rail\s*>\s*svg:not\(\.sc-chevron\)\s*\{[^}]*width:min\(var\(--sc-icon-size, var\(--sc-font-size\)\),90%\)/s);
  for (const [tone,color] of [["info","#36e0f6"],["success","#3fee56"],["warning","#ffda47"],["danger","#fa618a"]]) {
    assert.ok(css.includes(`.sc-overlay-alert[data-tone="${tone}"] { --sco-tone:${color}; }`));
  }
  assert.match(css, /\.sc-overlay-alert > \.sc-overlay-alert__rail[^}]*background:\s*var\(--sco-tone\)/s);
  assert.match(css, /\.sc-overlay-alert__copy[^}]*background:\s*color-mix\(in srgb, white 80%, var\(--sco-tone\) 20%\)/s);
  assert.match(controls, /\.sc-split-shell\s*>\s*\.sc-rail\s*\{[^}]*background:\s*var\(--sc-secondary\)/s);
  assert.match(controls, /\.sc-rail\[data-rail="end"\]\s*\{[^}]*border-left:\s*var\(--sc-stroke\)/s);
  assert.doesNotMatch(css, /\.sc-overlay-alert[^}]*\.sc-overlay-alert__dismiss\s*\{/s);
  assert.doesNotMatch(css, /\.sc-overlay-alert__text[^}]*background:\s*var\(--sc-field-rest\)/s);
  assert.doesNotMatch(css, /\.sc-overlay-alert(?:__rail|__dismiss) svg[^}]*width:/s);
  assert.doesNotMatch(css, /\.sc-overlay-alert__text[^}]*font-(?:size|weight):/s);
  assert.match(runtime, /root\.dataset\.endRail\s*=\s*"true"/);
  assert.match(runtime, /sc-split-shell sc-split-control sc-overlay-alert/);
  assert.match(runtime, /sc-rail sc-split-rail sc-overlay-alert__rail/);
  assert.match(runtime, /sc-rail sc-split-rail sc-overlay-alert__dismiss/);
  assert.match(runtime, /const primaryText = title \|\| ""/);
  assert.match(runtime, /if \(message && format !== "one-line"\)/);
});

test("alerts and toasts inherit all three global text formats, including live toast updates", () => {
  const runtime = read("overlays-feedback.js");
  const app = read("app.js");
  assert.match(runtime, /TEXT_FORMATS\s*=\s*\["one-line",\s*"two-line",\s*"title-subtitle"\]/);
  assert.match(runtime, /const globalTextFormat = \(\) => document\.querySelector\("#text-format"\)\?\.value \|\| document\.documentElement\.dataset\.textFormat \|\| "one-line"/);
  assert.match(runtime, /text\.dataset\.textBase = title \|\| ""/);
  assert.match(runtime, /text\.dataset\.textSubtitle = message \|\| ""/);
  assert.match(runtime, /textFormat: globalTextFormat\(\) \|\| item\.textFormat/);
  assert.match(app, /querySelectorAll\("\[data-text-base\]"\)/);
  assert.match(app, /node\.dataset\.textFormat = format/);
  assert.doesNotMatch(runtime, /fontSize|fontWeight|font-size|font-weight/);
});

test("modal and drawer are Studio module compositions with canonical split buttons", () => {
  const runtime = read("overlays-feedback.js");
  const css = read("overlays-feedback.css");
  assert.match(runtime, /OVERLAY_TIERS\s*=\s*\["titanic",\s*"macro",\s*"supreme",\s*"standard",\s*"medium",\s*"compact",\s*"mini",\s*"micro"\]/);
  assert.match(runtime, /StudioButton\.create\(/);
  assert.match(runtime, /sc-module sc-overlay-dialog/);
  assert.match(runtime, /sc-module-head sc-split-shell sc-split-control sc-overlay-dialog__head/);
  assert.match(runtime, /sc-module-body sc-overlay-dialog__body/);
  assert.match(runtime, /sc-module-foot sc-overlay-dialog__foot/);
  assert.match(runtime, /sc-rail sc-split-rail sc-overlay-dialog__close/);
  assert.match(runtime, /item\.size\s*\|\|\s*actionSize/);
  assert.match(css, /\.sc-overlay-dialog__foot\s+\.sc-studio-button/);
  assert.doesNotMatch(css, /\.sc-overlay-dialog__foot button\s*\{/);
});

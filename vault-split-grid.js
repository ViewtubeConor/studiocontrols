(() => {
"use strict";
const host = document.querySelector("#direct-primitives");
if (!host || host.querySelector('[data-primitive="StudioVaultSplitGrid"]')) return;
const missing = ["StudioXCheckbox", "StudioThumbnailContainer", "StudioSpectrumTag", "StudioIcon"].filter((name) => !globalThis[name]);
if (missing.length) { console.warn("[vault-split-grid] Missing building blocks:", missing.join(", ")); return; }

// Horizontal pin: the Video Catalog "pin" path (M9 3h6l-1 7 3 3H7l3-3-1-7zM12 13v8) pre-rotated 90 degrees.
const PIN_PATH = "M21 9v6l-7-1-3 3V7l3 3 7-1zM11 12H3";
const TYPE_ICONS = { image: "image", video: "video", document: "file-text", audio: "music" };
const SAMPLE = [
  { id: "napoleonic", name: "Napoleonic Military Aesthetics — Full Visual Study", type: "video", source: "UPLOAD", tags: ["INTRO", "SET", "BROLL"], views: "128K", duration: "12:48", date: "12/18/26" },
  { id: "spline", name: "Spline · Ambient Geometry Study For Title Sequences", type: "image", source: "AI", tags: ["THUMB", "FACE", "HERO"], views: "42.6K", duration: "0:58", date: "12/12/26" },
  { id: "script", name: "The Visual History Of The Empire — Episode Twelve Script", type: "document", source: "PROJECT", tags: ["SCRIPT", "DRAFT", "VLOG"], views: "9.4K", duration: "8:16", date: "11/29/26" },
  { id: "hum", name: "Desk Hum Ambient Loop — Continuous Take For B-Roll Beds", type: "audio", source: "UPLOAD", tags: ["AMB", "LOOP", "DESK"], views: "3.2K", duration: "1:24", date: "11/21/26" },
  { id: "cavalry", name: "Cavalry Charge Explained With Field Gear B-Roll Package", type: "video", source: "IMPORT", tags: ["GEAR", "BROLL", "CAM"], views: "21.8K", duration: "14:02", date: "11/15/26" },
  { id: "logo", name: "Brand Logo Mark Variants — Primary Lockup And Monochrome", type: "image", source: "UPLOAD", tags: ["BRAND", "LOGO", "MARK"], views: "64.1K", duration: "0:47", date: "11/9/26" },
  { id: "brief", name: "Sponsorship Deal Brief And Legal Clearance Notes", type: "document", source: "PROJECT", tags: ["DEAL", "BRIEF", "LEGAL"], views: "5.6K", duration: "22:31", date: "11/2/26" },
  { id: "sting", name: "Subscribe Sting And Call-To-Action Outro Package", type: "audio", source: "AI", tags: ["STING", "CTA", "OUTRO"], views: "88.3K", duration: "0:59", date: "10/27/26" }
];

const state = { assets: SAMPLE.map((a) => ({ ...a, tags: [...a.tags] })), selected: new Set(), pinned: new Set(), ratio: "16:9", anchor: null };
const rows = new Map();
const reduceMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const make = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
const tier = (n, size) => { n.dataset.size = size; n.dataset.sizeTierOrigin = size; n.dataset.sizeTierScaling = "preserve-ratio"; return n; };
const icon = (name) => globalThis.StudioIcon.markup(name);

const root = make("section", "sc-section sc-tier-scope vsg");
Object.assign(root.dataset, {
  primitive: "StudioVaultSplitGrid", vtStudioComposition: "true",
  size: document.querySelector("#size-tier")?.value || "standard",
  sizeTierScope: "composition", sizeTierPolicy: "preserve-ratios", sizeTierBase: "standard", sizeTierReference: "standard",
  ratio: state.ratio
});
root.innerHTML =
  '<div class="sc-section-head"><h2>VAULT SPLIT RAIL GRID</h2><p>SPLIT RAIL ICON GRID · STANDARD TYPE BADGE · PIN STRIP · SUPREME X CHECKBOX · VIDEO CATALOG BADGES · SPECTRUM TAGS</p></div>' +
  '<div class="vsg__frame">' +
    '<div class="vsg__toolbar">' +
      '<div class="vsg__ratio" role="group" aria-label="Preview aspect ratio">' +
        '<button class="sc-control sc-button" type="button" data-ratio="1:1" aria-pressed="false" data-size="standard" data-fixed-size="standard">1:1</button>' +
        '<button class="sc-control sc-button" type="button" data-ratio="16:9" aria-pressed="true" data-size="standard" data-fixed-size="standard">16:9</button>' +
      '</div>' +
      '<div class="vsg__count" role="status" aria-live="polite"></div>' +
    '</div>' +
    '<div class="vsg__viewport" role="region" aria-label="Vault assets" tabindex="0">' +
      '<div class="vsg__grid" role="grid" aria-label="Vault asset split rail grid">' +
        '<div class="vsg__row vsg__head" role="row"></div>' +
        '<div class="vsg__body" role="rowgroup"></div>' +
      '</div>' +
    '</div>' +
  '</div>' +
  '<div class="vsg__live" aria-live="polite"></div>';
const grid = root.querySelector(".vsg__grid");
const head = root.querySelector(".vsg__head");
const body = root.querySelector(".vsg__body");
const count = root.querySelector(".vsg__count");
const live = root.querySelector(".vsg__live");

const checkbox = (asset, all = false) => {
  const n = globalThis.StudioXCheckbox.create({ label: all ? "Select all assets" : "Select " + asset.name, checked: false, size: all ? "standard" : "supreme" });
  n.classList.add("vsg__checkbox");
  n.dataset.assetSelect = all ? "all" : asset.id;
  if (!all) n.dataset.vsgFace = "";
  return tier(n, all ? "standard" : "supreme");
};
const typeBadge = (asset) => {
  const n = make("span", "sc-control sc-button sc-square-icon-button sc-square-icon-badge sc-scope vsg__badge");
  n.dataset.primitive = "StudioSquareIconBadge"; n.dataset.vtStudioControl = "true"; n.dataset.vsgBadge = "";
  n.setAttribute("role", "img"); n.setAttribute("aria-label", asset.type + " asset");
  n.innerHTML = '<span class="sc-square-icon-stage">' + icon(TYPE_ICONS[asset.type] || "file") + "</span>";
  return tier(n, "standard");
};
const pinButton = (asset) => {
  const n = make("button", "vsg__pin");
  n.type = "button"; n.dataset.assetPin = asset.id;
  n.setAttribute("aria-pressed", "false"); n.setAttribute("aria-label", "Pin " + asset.name); n.title = "Pin to top";
  n.innerHTML = '<svg class="vsg__pin-glyph" viewBox="2 6 20 12" aria-hidden="true" focusable="false"><path d="' + PIN_PATH + '"/></svg>';
  return n;
};
const preview = (asset) => {
  const n = globalThis.StudioThumbnailContainer.create({ src: asset.thumbnailUrl || "", alt: asset.name + " preview", aspectRatio: state.ratio, placeholderTone: state.assets.indexOf(asset) * 2 });
  n.classList.add("vsg__thumbnail");
  return n;
};
const metaBadge = (kind, label, color, name) => {
  const n = make("span", "vt-studio-split-left-spectrum-tag");
  n.style.setProperty("--vt-spectrum-tag-color", color);
  n.setAttribute("role", "img"); n.setAttribute("aria-label", name);
  const glyph = make("span", "vt-studio-split-left-spectrum-tag__icon"); glyph.setAttribute("aria-hidden", "true"); glyph.innerHTML = icon(kind);
  const text = make("span", "vt-studio-split-left-spectrum-tag__text", label); text.setAttribute("aria-hidden", "true");
  n.append(glyph, text);
  return n;
};
const tagStack = (asset) => {
  const stack = make("div", "vsg__tags");
  asset.tags.slice(0, 3).forEach((label) => {
    const slot = make("div", "vsg__tag-slot");
    slot.innerHTML = globalThis.StudioSpectrumTag.createStudioSpectrumTag({ label, spectrumKey: label, size: "16px", interactive: false, className: "vsg__tag" });
    stack.append(slot);
  });
  while (stack.children.length < 3) stack.append(make("div", "vsg__tag-slot"));
  return stack;
};
const cell = (cls, role = "cell") => { const n = make("div", "vsg__cell " + cls); n.setAttribute("role", role); return n; };

head.innerHTML =
  '<div class="vsg__cell vsg__head-cell vsg__head-rail" role="columnheader" aria-label="Library">' + globalThis.StudioIcon.rail("layout-grid", "start") + "</div>";
const selectHead = cell("vsg__head-cell vsg__head-select", "columnheader"); selectHead.append(checkbox(null, true));
const thumbHead = cell("vsg__head-cell vsg__head-glyph", "columnheader"); thumbHead.setAttribute("aria-label", "Thumbnail"); thumbHead.innerHTML = icon("image");
head.append(selectHead, thumbHead);
["Title", "Tags", "Source"].forEach((label) => { const h = cell("vsg__head-cell", "columnheader"); h.textContent = label; head.append(h); });

const buildRow = (asset) => {
  const row = make("div", "vsg__row vsg__asset");
  row.dataset.assetRow = asset.id; row.setAttribute("role", "row");
  const pt = cell("vsg__cell--pt"); pt.append(typeBadge(asset), pinButton(asset));
  const select = cell("vsg__cell--select"); select.append(checkbox(asset));
  const media = cell("vsg__cell--preview"); media.append(preview(asset), make("span", "vsg__index"));
  media.lastChild.setAttribute("aria-hidden", "true");
  const name = cell("vsg__cell--name");
  const title = make("div", "vsg__title", asset.name);
  const meta = make("div", "vsg__meta");
  meta.append(
    metaBadge("eye", asset.views, "var(--sc-primary)", asset.views + " views"),
    metaBadge("clock", asset.duration, "var(--sc-secondary)", "Length " + asset.duration),
    metaBadge("calendar", asset.date, "var(--sc-primary)", "Published " + asset.date)
  );
  name.append(title, meta);
  const tagCell = cell("vsg__cell--tags"); tagCell.append(tagStack(asset));
  const source = cell("vsg__cell--source", "cell"); source.textContent = asset.source;
  row.append(pt, select, media, name, tagCell, source);
  rows.set(asset.id, row);
  return row;
};

const order = () => state.assets.map((a, i) => ({ a, i })).sort((x, y) => (state.pinned.has(y.a.id) - state.pinned.has(x.a.id)) || (x.i - y.i)).map((x) => x.a.id);
const layout = (animate) => {
  const before = new Map();
  if (animate && !reduceMotion()) rows.forEach((r, id) => before.set(id, r.getBoundingClientRect().top));
  const ids = order();
  ids.forEach((id, i) => {
    const r = rows.get(id);
    body.append(r);
    r.setAttribute("aria-rowindex", String(i + 2));
    r.querySelector(".vsg__index").textContent = String(i + 1);
  });
  before.forEach((top, id) => {
    const r = rows.get(id), delta = top - r.getBoundingClientRect().top;
    if (delta) r.animate([{ transform: "translateY(" + delta + "px)" }, { transform: "none" }], { duration: 240, easing: "cubic-bezier(.2,.8,.2,1)" });
  });
};

const sync = () => {
  root.querySelectorAll("[data-asset-select]").forEach((n) => {
    const id = n.dataset.assetSelect;
    const on = id === "all" ? state.selected.size === state.assets.length : state.selected.has(id);
    const mixed = id === "all" && state.selected.size > 0 && state.selected.size < state.assets.length;
    n.classList.toggle("is-on", on);
    n.setAttribute("aria-checked", mixed ? "mixed" : String(on));
    n.setAttribute("aria-pressed", String(on));
    n.dataset.state = on ? "on" : "off";
  });
  root.querySelectorAll("[data-asset-pin]").forEach((n) => {
    const on = state.pinned.has(n.dataset.assetPin), a = state.assets.find((x) => x.id === n.dataset.assetPin);
    n.setAttribute("aria-pressed", String(on));
    n.setAttribute("aria-label", (on ? "Unpin " : "Pin ") + (a ? a.name : "asset"));
    n.title = on ? "Unpin" : "Pin to top";
  });
  rows.forEach((r, id) => {
    r.classList.toggle("is-selected", state.selected.has(id));
    r.classList.toggle("is-pinned", state.pinned.has(id));
  });
  root.querySelectorAll("[data-ratio]").forEach((n) => n.setAttribute("aria-pressed", String(n.dataset.ratio === state.ratio)));
  root.dataset.ratio = state.ratio;
  count.textContent = state.selected.size + " OF " + state.assets.length + " SELECTED · " + state.pinned.size + " PINNED";
};

// Face (Supreme) and badge (Standard) heights come from the tier-scoped children, so the composition keeps its mixed-tier ratios.
const fitTitleColumn = () => {
  const probe = make("span", "vsg__title");
  probe.style.cssText = "position:absolute;visibility:hidden;display:inline-block;white-space:nowrap;padding:0;overflow:visible";
  grid.append(probe);
  const longest = Math.max(0, ...state.assets.map((a) => { probe.textContent = a.name; return probe.getBoundingClientRect().width; }));
  probe.remove();
  grid.style.setProperty("--vsg-col-title", "0px");
  const pad = parseFloat(getComputedStyle(root).getPropertyValue("--vsg-title-pad")) || 24;
  const metaNeed = Math.max(0, ...[...body.querySelectorAll(".vsg__meta")].map((m) => m.scrollWidth + pad));
  const titles = [...body.querySelectorAll(".vsg__title")];
  const lines = (el) => {
    const previous = el.style.display;
    el.style.display = "block";
    const range = document.createRange();
    range.selectNodeContents(el);
    const tops = new Set([...range.getClientRects()].map((r) => Math.round(r.top)));
    el.style.display = previous;
    return tops.size;
  };
  let width = Math.max(Math.ceil(longest / 2) + pad, metaNeed);
  for (let i = 0; i < 80; i++) {
    grid.style.setProperty("--vsg-col-title", width + "px");
    if (titles.every((t) => lines(t) <= 2)) break;
    width += 6;
  }
};
const updateMetrics = () => {
  const read = (n) => (n ? getComputedStyle(n).getPropertyValue("--sc-height").trim() : "");
  const face = read(root.querySelector("[data-vsg-face]")), badge = read(root.querySelector("[data-vsg-badge]"));
  if (face) root.style.setProperty("--vsg-face", face);
  if (badge) root.style.setProperty("--vsg-badge", badge);
  fitTitleColumn();
};
let frame = 0;
const scheduleMetrics = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(updateMetrics); };

root.addEventListener("click", (event) => {
  const b = event.target.closest("button");
  if (!b || !root.contains(b)) return;
  if (b.dataset.ratio) {
    state.ratio = b.dataset.ratio;
    state.assets.forEach((a) => rows.get(a.id).querySelector(".vsg__cell--preview").firstElementChild.replaceWith(preview(a)));
    sync();
    return;
  }
  if (b.dataset.assetPin) {
    event.stopPropagation();
    const id = b.dataset.assetPin, on = !state.pinned.has(id);
    on ? state.pinned.add(id) : state.pinned.delete(id);
    layout(true); sync();
    live.textContent = (on ? "Pinned " : "Unpinned ") + state.assets.find((a) => a.id === id).name;
    return;
  }
  if (b.dataset.assetSelect) {
    const id = b.dataset.assetSelect;
    if (id === "all") {
      if (state.selected.size === state.assets.length) state.selected.clear();
      else state.assets.forEach((a) => state.selected.add(a.id));
    } else {
      const next = !state.selected.has(id), ids = order(), to = ids.indexOf(id);
      const from = event.shiftKey && state.anchor ? ids.indexOf(state.anchor) : to;
      ids.slice(Math.min(from, to), Math.max(from, to) + 1).forEach((key) => (next ? state.selected.add(key) : state.selected.delete(key)));
      state.anchor = id;
    }
    sync();
  }
});

state.assets.forEach(buildRow);
host.append(root);
if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier")?.value || "standard");
layout(false); sync(); updateMetrics();
new MutationObserver(scheduleMetrics).observe(root, { subtree: true, attributes: true, attributeFilter: ["data-size"] });
if (document.fonts?.ready) document.fonts.ready.then(scheduleMetrics);

globalThis.StudioVaultSplitGrid = Object.freeze({
  element: root,
  getState: () => ({ ratio: state.ratio, selected: [...state.selected], pinned: [...state.pinned], order: order() }),
  pin: (id, on = true) => { on ? state.pinned.add(id) : state.pinned.delete(id); layout(true); sync(); },
  select: (ids) => { state.selected = new Set(ids); sync(); }
});
})();
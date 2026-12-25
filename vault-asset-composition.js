(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive-family="vault-asset-list-filmstrip"]')) return;

  const demoAssets = [
    { id:"asset-tour-intro", name:"Tour intro", type:"video", source:"Upload", tags:["INTRO","STUDIO","BROLL"] },
    { id:"asset-face-shot", name:"Face shot", type:"image", source:"AI", tags:["THUMB","FACE","HERO"] },
    { id:"asset-episode-script", name:"Episode 12 script", type:"document", source:"Project", tags:["SCRIPT","DRAFT","VLOG"] },
    { id:"asset-desk-hum", name:"Desk hum", type:"audio", source:"Upload", tags:["AMBIENT","LOOP","DESK"] },
    { id:"asset-gear-broll", name:"Gear b-roll", type:"video", source:"Import", tags:["GEAR","BROLL","REVIEW"] },
    { id:"asset-logo-mark", name:"Logo mark", type:"image", source:"Upload", tags:["BRAND","LOGO","OVERLAY"] },
    { id:"asset-sponsor-brief", name:"Sponsor brief", type:"document", source:"Import", tags:["SPONSOR","BRIEF","LEGAL"] },
    { id:"asset-subscribe-sting", name:"Subscribe sting", type:"audio", source:"AI", tags:["STING","CTA","OUTRO"] }
  ];
  const state = { assets: demoAssets.map(asset => ({ ...asset, tags: [...asset.tags] })), selected:new Set(), pinned:new Set(), ratio:"1:1", anchor:null };
  const typeIcons = { image:"image", video:"video", document:"file-text", audio:"music" };
  const root = document.createElement("section");
  root.className = "sc-section sc-tier-scope vault-assets";
  root.dataset.primitiveFamily = "vault-asset-list-filmstrip";
  root.dataset.vtStudioComposition = "true";
  root.dataset.size = document.querySelector("#size-tier")?.value || "standard";
  root.dataset.sizeTierScope = "composition";
  root.dataset.sizeTierPolicy = "dominant";
  root.dataset.sizeTierBase = "standard";
  root.innerHTML = [
    '<div class="sc-section-head"><h2>VAULT ASSET LIST + FILMSTRIP</h2><p>SHARED SELECTION · EDITABLE TITLES · PINNED ASSETS · SPECTRUM TAGS</p></div>',
    '<div class="vault-assets__toolbar">',
      '<div class="vault-assets__ratio" role="group" aria-label="Thumbnail ratio">',
        '<button class="sc-control sc-button" type="button" data-ratio="1:1" aria-pressed="true">1:1</button>',
        '<button class="sc-control sc-button" type="button" data-ratio="16:9" aria-pressed="false">16:9</button>',
      '</div>',
      '<div class="vault-assets__count" role="status" aria-live="polite"></div>',
    '</div>',
    '<section class="vault-assets__module" aria-label="Asset list view">',
      '<div class="vault-assets__list-scroll"><div class="vault-assets__list" data-view-kind="list"></div></div>',
    '</section>',
    '<section class="vault-assets__module vault-assets__filmstrip-module" aria-label="Asset filmstrip view">',
      '<div class="vault-assets__filmstrip-bar">',
        '<button class="sc-control sc-button" type="button" data-glide="-1" aria-label="Glide filmstrip left"></button>',
        '<span>FILMSTRIP</span>',
        '<button class="sc-control sc-button" type="button" data-glide="1" aria-label="Glide filmstrip right"></button>',
      '</div>',
      '<div class="vault-assets__filmstrip" data-view-kind="filmstrip"></div>',
    '</section>'
  ].join("");

  root.querySelector('[data-glide="-1"]').innerHTML = globalThis.StudioIcon.markup("chevron-left");
  root.querySelector('[data-glide="1"]').innerHTML = globalThis.StudioIcon.markup("chevron-right");
  const list = root.querySelector(".vault-assets__list");
  const strip = root.querySelector(".vault-assets__filmstrip");
  const count = root.querySelector(".vault-assets__count");
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const setChecked = (button, checked) => {
    button.classList.toggle("is-on", checked);
    button.setAttribute("aria-checked", String(checked));
    button.setAttribute("aria-pressed", String(checked));
    button.dataset.state = checked ? "on" : "off";
  };
  const checkbox = (asset, all = false) => {
    const button = globalThis.StudioXCheckbox.create({
      label: all ? "Select all assets" : "Select " + asset.name,
      checked: all ? state.selected.size === state.assets.length : state.selected.has(asset.id),
      size:"supreme"
    });
    button.classList.add("vault-assets__x");
    button.dataset.assetSelect = all ? "all" : asset.id;
    return button;
  };
  const iconMarkup = (asset) => globalThis.StudioIcon.markup(typeIcons[asset.type] || "file");
  const typeCell = (asset, filmstrip = false) => {
    const cell = make("span", (filmstrip ? "vault-assets__filmstrip-type" : "vault-assets__type-cell") + " sc-control");
    cell.dataset.assetType = asset.id;
    cell.dataset.type = asset.type;
    cell.dataset.vtStudioControl = "true";
    cell.dataset.size = "supreme";
    cell.setAttribute("role", "img");
    cell.setAttribute("aria-label", asset.type + " asset");
    cell.innerHTML = globalThis.StudioIcon.rail(typeIcons[asset.type] || "file", "start");
    return cell;
  };
  const tagMarkup = (label) => globalThis.StudioSpectrumTag.createStudioSpectrumTag({
    label, spectrumKey:label, size:"20px", interactive:false, className:"vault-assets__tag"
  });
  const tagsCell = (asset, filmstrip = false) => {
    const cell = make("div", filmstrip ? "vault-assets__filmstrip-tags" : "vault-assets__list-tags");
    cell.dataset.assetTags = asset.id;
    asset.tags.slice(0,3).forEach(tag => {
      const slot = make("div", "vault-assets__tag-slot");
      slot.innerHTML = tagMarkup(tag);
      cell.append(slot);
    });
    while (cell.children.length < 3) cell.append(make("div", "vault-assets__tag-slot"));
    return cell;
  };
  const star = (asset) => {
    const button = make("button", "sc-binary-control sc-binary-choice is-solid is-checkbox vault-assets__star");
    button.type = "button";
    button.dataset.assetPin = asset.id;
    button.dataset.vtStudioControl = "true";
    button.dataset.size = "supreme";
    button.setAttribute("aria-pressed", String(state.pinned.has(asset.id)));
    button.setAttribute("aria-label", (state.pinned.has(asset.id) ? "Unpin " : "Pin ") + asset.name);
    button.classList.toggle("is-on", state.pinned.has(asset.id));
    button.innerHTML = '<svg class="vault-assets__star-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2.8 2.85 5.78 6.38.93-4.62 4.5 1.09 6.36L12 17.37l-5.7 3 1.09-6.36-4.62-4.5 6.38-.93z"/></svg>';
    return button;
  };
  const preview = (asset) => {
    const cell = make("div", "vault-assets__preview");
    cell.dataset.assetPreview = asset.id;
    if (asset.thumbnailUrl) {
      const image = make("img", "vault-assets__thumbnail");
      image.src = asset.thumbnailUrl;
      image.alt = asset.name + " preview";
      image.loading = "lazy";
      cell.append(image);
    } else {
      const placeholder = make("div", "vault-assets__thumbnail-placeholder");
      placeholder.dataset.type = asset.type;
      placeholder.textContent = asset.type.toUpperCase();
      cell.append(placeholder);
    }
    return cell;
  };
  const displayTitle = (asset, filmstrip = false) => {
    const button = make("button", filmstrip ? "vault-assets__filmstrip-title" : "vault-assets__list-title", asset.name);
    button.type = "button";
    button.dataset.assetName = asset.id;
    button.setAttribute("aria-label", "Rename " + asset.name);
    return button;
  };
  const editTitle = (button, asset) => {
    const filmstripTitle = button.classList.contains("vault-assets__filmstrip-title");
    const input = make("input", "sc-input vault-assets__title-input" + (filmstripTitle ? " vault-assets__title-input--filmstrip" : ""));
    input.type = "text";
    input.value = asset.name;
    input.setAttribute("aria-label", "Asset title");
    input.autocomplete = "off";
    button.replaceWith(input);
    input.focus();
    input.select();
    let closed = false;
    const close = (save, focus) => {
      if (closed) return;
      closed = true;
      if (save && input.value.trim()) asset.name = input.value.trim();
      const next = displayTitle(asset, button.classList.contains("vault-assets__filmstrip-title"));
      input.replaceWith(next);
      if (focus) next.focus({ preventScroll:true });
    };
    input.addEventListener("blur", () => close(true, false), { once:true });
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") { event.preventDefault(); close(true, true); }
      if (event.key === "Escape") { event.preventDefault(); close(false, true); }
    });
  };
  const listCell = (className, content) => {
    const cell = make("div", className);
    if (content) cell.append(content);
    return cell;
  };
  const renderList = () => {
    const fragment = document.createDocumentFragment();
    const heads = make("div", "vault-assets__column-heads");
    heads.dataset.viewHeader = "true";
    const first = make("div", "vault-assets__column-head vault-assets__column-head--corner");
    first.innerHTML = globalThis.StudioIcon.rail("folder", "start");
    first.append(make("span", "vault-assets__column-label", "ASSETS"));
    heads.append(first);
    ["PREVIEW","NAME","TYPE","TAGS","SOURCE","PIN"].forEach(label => heads.append(make("div", "vault-assets__column-head", label)));
    fragment.append(heads);
    state.assets.forEach(asset => {
      const row = make("div", "vault-assets__row");
      row.dataset.assetRow = asset.id;
      row.classList.toggle("is-selected", state.selected.has(asset.id));
      row.append(listCell("vault-assets__select", checkbox(asset)));
      row.append(listCell("vault-assets__preview-cell", preview(asset)));
      row.append(listCell("vault-assets__name-cell", displayTitle(asset)));
      row.append(listCell("vault-assets__type-cell-wrap", typeCell(asset)));
      row.append(listCell("vault-assets__tags-cell", tagsCell(asset)));
      row.append(listCell("vault-assets__source-cell", make("span", "vault-assets__source", asset.source)));
      row.append(listCell("vault-assets__pin-cell", star(asset)));
      fragment.append(row);
    });
    list.replaceChildren(fragment);
  };
  const renderFilmstrip = () => {
    const fragment = document.createDocumentFragment();
    state.assets.forEach(asset => {
      const frame = make("article", "vault-assets__frame");
      frame.dataset.assetFrame = asset.id;
      frame.classList.toggle("is-selected", state.selected.has(asset.id));
      frame.classList.toggle("is-pinned", state.pinned.has(asset.id));
      frame.append(displayTitle(asset, true));
      frame.append(preview(asset));
      const controls = make("div", "vault-assets__frame-controls");
      const select = make("div", "vault-assets__frame-select");
      select.append(checkbox(asset));
      controls.append(select, typeCell(asset, true));
      const pin = make("div", "vault-assets__frame-pin");
      pin.append(star(asset));
      controls.append(pin);
      frame.append(controls, tagsCell(asset, true));
      fragment.append(frame);
    });
    strip.replaceChildren(fragment);
  };
  const sync = () => {
    root.querySelectorAll("[data-asset-select]").forEach(button => {
      const id = button.dataset.assetSelect;
      setChecked(button, id === "all" ? state.selected.size === state.assets.length : state.selected.has(id));
    });
    root.querySelectorAll("[data-asset-pin]").forEach(button => {
      const pinned = state.pinned.has(button.dataset.assetPin);
      button.classList.toggle("is-on", pinned);
      button.setAttribute("aria-pressed", String(pinned));
      const asset = state.assets.find(item => item.id === button.dataset.assetPin);
      button.setAttribute("aria-label", (pinned ? "Unpin " : "Pin ") + (asset?.name || "asset"));
    });
    root.querySelectorAll("[data-asset-row],[data-asset-frame]").forEach(row => {
      const id = row.dataset.assetRow || row.dataset.assetFrame;
      row.classList.toggle("is-selected", state.selected.has(id));
      row.classList.toggle("is-pinned", state.pinned.has(id));
    });
    count.textContent = state.selected.size + " OF " + state.assets.length + " SELECTED · " + state.pinned.size + " PINNED";
  };
  const render = () => {
    const left = strip.scrollLeft;
    renderList();
    renderFilmstrip();
    strip.scrollLeft = left;
    root.querySelectorAll("[data-ratio]").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.ratio === state.ratio));
    });
    root.dataset.ratio = state.ratio;
    sync();
  };
  let glideFrame = 0;
  let glideTarget = 0;
  const glide = direction => {
    const first = strip.firstElementChild;
    if (!first) return;
    const distance = first.getBoundingClientRect().width;
    const max = Math.max(0, strip.scrollWidth - strip.clientWidth);
    const from = strip.scrollLeft;
    const target = Math.max(0, Math.min(max, (glideFrame ? glideTarget : from) + direction * distance));
    glideTarget = target;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (glideFrame) cancelAnimationFrame(glideFrame);
      glideFrame = 0;
      strip.scrollLeft = target;
      return;
    }
    if (glideFrame) cancelAnimationFrame(glideFrame);
    const start = strip.scrollLeft;
    const startedAt = performance.now();
    const tick = now => {
      const progress = Math.max(0, Math.min(1, (now - startedAt) / 420));
      const eased = progress < .5 ? 4 * progress * progress * progress : 1 - Math.pow(-2 * progress + 2, 3) / 2;
      strip.scrollLeft = start + (target - start) * eased;
      if (progress < 1) glideFrame = requestAnimationFrame(tick);
      else { strip.scrollLeft = target; glideFrame = 0; }
    };
    glideFrame = requestAnimationFrame(tick);
  };

  root.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button || !root.contains(button)) return;
    if (button.dataset.ratio) {
      state.ratio = button.dataset.ratio;
      render();
      return;
    }
    if (button.dataset.glide) {
      glide(Number(button.dataset.glide));
      return;
    }
    if (button.dataset.assetName) {
      const asset = state.assets.find(item => item.id === button.dataset.assetName);
      if (asset) editTitle(button, asset);
      return;
    }
    if (button.dataset.assetPin) {
      const id = button.dataset.assetPin;
      state.pinned.has(id) ? state.pinned.delete(id) : state.pinned.add(id);
      sync();
      return;
    }
    if (button.dataset.assetSelect) {
      const id = button.dataset.assetSelect;
      if (id === "all") {
        if (state.selected.size === state.assets.length) state.selected.clear();
        else state.assets.forEach(asset => state.selected.add(asset.id));
      } else {
        const next = !state.selected.has(id);
        const order = state.assets.map(asset => asset.id);
        const to = order.indexOf(id);
        const from = event.shiftKey && state.anchor ? order.indexOf(state.anchor) : to;
        order.slice(Math.min(from,to), Math.max(from,to)+1).forEach(key => next ? state.selected.add(key) : state.selected.delete(key));
        state.anchor = id;
      }
      sync();
    }
  });

  render();
  host.append(root);
  if (typeof applyTier === "function") applyTier(document.querySelector("#size-tier")?.value || "standard");
  globalThis.VaultAssetComposition = Object.freeze({
    mount(target, assets) {
      if (assets) {
        state.assets = assets.map((asset, index) => ({
          id:String(asset.id ?? "asset-" + index),
          name:String(asset.name ?? asset.title ?? "UNTITLED"),
          type:String(asset.type ?? "document").toLowerCase(),
          source:String(asset.source ?? "PROJECT"),
          tags:Array.isArray(asset.tags) ? asset.tags.slice(0,3).map(String) : [],
          thumbnailUrl:asset.thumbnailUrl ?? asset.thumbnail_url ?? ""
        }));
        state.selected.clear();
        state.pinned.clear();
        render();
      }
      if (target && target !== root) target.append(root);
      return root;
    },
    getState() {
      return { ratio:state.ratio, selected:[...state.selected], pinned:[...state.pinned], assets:state.assets.map(asset => ({ ...asset, tags:[...asset.tags] })) };
    }
  });
})();
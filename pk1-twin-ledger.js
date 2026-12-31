(() => {
  "use strict";

  const thumbs = () => window.StudioThumbnailContainer;
  const rectSwitch = () => window.StudioRectSwitch;

  function shell(kind) {
    const root = document.createElement("div");
    root.className = "sc-module sc-pk1";
    root.dataset.pk1 = kind;
    root.dataset.vtLibraryComponent = "StudioPK1TwinLedger";
    return root;
  }

  function body(tones) {
    const el = document.createElement("div");
    el.className = "sc-pk1-body";
    ["A", "B"].forEach((side, i) => {
      const col = document.createElement("div");
      col.className = "sc-pk1-col";
      col.dataset.col = side;
      col.append(thumbs().create({ aspectRatio: "16:9", alt: "Thumbnail " + side, placeholderTone: tones[i] }));
      el.append(col);
    });
    return el;
  }

  function select(root, side) {
    root.dataset.selected = side;
    root.querySelectorAll("[data-col]").forEach((col) => { col.dataset.active = String(col.dataset.col === side); });
    root.dispatchEvent(new CustomEvent("pk1change", { bubbles: true, detail: { side } }));
  }

  // Version A: divided double top split. Rails carry the A / B glyphs; each side owns an editable title.
  function createSplit({ titleA = "TITLE A", titleB = "TITLE B", selected = "A", tones = [0, 5] } = {}) {
    const root = shell("split");
    const head = document.createElement("div");
    head.className = "sc-module-head sc-split-shell sc-pk1-head";
    head.dataset.split = "double";
    const halves = ["A", "B"].map((side) => {
      const half = document.createElement("div");
      half.className = "sc-pk1-half";
      half.dataset.side = side;
      const rail = document.createElement("button");
      rail.type = "button";
      rail.className = "sc-pk1-rail";
      rail.setAttribute("aria-label", "Select " + side);
      const glyph = document.createElement("b");
      glyph.textContent = side;
      rail.append(glyph);
      const title = document.createElement("span");
      title.className = "sc-split-label sc-pk1-title";
      title.contentEditable = "plaintext-only";
      title.spellcheck = false;
      title.setAttribute("role", "textbox");
      title.setAttribute("aria-label", "Title " + side);
      title.dataset.placeholder = "TITLE " + side;
      title.textContent = side === "A" ? titleA : titleB;
      half.append(rail, title);
      return half;
    });
    head.append(...halves);
    root.append(head, body(tones));

    const pick = (side) => {
      halves.forEach((half) => {
        const on = half.dataset.side === side;
        if (on) half.setAttribute("aria-current", "true"); else half.removeAttribute("aria-current");
        half.querySelector(".sc-pk1-rail").setAttribute("aria-pressed", String(on));
      });
      select(root, side);
    };
    halves.forEach((half) => {
      half.querySelector(".sc-pk1-rail").addEventListener("click", () => pick(half.dataset.side));
      const title = half.querySelector(".sc-pk1-title");
      title.addEventListener("focus", () => pick(half.dataset.side));
      title.addEventListener("keydown", (event) => { if (event.key === "Enter") { event.preventDefault(); title.blur(); } });
    });
    pick(selected);
    root.getSelected = () => root.dataset.selected;
    root.setSelected = pick;
    return root;
  }

  // Version B: the canonical StudioRectSwitch CENTER SWITCH layout is the header.
  function createSwitch({ selected = "A", tones = [0, 5] } = {}) {
    const root = shell("switch");
    const control = rectSwitch().create({ id: "pk1-switch", label: "A / B", checked: selected === "B", layout: "center", startText: "A", endText: "B" });
    control.classList.add("sc-module-head");
    root.append(control, body(tones));
    select(root, selected);
    control.addEventListener("switchchange", (event) => select(root, event.detail.checked ? "B" : "A"));
    root.getSelected = () => root.dataset.selected;
    root.setSelected = (side) => { control.setChecked(side === "B"); select(root, side === "B" ? "B" : "A"); };
    return root;
  }

  window.StudioPK1TwinLedger = Object.freeze({ createSplit, createSwitch });

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioPK1TwinLedger"]')) return;
  if (!thumbs()?.create || !rectSwitch()?.create) return;

  const section = document.createElement("section");
  section.className = "sc-section sc-tier-scope sc-pk1-section";
  section.dataset.primitive = "StudioPK1TwinLedger";
  section.dataset.size = "standard";
  section.dataset.sizeTierScope = "composition";
  section.dataset.sizeTierBase = "standard";
  section.dataset.sizeTierPolicy = "preserve-ratios";
  section.dataset.sizeTierOrigin = "standard";
  section.dataset.sizeTierScaling = "follow-base";
  section.innerHTML = '<div class="sc-section-head"><h2>PK1 · TWIN LEDGER</h2><p>DIVIDED DOUBLE TOP SPLIT · CENTERED STUDIORECTSWITCH</p></div><div class="sc-pk1-specimens"></div>';
  section.querySelector(".sc-pk1-specimens").append(createSplit(), createSwitch());
  host.append(section);
  document.querySelector("#size-tier")?.dispatchEvent(new Event("change", { bubbles: true }));
})();

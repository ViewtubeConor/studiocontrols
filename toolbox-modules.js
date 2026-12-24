(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioToolboxModule"]')) return;

  const expandIcon = (size, kind) => `
    <svg class="sc-vt-disclosure-icon sc-vt-disclosure-icon--${kind}" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      ${kind === "expand"
        ? '<path d="M15 15 21 21M15 9l6-6M21 16v5h-5M21 8V3h-5M3 16v5h5M3 21l6-6M3 8V3h5M9 9 3 3"/>'
        : '<path d="m15 15 6 6m-6-6v4.8m0-4.8h4.8M9 19.8V15H4.2M9 15l-6 6M15 4.2V9h4.8M15 9l6-6M9 4.2V9H4.2M9 9 3 3"/>'}
    </svg>`;

  const icon = (kind, size) => {
    const paths = {
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
      sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"/>',
      archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
      sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4"/>'
    };
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${paths[kind]}</svg>`;
  };

  const disclosure = (id, label, size) => `
    <button class="sc-vt-module-toggle" type="button" data-vt-demo-toggle aria-expanded="true" aria-controls="${id}" aria-label="Collapse ${label}">
      <span class="sc-vt-disclosure-stack">${expandIcon(size, "expand")}${expandIcon(size, "shrink")}</span>
    </button>`;

  const subToolbox = ({ id, title, glyph, open = true, body }) => `
    <section class="sc-vt-subtoolbox" data-vt-demo-shell data-open="${open}" aria-label="${title}">
      <header class="sc-vt-subtoolbox-header">
        <span class="sc-vt-subtoolbox-rail" aria-hidden="true">${icon(glyph, 28)}</span>
        <span class="sc-vt-subtoolbox-title">${title}</span>
        ${disclosure(id, title, 30)}
      </header>
      <div class="sc-vt-module-content" id="${id}">
        <div class="sc-vt-subtoolbox-body">${body}</div>
      </div>
    </section>`;

  const mainBody = `
    <div class="sc-vt-toolbox-intro">
      <span class="sc-vt-eyebrow">WORKSPACE / TOOL COLLECTION</span>
      <strong>One toolbox. Connected creator systems.</strong>
      <p>Level 0 owns the tool shell. SubToolboxes group related controls and workflows beneath it.</p>
    </div>
    ${subToolbox({
      id: "vt-demo-generation",
      title: "GENERATION CONTROLS",
      glyph: "sparkles",
      open: true,
      body: '<div class="sc-vt-control-grid"><div class="sc-vt-field"><span>ACTIVE MODEL</span><strong>GEMINI FLASH</strong></div><div class="sc-vt-field"><span>OUTPUT MODE</span><strong>VIDEO PACKAGE</strong></div><button class="sc-vt-action" type="button">CONFIGURE GENERATION</button><button class="sc-vt-action is-secondary" type="button">VIEW PROMPT</button></div>'
    })}
    ${subToolbox({
      id: "vt-demo-assets",
      title: "ASSET HANDOFF",
      glyph: "archive",
      open: false,
      body: '<div class="sc-vt-control-grid"><div class="sc-vt-field"><span>DESTINATION</span><strong>CREATOR VAULT</strong></div><div class="sc-vt-field"><span>LINKED PROJECT</span><strong>NAPOLEONIC SERIES</strong></div></div>'
    })}`;

  const main = document.createElement("section");
  main.className = "sc-section sc-tier-scope sc-vt-reference-scope";
  main.dataset.primitive = "StudioToolboxModule";
  main.dataset.size = "supreme";
  main.dataset.sizeTierScope = "composition";
  main.dataset.sizeTierBase = "supreme";
  main.dataset.sizeTierPolicy = "largest";
  main.setAttribute("aria-label", "ViewTube main Toolbox module recreation");
  main.innerHTML = `
    <div class="sc-section-head"><h2>VIEWTUBE TOOLBOX / T0</h2><p>80px header · 5px stroke · 16px radius · 26px title</p></div>
    <div class="sc-stage">
      <section class="sc-vt-toolbox" data-vt-demo-shell data-open="true">
        <header class="sc-vt-toolbox-header">
          <span class="sc-vt-toolbox-rail" aria-hidden="true">${icon("layers", 34)}</span>
          <span class="sc-vt-toolbox-title">STUDIO SYSTEMS TOOLBOX</span>
          ${disclosure("vt-demo-main-body", "Studio Systems Toolbox", 34)}
        </header>
        <div class="sc-vt-module-content" id="vt-demo-main-body"><div class="sc-vt-toolbox-body">${mainBody}</div></div>
      </section>
    </div>`;

  const sub = document.createElement("section");
  sub.className = "sc-section sc-tier-scope sc-vt-reference-scope";
  sub.dataset.primitive = "StudioSubToolboxModule";
  sub.dataset.size = "supreme";
  sub.dataset.sizeTierScope = "composition";
  sub.dataset.sizeTierBase = "supreme";
  sub.dataset.sizeTierPolicy = "largest";
  sub.setAttribute("aria-label", "ViewTube SubToolbox module recreation");
  sub.innerHTML = `
    <div class="sc-section-head"><h2>VIEWTUBE SUB-TOOLBOX / T1</h2><p>56px header · 4px stroke · 12px radius · 20px title</p></div>
    <div class="sc-stage">
      <section class="sc-vt-subtoolbox sc-vt-subtoolbox-standalone" data-vt-demo-shell data-open="true">
        <header class="sc-vt-subtoolbox-header">
          <span class="sc-vt-subtoolbox-rail" aria-hidden="true">${icon("sliders", 28)}</span>
          <span class="sc-vt-subtoolbox-title">SUB-TOOLBOX MODULE</span>
          ${disclosure("vt-demo-sub-body", "SubToolbox Module", 30)}
        </header>
        <div class="sc-vt-module-content" id="vt-demo-sub-body">
          <div class="sc-vt-subtoolbox-body">
            <div class="sc-vt-toolbox-intro is-subtoolbox">
              <span class="sc-vt-eyebrow">LEVEL 1 / TOOL GROUP</span>
              <strong>Related controls live together.</strong>
              <p>SubToolbox is the canonical child shell, not a smaller copy of the main Toolbox.</p>
            </div>
            <div class="sc-vt-control-grid">
              <div class="sc-vt-field"><span>SECTION</span><strong>CONTENT SETTINGS</strong></div>
              <div class="sc-vt-field"><span>CONTROL DENSITY</span><strong>STANDARD</strong></div>
              <button class="sc-vt-action" type="button">OPEN SETTINGS</button>
              <button class="sc-vt-action is-secondary" type="button">VIEW DETAILS</button>
            </div>
          </div>
        </div>
      </section>
    </div>`;

  host.append(main, sub);

  // app.js rendered the base specimens before this file mounted; re-apply the
  // selected tier so these late-mounted compositions start at the active size.
  document.querySelector('#size-tier')?.dispatchEvent(new Event('change', { bubbles: true }));

  host.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-vt-demo-toggle]");
    if (!toggle || !host.contains(toggle)) return;
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    const next = !expanded;
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    const shell = toggle.closest("[data-vt-demo-shell]");
    toggle.setAttribute("aria-expanded", String(next));
    toggle.setAttribute("aria-label", (next ? "Collapse " : "Expand ") + toggle.getAttribute("aria-label").replace(/^(Collapse|Expand) /, ""));
    shell.dataset.open = String(next);
    panel?.setAttribute("aria-hidden", String(!next));
  });

  host.addEventListener("keydown", (event) => {
    if (event.target.closest("[data-vt-demo-toggle]") && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      event.target.closest("[data-vt-demo-toggle]").click();
    }
  });
})();

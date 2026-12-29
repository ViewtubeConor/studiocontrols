(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioToolboxModule"]')) return;



  const icon = (kind, size) => {
    const paths = {
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
      sparkles: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14Z"/>',
      archive: '<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v11h14V9M10 13h4"/>',
      sliders: '<path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4"/>'
      ,"folder-tree": '<path d="M3 3h8v6H3zM13 15h8v6h-8zM3 15h8v6H3z"/><path d="M7 9v3h10v3"/>'
      ,check: '<path d="m5 12 4 4L19 6"/>'
      ,chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-5 5"/>'
      ,calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/>'
      ,download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>'
    };
    return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${paths[kind]}</svg>`;
  };

  const disclosure = (id, label, size, open = true) => `
    <span data-vt-demo-toggle-mount data-controls="${id}" data-label="${label}" data-expanded="${open}"></span>`;

  const levelTwo = ({ title, iconName, id, value, option, tierOffset = -2 }) => `
    <section class="sc-vt-level-2 sc-tier-scope sc-vt-reference-scope" data-vt-demo-level="2" data-size-tier-scope="composition" data-size-tier-base="supreme" data-size-tier-base-desktop="supreme" data-size-tier-base-mobile="standard" data-size-tier-offset="${tierOffset}" data-size-tier-policy="largest" aria-label="${title}">
      <header class="sc-vt-level-2-head"><span>${icon(iconName, 18)}</span><strong>${title}</strong></header>
      <div class="sc-vt-level-2-body">
        <div class="sc-vt-field"><span>ACTIVE VALUE</span><strong>${value}</strong></div>
        <label class="sc-vt-select-frame"><span>MODE</span><select aria-label="${title} mode"><option>${option}</option><option>STANDARD</option><option>ADVANCED</option></select></label>
        <div class="sc-vt-level-2-actions sc-tier-scope sc-vt-reference-scope" data-vt-demo-level="3" data-size-tier-scope="composition" data-size-tier-base="standard" data-size-tier-base-desktop="standard" data-size-tier-base-mobile="compact" data-size-tier-offset="${tierOffset - 1}" data-size-tier-policy="largest">
          <button class="sc-vt-action" type="button">OPEN</button>
          <button class="sc-vt-action is-secondary" type="button">CONFIGURE</button>
        </div>
      </div>
    </section>`;

  const subToolbox = ({ id, title, glyph, open = true, body }) => `
    <section class="sc-vt-subtoolbox sc-tier-scope sc-vt-reference-scope" data-vt-demo-shell data-vt-demo-level="1" data-size-tier-scope="composition" data-size-tier-base="macro" data-size-tier-base-desktop="macro" data-size-tier-base-mobile="supreme" data-size-tier-offset="-1" data-size-tier-policy="largest" data-open="${open}" aria-label="${title}">
      <header class="sc-vt-subtoolbox-header">
        <span class="sc-vt-subtoolbox-rail" aria-hidden="true">${icon(glyph, 28)}</span>
        <h4 class="sc-vt-subtoolbox-title">${title}</h4>
        ${disclosure(id, title, 30, open)}
      </header>
      <div class="sc-vt-module-content" id="${id}" aria-hidden="${!open}" ${open ? "" : "inert"}>
        <div class="sc-vt-subtoolbox-body">${body}</div>
      </div>
    </section>`;

  const mainBody = `
    <div class="sc-vt-toolbox-intro" data-vt-demo-level="0">
      <span class="sc-vt-eyebrow">LEVEL 0 / CREATOR WORKSPACE</span>
      <strong>One toolbox. Connected creator systems.</strong>
      <p>The outer Toolbox owns the workspace. Two-column SubToolboxes organize Level 1 workflows; Level 2 modules contain the actual controls.</p>
    </div>
    <div class="sc-vt-toolbox-grid" data-vt-demo-level="1">
      ${subToolbox({
        id: "vt-demo-generation", title: "GENERATION CONTROLS", glyph: "sparkles", open: true,
        body: `<div class="sc-vt-level-2-grid">
          ${levelTwo({title:"MODEL",iconName:"sparkles",id:"model",value:"GEMINI FLASH",option:"FAST GENERATION"})}
          ${levelTwo({title:"OUTPUT PACKAGE",iconName:"layers",id:"output",value:"VIDEO PACKAGE",option:"VIDEO"})}
        </div>`
      })}
      ${subToolbox({
        id: "vt-demo-assets", title: "ASSET HANDOFF", glyph: "archive", open: true,
        body: `<div class="sc-vt-level-2-grid">
          ${levelTwo({title:"DESTINATION",iconName:"archive",id:"destination",value:"CREATOR VAULT",option:"VAULT"})}
          ${levelTwo({title:"PROJECT LINK",iconName:"folder-tree",id:"project",value:"NAPOLEONIC SERIES",option:"CURRENT PROJECT"})}
        </div>`
      })}
      ${subToolbox({
        id: "vt-demo-review", title: "REVIEW & ANALYTICS", glyph: "sliders", open: false,
        body: `<div class="sc-vt-level-2-grid">
          ${levelTwo({title:"QUALITY CHECK",iconName:"check",id:"quality",value:"READY",option:"FULL REVIEW"})}
          ${levelTwo({title:"PERFORMANCE",iconName:"chart",id:"performance",value:"RETENTION",option:"ANALYTICS"})}
        </div>`
      })}
      ${subToolbox({
        id: "vt-demo-publishing", title: "PUBLISHING", glyph: "layers", open: false,
        body: `<div class="sc-vt-level-2-grid">
          ${levelTwo({title:"SCHEDULE",iconName:"calendar",id:"schedule",value:"NEXT AVAILABLE",option:"SCHEDULE"})}
          ${levelTwo({title:"DESTINATION",iconName:"download",id:"publish-destination",value:"YOUTUBE",option:"CHANNEL"})}
        </div>`
      })}
    </div>`;

  const main = document.createElement("section");
  main.className = "sc-section sc-tier-scope sc-vt-reference-scope";
  main.dataset.primitive = "StudioToolboxModule";
  main.dataset.size = "supreme";
  main.dataset.sizeTierScope = "composition";
  main.dataset.sizeTierBase = "titanic";
  main.dataset.sizeTierBaseDesktop = "titanic";
  main.dataset.sizeTierBaseMobile = "macro";
  main.dataset.sizeTierPolicy = "largest";
  main.setAttribute("aria-label", "ViewTube main Toolbox module recreation");
  main.innerHTML = `
    <div class="sc-section-head"><h2>VIEWTUBE TOOLBOX / T0</h2><p>80px header · 5px stroke · 16px radius · 26px title</p></div>
    <div class="sc-stage">
      <section class="sc-vt-toolbox" data-vt-demo-shell data-open="true">
        <header class="sc-vt-toolbox-header">
          <span class="sc-vt-toolbox-rail" aria-hidden="true">${icon("layers", 34)}</span>
          <h3 class="sc-vt-toolbox-title">STUDIO SYSTEMS TOOLBOX</h3>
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
  sub.dataset.sizeTierBase = "macro";
  sub.dataset.sizeTierBaseDesktop = "macro";
  sub.dataset.sizeTierBaseMobile = "supreme";
  sub.dataset.sizeTierOffset = "-1";
  sub.dataset.sizeTierPolicy = "largest";
  sub.setAttribute("aria-label", "ViewTube SubToolbox module recreation");
  sub.innerHTML = `
    <div class="sc-section-head"><h2>VIEWTUBE SUB-TOOLBOX / T1</h2><p>56px header · 4px stroke · 12px radius · 20px title</p></div>
    <div class="sc-stage">
      <section class="sc-vt-subtoolbox sc-vt-subtoolbox-standalone" data-vt-demo-shell data-open="true">
        <header class="sc-vt-subtoolbox-header">
          <span class="sc-vt-subtoolbox-rail" aria-hidden="true">${icon("sliders", 28)}</span>
          <h4 class="sc-vt-subtoolbox-title">SUB-TOOLBOX MODULE</h4>
          ${disclosure("vt-demo-sub-body", "SubToolbox Module", 30)}
        </header>
        <div class="sc-vt-module-content" id="vt-demo-sub-body">
          <div class="sc-vt-subtoolbox-body">
            <div class="sc-vt-toolbox-intro is-subtoolbox">
              <span class="sc-vt-eyebrow">LEVEL 1 / TOOL GROUP</span>
              <strong>Related controls live together.</strong>
              <p>SubToolbox is the canonical child shell, not a smaller copy of the main Toolbox.</p>
            </div>
            <div class="sc-vt-level-2-grid" data-vt-demo-level="2">
              ${levelTwo({title:"CONTENT SETTINGS",iconName:"layers",id:"standalone-content",value:"CONTENT",option:"EDIT METADATA",tierOffset:-2})}
              ${levelTwo({title:"CONTROL DENSITY",iconName:"sliders",id:"standalone-density",value:"STANDARD",option:"STANDARD",tierOffset:-2})}
            </div>
          </div>
        </div>
      </section>
    </div>`;

  host.append(main, sub);

  // Upgrade Toolbox/SubToolbox disclosure placeholders with the canonical
  // StudioRailElements button so the real modules and Elements gallery share
  // one icon group, motion implementation and square rail-button source.
  host.querySelectorAll("[data-vt-demo-toggle-mount]").forEach(mount => {
    const expanded = mount.dataset.expanded === "true";
    const label = mount.dataset.label || "Toolbox section";
    const toggle = window.StudioRailElements.createToolboxTransformButton({
      expanded,
      label: (expanded ? "Collapse " : "Expand ") + label,
      className: "sc-vt-module-toggle sc-rail-element sc-rail-element--toolbox-transform"
    });
    toggle.dataset.vtDemoToggle = "";
    toggle.dataset.vtLabel = label;
    toggle.setAttribute("aria-expanded", String(expanded));
    toggle.setAttribute("aria-controls", mount.dataset.controls);
    mount.replaceWith(toggle);
  });

  // app.js rendered the base specimens before this file mounted; re-apply the
  // selected tier so these late-mounted compositions start at the active size.
  document.querySelector('#size-tier')?.dispatchEvent(new Event('change', { bubbles: true }));

  host.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-vt-demo-toggle]");
    if (!toggle || !host.contains(toggle)) return;
    const next = toggle.getAttribute("aria-pressed") === "true";
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    const shell = toggle.closest("[data-vt-demo-shell]");
    toggle.setAttribute("aria-expanded", String(next));
    toggle.setAttribute("aria-label", (next ? "Collapse " : "Expand ") + (toggle.dataset.vtLabel || "Toolbox section"));
    shell.dataset.open = String(next);
    panel?.setAttribute("aria-hidden", String(!next));
    panel?.toggleAttribute("inert", !next);
  });


})();

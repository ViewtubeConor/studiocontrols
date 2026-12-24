(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioButton"]')) return;

  const section = document.createElement("section");
  section.className = "sc-section sc-studio-button-specimen";
  section.setAttribute("data-primitive", "StudioButton");
  section.innerHTML = [
    '<div class="sc-section-head"><h2>STUDIO BUTTON</h2><p>SINGLE-FACE BUTTON · SHARED SPLIT-CONTROL ANATOMY</p></div>',
    '<div class="sc-variants sc-specimen-wide"><div class="sc-specimen"><div class="sc-specimen-label">STANDARD · SINGLE LINE</div><div class="sc-stage" data-button-stage="single"></div></div>',
    '<div class="sc-specimen"><div class="sc-specimen-label">STANDARD · TWO LINE</div><div class="sc-stage" data-button-stage="two-line"></div></div></div>'
  ].join("");

  section.querySelector('[data-button-stage="single"]').append(
    globalThis.StudioButton.create({ label:"STUDIO BUTTON", size:"standard" })
  );
  section.querySelector('[data-button-stage="two-line"]').append(
    globalThis.StudioButton.create({ label:"STUDIO BUTTON", subtitle:"GLOBAL DEFAULTS", size:"standard" })
  );
  host.append(section);
})();
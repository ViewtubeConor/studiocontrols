(() => {
  "use strict";
  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioRailElements"]')) return;
  const section = document.createElement("section");
  section.className = "sc-section sc-tier-scope";
  section.dataset.primitive = "StudioRailElements";
  section.dataset.size = document.documentElement.dataset.size || "standard";
  section.dataset.sizeTierScope = "primitive";
  section.innerHTML = `
    <div class="sc-section-head">
      <h2>RAIL ELEMENTS</h2>
      <p>CANONICAL SPLIT RAIL ELEMENTS · SHARED RAIL FACTORIES</p>
    </div>
    <div class="sc-rail-elements-specimen">
      <div class="sc-rail-element-demo">
        <div class="sc-rail-element-square" data-size="standard" aria-label="AM/PM Toggle Rail preview"></div>
        <span class="sc-chevron-button-demo-label">AM/PM TOGGLE RAIL</span>
        <output data-ampm-value>AM</output>
      </div>
    </div>`;
  const rail = globalThis.StudioRailElements.createAmPmToggleRail({
    value: "AM",
    railLabel: "AM/PM Toggle Rail specimen"
  });
  const square = section.querySelector(".sc-rail-element-square");
  square.append(rail);
  rail.addEventListener("ampmchange", event => {
    section.querySelector("[data-ampm-value]").textContent = event.detail.value;
  });
  host.append(section);
})();

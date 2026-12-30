(() => {
  "use strict";

  const MAX_INITIALS = 3;

  function normalizeInitials(value) {
    const initials = String(value ?? "").trim().replace(/\s+/g, "").toUpperCase();
    const length = Array.from(initials).length;
    if (length < 1 || length > MAX_INITIALS) {
      throw new RangeError("Initials Rail requires one to three initials.");
    }
    return initials;
  }

  function create({ initials = "CB", ownerLabel = "Owner", shape = "rectangular" } = {}) {
    if (shape !== "rectangular" && shape !== "rounded" && shape !== "pill") throw new TypeError("Initials Rail shape must be rectangular or pill.");
    const normalized = normalizeInitials(initials);
    const marker = document.createElement("span");
    marker.className = "sc-control sc-button sc-initials-rail";
    marker.dataset.vtStudioControl = "true";
    marker.dataset.initialsRail = "true";
    marker.dataset.size = "standard";
    marker.dataset.shape = shape;
    marker.setAttribute("role", "img");
    marker.setAttribute("aria-label", String(ownerLabel).trim() + " " + normalized);
    const face = document.createElement("span");
    face.className = "sc-button-face";
    face.textContent = normalized;
    marker.append(face);
    return marker;
  }

  function mount() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioInitialsRail"]')) return;

    const section = document.createElement("section");
    section.className = "sc-section sc-tier-scope";
    section.dataset.size = "standard";
    section.dataset.sizeTierScope = "specimen";
    section.dataset.sizeTierPolicy = "largest";
    section.dataset.primitive = "StudioInitialsRail";
    section.innerHTML =
      '<div class="sc-section-head"><h2>C4 / Initials rail</h2><p>StudioInitialsRail · content-width initials · rectangular / pill</p></div>' +
      '<div class="sc-initials-rail-variants" aria-label="Initials rail examples"></div>';

    const examples = section.querySelector(".sc-initials-rail-variants");
    ["CB", "JM", "AMY", "Q"].forEach((initials,index) => {
      examples.append(create({ initials, shape:index % 2 ? "pill" : "rectangular" }));
    });
    host.append(section);
  }

  window.StudioInitialsRail = Object.freeze({ create, mount, maxInitials: MAX_INITIALS, shapes: Object.freeze(["rectangular","pill"]) });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

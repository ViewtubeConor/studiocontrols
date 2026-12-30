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

  function create({ initials = "CB", ownerLabel = "Owner", shape = "rectangular", avatarSrc = "", avatarAlt = "" } = {}) {
    if (shape !== "rectangular" && shape !== "rounded" && shape !== "pill") throw new TypeError("Initials Rail shape must be rectangular or pill.");
    const normalized = normalizeInitials(initials);
    const marker = document.createElement("span");
    marker.className = "sc-control sc-button sc-initials-rail";
    marker.dataset.vtStudioControl = "true";
    marker.dataset.initialsRail = "true";
    marker.dataset.size = "standard";
    marker.dataset.shape = shape;
    marker.dataset.avatar = avatarSrc ? "true" : "false";
    marker.setAttribute("role", "img");
    const accessibleOwner = String(ownerLabel).trim();
    const accessibleAvatar = String(avatarAlt || (accessibleOwner + " profile picture")).trim();
    marker.setAttribute("aria-label", accessibleOwner + " " + normalized + (avatarSrc ? " " + accessibleAvatar : ""));
    const face = document.createElement("span");
    face.className = "sc-button-face";
    face.textContent = normalized;
    marker.append(face);
    if (avatarSrc) {
      const image = document.createElement("img");
      image.className = "sc-initials-rail-avatar";
      image.src = String(avatarSrc);
      image.alt = accessibleAvatar;
      image.decoding = "async";
      marker.append(image);
    }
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
    const demoAvatar = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Crect width=%22100%22 height=%22100%22 fill=%22%2336e0f6%22/%3E%3Ccircle cx=%2250%22 cy=%2237%22 r=%2219%22 fill=%22%23000%22/%3E%3Cpath d=%22M12 100c3-27 18-40 38-40s35 13 38 40%22 fill=%22%23000%22/%3E%3C/svg%3E";
    [
      create({ initials:"CB", shape:"rectangular" }),
      create({ initials:"JM", shape:"pill" }),
      create({ initials:"AMY", shape:"rectangular", avatarSrc:demoAvatar, avatarAlt:"Sample profile picture" }),
      create({ initials:"AMY", shape:"pill", avatarSrc:demoAvatar, avatarAlt:"Sample profile picture" })
    ].forEach(badge => examples.append(badge));
    host.append(section);
  }

  window.StudioInitialsRail = Object.freeze({ create, mount, maxInitials: MAX_INITIALS, shapes: Object.freeze(["rectangular","pill"]) });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

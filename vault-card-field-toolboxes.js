(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioVaultCardFieldToolboxes"]')) return;

  const GROUPS = [
    { id: "card-fields", title: "CARD FIELDS", labels: ["TAGS", "NOTES", "SIZE", "STAGE"] },
    { id: "toolboxes", title: "TOOLBOXES", labels: ["COMMAND", "UPLOAD", "TAGS", "FOLDERS", "LIBRARY", "BULK", "AUTO", "HEALTH", "ASK", "BRIDGE", "EXPORT", "SETTINGS"] }
  ];

  const section = document.createElement("section");
  section.className = "sc-section sc-tier-scope sc-vault-card-field-toolboxes";
  section.dataset.primitive = "StudioVaultCardFieldToolboxes";
  section.dataset.size = "standard";
  section.dataset.sizeTierScope = "specimen";
  section.dataset.sizeTierPolicy = "largest";
  section.setAttribute("aria-label", "Vault card field and toolbox setting cards");

  section.innerHTML = [
    '<div class="sc-section-head"><h2>VAULT CARD FIELD & TOOLBOX SETTING CARDS</h2><p>BOXED TEXT SETTINGS WITH AN INSET ROUNDED STUDIO SWITCH · 16 VARIANTS</p></div>',
    ...GROUPS.map((group) => `
      <section class="sc-vault-setting-group" aria-labelledby="sc-vault-${group.id}-title">
        <h3 id="sc-vault-${group.id}-title">${group.title}</h3>
        <div class="sc-vault-setting-grid" data-setting-group="${group.id}">
          ${group.labels.map((label) => `
            <div class="sc-vault-setting-card" data-setting-card="${label.toLowerCase()}" data-state="off">
              <span class="sc-vault-setting-label">${label}</span>
              <button class="sc-binary-control sc-binary-switch is-round is-solid" type="button"
                role="switch" aria-label="${label}" aria-checked="false" data-vault-setting="${label.toLowerCase()}">
                <span class="sc-binary-switch-handle" aria-hidden="true"></span>
              </button>
            </div>
          `).join("")}
        </div>
      </section>`
    )
  ].join("");

  section.querySelectorAll("[data-vault-setting]").forEach((button) => {
    button.addEventListener("click", () => {
      const next = button.getAttribute("aria-checked") !== "true";
      button.setAttribute("aria-checked", String(next));
      button.classList.toggle("is-on", next);
      const card = button.closest(".sc-vault-setting-card");
      if (card) card.dataset.state = next ? "on" : "off";
    });
  });

  host.append(section);
})();

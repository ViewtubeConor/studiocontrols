(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  const primitiveId = "StudioVaultCardFieldToolboxSwitches";
  if (!host || host.querySelector('[data-primitive="' + primitiveId + '"]')) return;
  if (!window.StudioBinaryControls?.createSwitch) {
    console.warn("[vault-settings] Canonical StudioBinaryControls switch factory is unavailable.");
    return;
  }

  const CARD_FIELDS = Object.freeze(["TAGS", "NOTES", "SIZE", "STAGE"]);
  const TOOLBOXES = Object.freeze([
    "COMMAND", "UPLOAD", "TAGS", "FOLDERS", "LIBRARY", "BULK",
    "AUTO", "HEALTH", "ASK", "BRIDGE", "EXPORT", "SETTINGS"
  ]);

  const section = document.createElement("section");
  section.className = "sc-section sc-tier-scope sc-vault-card-field-toolbox-switches";
  section.setAttribute("data-primitive", primitiveId);
  section.setAttribute("data-size", "standard");
  section.setAttribute("data-size-tier-scope", "composition");
  section.setAttribute("data-size-tier-base", "standard");
  section.setAttribute("data-size-tier-policy", "dominant");
  section.innerHTML = [
    '<div class="sc-section-head">',
      '<h2>VAULT CARD FIELDS &amp; TOOLBOXES</h2>',
      '<p>SOURCE-BACKED VAULT SETTINGS · BOXED LABEL + ROUNDED STUDIO SWITCH</p>',
    '</div>',
    '<div class="sc-vault-settings__group" data-setting-group="card-fields">',
      '<h3 class="sc-vault-settings__group-title">CARD FIELDS</h3>',
      '<div class="sc-vault-settings__row" data-settings-row="card-fields"></div>',
    '</div>',
    '<div class="sc-vault-settings__group" data-setting-group="toolboxes">',
      '<h3 class="sc-vault-settings__group-title">TOOLBOXES</h3>',
      '<div class="sc-vault-settings__row" data-settings-row="toolboxes"></div>',
    '</div>'
  ].join("");

  function settingKey(label) {
    return label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }

  function createSetting(label, group) {
    const key = settingKey(label);
    const id = "vault-setting-" + group + "-" + key;
    const setting = document.createElement("div");
    setting.className = "sc-vault-setting";
    setting.setAttribute("role", "group");
    setting.setAttribute("data-setting-group", group);
    setting.setAttribute("data-setting-key", key);
    setting.dataset.enabled = "true";

    const labelNode = document.createElement("span");
    labelNode.className = "sc-vault-setting__label";
    labelNode.id = id + "-label";
    setting.setAttribute("aria-labelledby", labelNode.id);
    labelNode.textContent = label;

    // The switch remains a canonical Binary Controls primitive. The composition
    // owns only the boxed setting arrangement and its visible text label.
    const switchControl = window.StudioBinaryControls.createSwitch({
      id,
      label,
      checked: true,
      size: "standard"
    });
    switchControl.setAttribute("aria-labelledby", labelNode.id);
    switchControl.setAttribute("data-setting-group", group);
    switchControl.setAttribute("data-setting-key", key);
    switchControl.addEventListener("switchchange", (event) => {
      setting.dataset.enabled = String(Boolean(event.detail?.checked));
    });

    setting.append(switchControl, labelNode);
    return setting;
  }

  function fillRow(group, labels) {
    const row = section.querySelector('[data-settings-row="' + group + '"]');
    labels.forEach((label) => row.append(createSetting(label, group)));
  }

  fillRow("card-fields", CARD_FIELDS);
  fillRow("toolboxes", TOOLBOXES);
  host.append(section);

  window.StudioVaultCardFieldToolboxSwitches = Object.freeze({
    cardFields: CARD_FIELDS,
    toolboxes: TOOLBOXES
  });
})();

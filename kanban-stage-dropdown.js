/* A9 · Kanban stage dropdown.
   The trigger and interaction contract are the canonical StudioDropdown primitive.
   Menu rows inherit Studio's global sc-menu / sc-option defaults; only the square
   Spectrum Checklist marker is composed into each row. */
(() => {
  "use strict";
  const ST = globalThis.StudioSpectrumTag;
  const DD = globalThis.StudioDropdownPrimitive;
  const CHECKLIST = globalThis.StudioSpectrumTagDropdowns;
  if (!ST || !DD || !CHECKLIST || typeof document === "undefined") return;

  const STAGES = Object.freeze([
    { value: "idea", label: "Ideas" },
    { value: "script", label: "Scripting" },
    { value: "storyboard", label: "Storyboard" },
    { value: "filming", label: "Filming" },
    { value: "editing", label: "Editing" },
    { value: "review", label: "Review" },
    { value: "published", label: "Published" }
  ]);

  function createOption(stage, selected) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "sc-option sc-kanban-stage-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(selected));
    option.dataset.value = stage.value;
    option.style.setProperty("--vt-spectrum-tag-color", ST.getAlphabeticalSpectrumColor(stage.label));

    const marker = document.createElement("span");
    marker.className = "sc-tagdd-check";
    marker.setAttribute("aria-hidden", "true");
    marker.innerHTML = CHECKLIST.checkboxMarkup();

    const label = document.createElement("span");
    label.className = "sc-option-label";
    label.dataset.textBase = stage.label.toUpperCase();
    label.textContent = stage.label.toUpperCase();

    option.append(marker, label);
    return option;
  }

  function createKanbanStageDropdown({ id = "kanban-stage-dropdown", value = "script" } = {}) {
    const selected = STAGES.find((stage) => stage.value === value) || STAGES[0];
    const template = document.createElement("template");
    template.innerHTML = DD.create("right", id);
    const root = template.content.firstElementChild;
    root.classList.add("sc-kanban-stage-dropdown");
    root.dataset.kanbanStageDropdown = "true";
    root.dataset.selectedStage = selected.value;

    const trigger = root.querySelector("[data-dropdown-trigger]");
    const valueLabel = trigger?.querySelector("[data-vt-studio-dropdown-value]");
    const menu = root.querySelector(".sc-menu");
    if (!trigger || !valueLabel || !menu) throw new Error("StudioDropdown factory returned an incomplete dropdown.");

    trigger.setAttribute("aria-label", "Stage: " + selected.label);
    valueLabel.dataset.textBase = selected.label.toUpperCase();
    valueLabel.textContent = selected.label.toUpperCase();
    menu.setAttribute("aria-label", "Kanban stages");
    menu.replaceChildren(...STAGES.map((stage) => createOption(stage, stage.value === selected.value)));

    root.addEventListener("studio-dropdown-change", (event) => {
      root.dataset.selectedStage = event.detail.value;
      const stage = STAGES.find((item) => item.value === event.detail.value);
      if (stage) trigger.setAttribute("aria-label", "Stage: " + stage.label);
      root.dispatchEvent(new CustomEvent("kanban-stage-change", {
        bubbles: true,
        detail: { value: event.detail.value, label: stage?.label || "" }
      }));
    });

    return root;
  }

  function mountKanbanStageDropdown(host = document.querySelector("#direct-primitives")) {
    if (!host || host.querySelector('[data-primitive="StudioKanbanStageDropdown"]')) return null;
    const section = document.createElement("section");
    section.className = "sc-section sc-tier-scope";
    section.setAttribute("data-primitive", "StudioKanbanStageDropdown");
    section.dataset.size = "standard";
    section.dataset.sizeTierScope = "specimen";
    section.dataset.sizeTierPolicy = "largest";

    const heading = document.createElement("div");
    heading.className = "sc-section-head";
    heading.innerHTML = "<h2>09 / Kanban stage dropdown</h2><p>StudioKanbanStageDropdown</p>";

    const versions = document.createElement("div");
    versions.className = "sc-family-versions";
    versions.textContent = "STUDIO DROPDOWN TRIGGER · GLOBAL OPEN-MENU DEFAULTS · SPECTRUM CHECKLIST COLOR SQUARES";

    const container = document.createElement("div");
    container.className = "sc-family-container";
    const stage = document.createElement("div");
    stage.className = "sc-stage";
    stage.append(createKanbanStageDropdown());
    container.append(stage);
    section.append(heading, versions, container);
    host.append(section);
    return section;
  }

  globalThis.StudioKanbanStageDropdown = Object.freeze({
    STAGES,
    create: createKanbanStageDropdown,
    mount: mountKanbanStageDropdown
  });

  const mount = () => mountKanbanStageDropdown();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

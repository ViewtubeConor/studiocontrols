(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioInteractiveChecklist"]')) return;

  const iconMarkup = (name) => {
    const paths = {
      plus: '<path d="M12 5v14M5 12h14"/>',
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/>',
      "layout-dashboard": '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>'
    };
    return '<svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-icon-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + paths[name] + '</svg>';
  };

  const progressMarkup = (percent, label) => {
    const value = Math.max(0, Math.min(100, Number(percent) || 0));
    const bar = document.createElement("div");
    bar.className = "sc-checklist-progress";
    bar.setAttribute("role", "progressbar");
    bar.setAttribute("aria-label", label || ("Completion " + value + "%"));
    bar.setAttribute("aria-valuemin", "0");
    bar.setAttribute("aria-valuemax", "100");
    bar.setAttribute("aria-valuenow", String(value));
    bar.innerHTML = '<span class="sc-checklist-progress__fill"></span><span class="sc-checklist-progress__label"></span>';
    bar.querySelector(".sc-checklist-progress__fill").style.width = value + "%";
    bar.querySelector(".sc-checklist-progress__label").textContent = "COMPLETION " + value + "%";
    return bar;
  };

  // Elements: the checklist's completion indicator is independently catalogued.
  const element = document.createElement("section");
  element.className = "sc-section sc-checklist-progress-element";
  element.dataset.primitive = "StudioChecklistProgressBar";
  element.innerHTML = '<div class="sc-section-head"><h2>CHECKLIST PROGRESS BAR</h2><p>32PX SOURCE-SIZED COMPLETION INDICATOR · SECONDARY PAIR FILL</p></div><div class="sc-checklist-progress-stage"></div>';
  element.querySelector(".sc-checklist-progress-stage").append(progressMarkup(62, "Checklist completion 62 percent"));
  host.append(element);

  // Composition: Standard reference module and Standard-origin X-checkbox rows,
  // Standard task input, Medium subtitle input, 20px spectrum tags and live progress.
  const composition = document.createElement("section");
  composition.className = "sc-section sc-tier-scope sc-interactive-checklist-composition";
  composition.dataset.primitive = "StudioInteractiveChecklist";
  composition.dataset.sizeTierScope = "composition";
  composition.dataset.sizeTierBase = "standard";
  composition.dataset.sizeTierPolicy = "preserve-ratios";
  composition.dataset.size = "standard";
  composition.innerHTML = [
    '<div class="sc-section-head"><h2>STUDIO INTERACTIVE CHECKLIST</h2><p>COMPOSITION · LIVE COMPLETION · TASK AUTHORING</p></div>',
    '<section class="sc-module sc-checklist-module" data-vt-studio-control="true" data-vt-studio-top-split-module="true" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base" data-tone="default">',
      '<div class="sc-control sc-split-shell sc-split-control sc-module-head" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="double" data-split="double" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base">',
        window.StudioIcon.rail("layers", "start"),
        '<span class="sc-split-label sc-face" data-text-base="INTERACTIVE CHECKLIST">INTERACTIVE CHECKLIST</span>',
        window.StudioIcon.rail("layout-dashboard", "end"),
      '</div>',
      '<div class="sc-module-body sc-checklist-body" data-size="standard">',
        '<ul class="sc-checklist-list" role="list"></ul>',
        '<div class="sc-checklist-add">',
          '<div class="sc-control sc-split-shell sc-split-control sc-input-shell" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="right" data-split="right" data-input-split="right" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base">',
            '<input class="sc-input" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base" type="text" autocomplete="off" placeholder="ADD A TASK" aria-label="New task">',
          '</div>',
          '<div class="sc-checklist-priority">',
            '<span class="sc-checklist-priority-label">PRIORITY FOR NEW TASK</span>',
            '<div class="sc-dropdown sc-checklist-priority-dropdown" data-open="false" data-size="standard" data-size-tier-origin="standard" data-size-tier-scaling="follow-base" data-split="right">',
              '<button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger" type="button" data-geometry="shared-split" data-vt-studio-control="true" data-vt-studio-split="right" data-split="right" data-end-rail="true" data-dropdown-trigger aria-label="Priority for new task" aria-haspopup="listbox" aria-expanded="false" aria-controls="checklist-priority-menu">',
                '<span class="sc-dropdown-label" data-vt-studio-dropdown-value data-text-base="NONE">NONE</span>',
                window.StudioIcon.rail("chevron", "end"),
              '</button>',
              '<div class="sc-menu" id="checklist-priority-menu" role="listbox" aria-label="New task priority">',
                '<button class="sc-option" type="button" role="option" aria-selected="true" data-value="none"><span class="sc-option-label" data-text-base="NONE">NONE</span></button>',
                '<button class="sc-option" type="button" role="option" aria-selected="false" data-value="high"><span class="sc-option-label" data-text-base="HIGH">HIGH</span></button>',
                '<button class="sc-option" type="button" role="option" aria-selected="false" data-value="medium"><span class="sc-option-label" data-text-base="MEDIUM">MEDIUM</span></button>',
                '<button class="sc-option" type="button" role="option" aria-selected="false" data-value="today"><span class="sc-option-label" data-text-base="TODAY">TODAY</span></button>',
                '<button class="sc-option" type="button" role="option" aria-selected="false" data-value="urgent"><span class="sc-option-label" data-text-base="URGENT">URGENT</span></button>',
                '<button class="sc-option" type="button" role="option" aria-selected="false" data-value="neutral"><span class="sc-option-label" data-text-base="NEUTRAL">NEUTRAL</span></button>',
              '</div>',
            '</div>',
          '</div>',
        '</div>',
        '<div class="sc-checklist-live-progress"></div>',
      '</div>',
    '</section>'
  ].join("");

  const list = composition.querySelector(".sc-checklist-list");
  const titleInput = composition.querySelector(".sc-input-shell .sc-input");
  const subtitlePrimitive = window.StudioInputPrimitive.create({
    id: "checklist-new-task-subtitle",
    label: "New task subtitle"
  });
  subtitlePrimitive.root.classList.add("sc-checklist-subtitle-input");
  subtitlePrimitive.root.dataset.size = "medium";
  subtitlePrimitive.root.dataset.sizeTierOrigin = "medium";
  subtitlePrimitive.root.dataset.sizeTierScaling = "preserve-ratio";
  subtitlePrimitive.field.dataset.size = "medium";
  subtitlePrimitive.field.dataset.sizeTierOrigin = "medium";
  subtitlePrimitive.field.dataset.sizeTierScaling = "preserve-ratio";
  subtitlePrimitive.field.placeholder = "SUBTITLE (OPTIONAL)";
  composition.querySelector(".sc-checklist-add").insertBefore(
    subtitlePrimitive.root,
    composition.querySelector(".sc-checklist-priority")
  );
  const subtitleInput = subtitlePrimitive.field;
  const priorityDropdown = composition.querySelector(".sc-checklist-priority-dropdown");
  const priorityValue = priorityDropdown.querySelector("[data-vt-studio-dropdown-value]");
  const priorityOptions = [...priorityDropdown.querySelectorAll('[role="option"]')];
  const shell = composition.querySelector(".sc-input-shell");
  const addButton = window.StudioRailElements.createIconButton({
    label: "Add task",
    iconMarkup: iconMarkup("plus"),
    className: "sc-rail sc-split-rail sc-rail-element sc-rail-element--icon-button",
    onActivate: addTask
  });
  addButton.dataset.rail = "end";
  addButton.dataset.size = "standard";
  addButton.dataset.sizeTierOrigin = "standard";
  addButton.dataset.sizeTierScaling = "follow-base";
  shell.append(addButton);

  const starterItems = [
    { label: "RESEARCH THE SUBJECT", description: "Collect primary and secondary sources.", badge: "HIGH", tone: "HIGH", checked: true },
    { label: "BUILD THE VISUAL OUTLINE", description: "Organize the key ideas into a clear sequence.", badge: "TODAY", tone: "TODAY", checked: false },
    { label: "REVIEW THE FINAL DETAILS", description: "Check accuracy, pacing and presentation.", badge: "MEDIUM", tone: "MEDIUM", checked: false }
  ];

  function updateProgress() {
    const boxes = [...list.querySelectorAll("[data-checklist-checkbox]")];
    boxes.forEach((box) => {
      const row = box.closest(".sc-checklist-row");
      if (row) row.dataset.checked = String(box.getAttribute("aria-checked") === "true");
    });
    const completed = boxes.filter((box) => box.getAttribute("aria-checked") === "true").length;
    const percent = boxes.length ? Math.round(completed / boxes.length * 100) : 0;
    const progress = composition.querySelector(".sc-checklist-live-progress");
    progress.replaceChildren(progressMarkup(percent, "Checklist completion " + percent + " percent"));
  }

  function makeRow(item) {
    const row = document.createElement("li");
    row.className = "sc-checklist-row";
    row.dataset.checked = String(Boolean(item.checked));
    row.dataset.size = "standard";
    row.dataset.sizeTierOrigin = "standard";
    row.dataset.sizeTierScaling = "follow-base";
    const checkbox = window.StudioXCheckbox.create({
      label: item.label,
      checked: Boolean(item.checked),
      size: "standard"
    });
    checkbox.dataset.checklistCheckbox = "true";
    checkbox.dataset.size = "standard";
    checkbox.dataset.sizeTierOrigin = "standard";
    checkbox.dataset.sizeTierScaling = "follow-base";
    checkbox.addEventListener("click", updateProgress);
    const copy = document.createElement("span");
    copy.className = "sc-checklist-copy";
    const label = document.createElement("span");
    label.className = "sc-checklist-label";
    label.textContent = item.label;
    copy.append(label);
    if (item.description) {
      const description = document.createElement("span");
      description.className = "sc-checklist-description";
      description.textContent = item.description;
      copy.append(description);
    }
    row.append(checkbox, copy);
    if (item.badge && window.StudioSpectrumTag) {
      const badge = document.createElement("span");
      badge.className = "sc-checklist-badge";
      badge.innerHTML = window.StudioSpectrumTag.createStudioSpectrumTag({
        label: item.badge,
        spectrumKey: item.tone || item.badge,
        size: "20px"
      });
      row.append(badge.firstElementChild);
    }
    list.append(row);
  }

  function resetPriority() {
    priorityOptions.forEach((option) => {
      option.setAttribute("aria-selected", String(option.dataset.value === "none"));
    });
    priorityValue.dataset.textBase = "NONE";
    priorityValue.textContent = "NONE";
  }

  function addTask() {
    const label = titleInput.value.trim().replace(/\s+/g, " ");
    if (!label) {
      titleInput.focus();
      return;
    }
    const description = subtitleInput.value.trim().replace(/\s+/g, " ");
    const selectedPriority = priorityOptions.find((option) => option.getAttribute("aria-selected") === "true")?.dataset.value || "none";
    const badge = selectedPriority === "none" ? "" : selectedPriority.toUpperCase();
    makeRow({ label, description, badge, tone: badge, checked: false });
    titleInput.value = "";
    subtitleInput.value = "";
    resetPriority();
    titleInput.focus();
    updateProgress();
  }

  starterItems.forEach(makeRow);
  titleInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTask();
    }
  });
  subtitleInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      addTask();
    }
  });
  updateProgress();
  host.append(composition);
  window.StudioInteractiveChecklist = Object.freeze({ updateProgress, addTask });
})();

(() => {
  "use strict";

  const GROUPS = [
    {
      id: "buttons",
      title: "Buttons",
      icon: "panel-top",
      specimens: ['[data-primitive="StudioSplitButton"]']
    },
    {
      id: "text-fields",
      title: "Text fields",
      icon: "search",
      specimens: [
        '[data-primitive="StudioTextInput"]',
        '[data-primitive="StudioTextArea"]',
        '[data-primitive="StudioTextBox"]',
        '[data-primitive="StudioFieldLabel"]'
      ]
    },
    {
      id: "modules",
      title: "Modules",
      icon: "layers",
      specimens: [
        '[data-primitive="StudioContainer"]',
        '[data-primitive="StudioMultiSectionModule"]',
        '[data-primitive="StudioThumbnailSegmentedModule"]',
        '[data-primitive="StudioThumbnailTextInputHeaderModule"]',
        '[data-primitive="StudioPanelModule"]',
        '[data-primitive="StudioTopSplitModule"]',
        '[data-primitive="StudioTopSplitInputModule"]',
        '[data-primitive="StudioTopSplitTextAreaModule"]',
        '[data-primitive="StudioCollapsingTopSplitModule"]'
      ]
    },
    {
      id: "controls",
      title: "Controls",
      icon: "sliders-horizontal",
      specimens: [
        '[data-primitive="StudioSegmentedControls"]',
        '[data-primitive-family="binary-controls"]',
        '[data-primitive-family="word-toggles"]',
        '[data-primitive-family="number-controls"]',
        '[data-primitive-family="sliders"]'
      ]
    },
    {
      id: "dropdowns",
      title: "Dropdowns",
      icon: "list-filter",
      specimens: [
        '[data-primitive="StudioDropdown"]',
        '[data-primitive="StudioVideoCatalogDropdown"]'
      ]
    },
    {
      id: "tags-badges",
      title: "Tags and badges",
      icon: "info",
      specimens: [
        '[data-primitive="StudioSpectrumTag"]',
        '[data-primitive="StudioCloseableBadge"]',
        '[data-primitive="StudioTagEditor"]'
      ]
    },
    {
      id: "compositions",
      title: "Compositions",
      icon: "layout-dashboard",
      specimens: [
        '[data-primitive="StudioUploadFrame"]',
        "#component-grid"
      ]
    }
  ];

  const createLibraryX2IntermoduleDesigns = () => {
    const subgroup = document.createElement("details");
    subgroup.className = "sc-library-subgroup sc-inner-section";
    subgroup.dataset.vtStudioInnerSection = "true";
    subgroup.dataset.vtLibraryX2DesignFamily = "true";
    subgroup.setAttribute("data-size", "standard");
    subgroup.setAttribute("aria-label", "Library X2 intermodule designs");

    const summary = document.createElement("summary");
    summary.className = "sc-inner-section-head";
    summary.append(document.createRange().createContextualFragment(innerRail("layers", "start")));
    const label = document.createElement("span");
    label.className = "sc-inner-section-title";
    label.textContent = "LIBRARY X2 · INTERMODULE DESIGNS";
    summary.append(label, document.createRange().createContextualFragment(innerRail("chevron", "end")));

    const body = document.createElement("div");
    body.className = "sc-inner-section-body sc-library-subgroup-body sc-library-x2-designs";
    body.id = "modules-library-x2-intermodules";
    summary.setAttribute("aria-controls", body.id);

    const designs = [
      { id: "community-post", title: "Community Post", icon: "layers", accent: "#FF1744", tabs: ["WRITE", "CREATE"] },
      { id: "comment-responder", title: "Comment Responder", icon: "info", accent: "#FF83EA", tabs: ["NEW", "OLD"] }
    ];

    designs.forEach((design) => {
      const shell = document.createElement("details");
      shell.className = "sc-library-x2-intermodule";
      shell.dataset.vtLibraryX2Intermodule = design.id;
      shell.style.setProperty("--sc-x2-accent", design.accent);

      const head = document.createElement("summary");
      head.className = "sc-library-x2-intermodule-head";

      const identity = document.createElement("span");
      identity.className = "sc-library-x2-intermodule-identity";
      const iconRail = document.createElement("span");
      iconRail.className = "sc-library-x2-icon-rail";
      iconRail.innerHTML = icon(design.icon);
      const title = document.createElement("span");
      title.className = "sc-library-x2-title";
      title.textContent = design.title;
      identity.append(iconRail, title);

      const tabs = document.createElement("span");
      tabs.className = "sc-library-x2-tabs";
      tabs.dataset.libraryX2Tabs = "true";
      design.tabs.forEach((tab, index) => {
        const item = document.createElement("span");
        item.className = "sc-library-x2-tab" + (index === 0 ? " is-active" : "");
        item.textContent = tab;
        tabs.append(item);
      });

      const controls = document.createElement("span");
      controls.className = "sc-library-x2-controls";
      controls.dataset.libraryX2Controls = "true";
      ["?", "×", "⠿", "−"].forEach((glyph) => {
        const control = document.createElement("span");
        control.className = "sc-library-x2-shell-control";
        control.textContent = glyph;
        controls.append(control);
      });

      head.append(identity, tabs, controls);
      const panel = document.createElement("div");
      panel.className = "sc-library-x2-intermodule-body";
      const note = document.createElement("p");
      note.textContent = "White content surface · 10px inset · collapsible widget shell";
      panel.append(note);
      shell.append(head, panel);
      body.append(shell);
    });

    subgroup.append(summary, body);
    return subgroup;
  };

  const host = document.querySelector("#direct-primitives");
  if (!host || host.dataset.groupsMounted === "true") return;

  const originalSections = [...host.children].filter((node) => node.matches(".sc-section"));
  const claimed = new Set();
  const resolved = GROUPS.map((group) => ({
    ...group,
    nodes: group.specimens.map((selector) => {
      const matches = selector === "#component-grid"
        ? [document.querySelector(selector)].filter(Boolean)
        : [...host.children].filter((node) => node.matches(selector));
      if (matches.length !== 1) {
        console.error("[library-groups] Expected exactly one specimen for", selector, "but found", matches.length);
        return null;
      }
      const node = matches[0];
      if (claimed.has(node)) {
        console.error("[library-groups] Specimen assigned more than once:", selector);
        return null;
      }
      claimed.add(node);
      return node;
    })
  }));

  const unassigned = originalSections.filter((section) => !claimed.has(section));
  if (unassigned.length || resolved.some((group) => group.nodes.some((node) => !node))) {
    console.error("[library-groups] Grouping stopped; specimen inventory did not reconcile.", {
      unassigned: unassigned.map((node) => node.dataset.primitive || node.dataset.primitiveFamily || node.id),
      expected: GROUPS.reduce((total, group) => total + group.specimens.length, 0),
      claimed: claimed.size
    });
    return;
  }

  const navigation = document.createElement("nav");
  navigation.className = "sc-library-group-nav";
  navigation.setAttribute("aria-label", "Library groups");

  const fragment = document.createDocumentFragment();
  let compositionGroup = null;
  resolved.forEach((group, groupIndex) => {
    const link = document.createElement("a");
    link.href = "#" + group.id;
    link.textContent = group.title;
    navigation.append(link);

    const section = document.createElement("details");
    section.className = "sc-library-group sc-library-intermodule sc-module sc-collapsing";
    section.id = group.id;
    section.dataset.vtStudioControl = "true";
    section.dataset.vtStudioIntermodule = "true";
    section.setAttribute("data-size", "supreme");
    section.dataset.tone = "default";
    section.setAttribute("aria-labelledby", group.id + "-title");

    const summary = document.createElement("summary");
    summary.className = "sc-module-head sc-split-shell sc-split-control sc-library-intermodule-head";
    summary.dataset.split = "left";
    summary.dataset.endRail = "true";
    summary.setAttribute("aria-controls", group.id + "-body");
    summary.innerHTML =
      rail(group.icon, "start") +
      '<span class="sc-split-label sc-face sc-library-intermodule-label" id="' + group.id + '-title">' +
        '<span class="sc-library-intermodule-number">' + String(groupIndex + 1).padStart(2, "0") + '</span>' +
        '<span class="sc-library-intermodule-name">' + group.title + '</span>' +
      '</span>' +
      rail("chevron", "end", 'data-chevron-rail="true"');

    const body = document.createElement("div");
    body.className = "sc-module-body sc-library-intermodule-body";
    body.id = group.id + "-body";

    group.nodes.forEach((node, specimenIndex) => {
      node.dataset.libraryGroup = group.id;
      node.dataset.libraryIndex = String(specimenIndex + 1);

      const specimenHeading = node.querySelector(".sc-section-head");
      const specimenTitle = specimenHeading?.querySelector("h2")?.textContent
        .replace(/^\s*\d{2}\s*\/\s*/, "")
        .trim() || node.dataset.primitive || node.dataset.primitiveFamily || "Specimen";
      const specimenDescription = specimenHeading?.querySelector("p")?.textContent.trim() || "";
      specimenHeading?.remove();

      const subgroup = document.createElement("details");
      subgroup.className = "sc-library-subgroup sc-inner-section";
      subgroup.dataset.vtStudioInnerSection = "true";
      subgroup.setAttribute("data-size", "standard");
      subgroup.setAttribute("aria-label", specimenTitle);

      const subgroupSummary = document.createElement("summary");
      subgroupSummary.className = "sc-inner-section-head";
      subgroupSummary.append(document.createRange().createContextualFragment(innerRail("layers", "start")));
      const subgroupLabel = document.createElement("span");
      subgroupLabel.className = "sc-inner-section-title";
      const subgroupNumber = document.createElement("span");
      subgroupNumber.className = "sc-library-subgroup-number";
      subgroupNumber.textContent = String(specimenIndex + 1).padStart(2, "0");
      const subgroupName = document.createElement("span");
      subgroupName.className = "sc-library-subgroup-title";
      subgroupName.textContent = specimenTitle;
      subgroupLabel.append(subgroupNumber, subgroupName);
      subgroupSummary.append(subgroupLabel, document.createRange().createContextualFragment(innerRail("chevron", "end")));

      const subgroupBody = document.createElement("div");
      subgroupBody.className = "sc-inner-section-body sc-library-subgroup-body";
      subgroupBody.id = group.id + "-subgroup-" + (specimenIndex + 1) + "-body";
      subgroupSummary.setAttribute("aria-controls", subgroupBody.id);
      if (specimenDescription) {
        const description = document.createElement("p");
        description.className = "sc-library-subgroup-description";
        description.textContent = specimenDescription;
        subgroupBody.append(description);
      }
      subgroupBody.append(node);
      subgroup.append(subgroupSummary, subgroupBody);
      body.append(subgroup);
    });

    if (group.id === "modules") body.append(createLibraryX2IntermoduleDesigns());
    section.append(summary, body);
    if (group.id === "compositions") compositionGroup = section;
    else fragment.append(section);
  });

  host.replaceChildren(navigation, fragment);
  // Keep the component grid outside #direct-primitives so the app's delegated
  // primitive click handler does not intercept the grid's own interactions.
  if (compositionGroup) host.parentNode.insertBefore(compositionGroup, host.nextSibling);
  host.dataset.groupsMounted = "true";
  host.setAttribute("aria-label", "Confirmed primitive library, organized into seven groups");
})();

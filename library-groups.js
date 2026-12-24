(() => {
  "use strict";

  const mountLibraryGroups = () => {
  const GROUPS = [
    {
      id: "buttons",
      title: "Buttons",
      icon: "panel-top",
      specimens: [
        '[data-primitive="StudioSplitButton"]',
        '[data-primitive="StudioSquareIconButton"]',
        '[data-primitive="StudioButton"]',
      ]
    },
    {
      id: "text-fields",
      title: "Text fields",
      icon: "search",
      specimens: [
        '[data-primitive="StudioTextInput"]',
        '[data-primitive="StudioTextArea"]',
        '[data-primitive="StudioTextBox"]'
      ]
    },
    {
      id: "elements",
      title: "Elements",
      icon: "shapes",
      // Reusable labels, helper text, tooltips and indicators belong here.
      specimens: [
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
        '[data-primitive="StudioCollapsingTopSplitModule"]',
        '[data-primitive-family="ai-tanks"]',
        '[data-primitive-family="ai-settings"]',
        '[data-primitive-family="ai-admin"]'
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
        '[data-primitive-family="word-toggle-controls"]',
        '[data-primitive-family="number-controls"]',
        '[data-primitive-family="sliders"]',
        '[data-primitive-family="slider-input"]',
        '[data-primitive-family="rect-switch"]',
        '.sc-word-toggle-library'
      ]
    },
    {
      id: "dropdowns",
      title: "Dropdowns",
      icon: "list-filter",
      specimens: [
        '[data-primitive="StudioDropdown"]',
        '[data-primitive-family="legend-multi-dropdown"]',
        '[data-primitive-family="playlist-multi-dropdown"]',
        '.sc-section:has(.sc-video-catalog)'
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
        '[data-primitive-family="publish-bar"]',
        '[data-primitive-family="vault-asset-list-filmstrip"]',
        "#component-grid"
      ]
    }
  ];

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
        console.warn("[library-groups] Optional specimen selector did not resolve; continuing with remaining inventory:", selector, matches.length);
        return null;
      }
      const node = matches[0];
      if (claimed.has(node)) {
        console.warn("[library-groups] Specimen already assigned; ignoring duplicate selector:", selector);
        return null;
      }
      claimed.add(node);
      return node;
    }).filter(Boolean)
  }));

  // Classify newly added direct sections into the existing eight groups. A
  // partial selector inventory must never prevent the intermodules mounting.
  function classifyUnassignedSection(section) {
    const identity = [
      section.dataset.primitive,
      section.dataset.primitiveFamily,
      section.className
    ].filter(Boolean).join(" ").toLowerCase();
    if (/button/.test(identity)) return 0;
    if (/text-input|textarea|text-area|text-box/.test(identity)) return 1;
    if (/field-label|helper-text|tooltip|indicator|element/.test(identity)) return 2;
    if (/dropdown|catalog/.test(identity)) return 5;
    if (/tag|badge/.test(identity)) return 6;
    if (/upload|publish|composition|vault/.test(identity)) return 7;
    if (/binary|word|toggle|number|slider|rect-switch|segmented|control/.test(identity)) return 4;
    return 3;
  }

  const unassigned = originalSections.filter((section) => !claimed.has(section));
  unassigned.forEach((section) => {
    const targetIndex = classifyUnassignedSection(section);
    resolved[targetIndex].nodes.push(section);
    claimed.add(section);
  });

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
    section.className = "vt-studio-inter-module sc-library-group sc-library-intermodule";
    section.id = group.id;
    section.dataset.vtStudioControl = "true";
    section.dataset.vtStudioInterModule = "true";
    section.dataset.fixedSize = "supreme";
    section.setAttribute("data-size", "supreme");
    section.dataset.tone = "default";
    section.setAttribute("aria-labelledby", group.id + "-title");

    const summary = document.createElement("summary");
    summary.className = "vt-studio-inter-module__head";
    summary.setAttribute("aria-controls", group.id + "-body");

    const startRail = document.createElement("span");
    startRail.className = "vt-studio-inter-module__rail";
    startRail.dataset.rail = "start";
    startRail.setAttribute("aria-hidden", "true");
    startRail.innerHTML = icon(group.icon);

    const title = document.createElement("span");
    title.className = "vt-studio-inter-module__title";
    title.id = group.id + "-title";
    const number = document.createElement("span");
    number.className = "sc-library-intermodule-number";
    number.textContent = String(groupIndex + 1).padStart(2, "0");
    const name = document.createElement("span");
    name.className = "sc-library-intermodule-name";
    name.textContent = group.title;
    title.append(number, name);

    const endRail = document.createElement("span");
    endRail.className = "vt-studio-inter-module__rail";
    endRail.dataset.rail = "end";
    endRail.setAttribute("aria-hidden", "true");
    summary.append(startRail, title, endRail);

    const body = document.createElement("div");
    body.className = "vt-studio-inter-module__body sc-library-intermodule-body";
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
      subgroup.dataset.fixedSize = "standard";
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

    section.append(summary, body);
    if (group.id === "compositions") compositionGroup = section;
    else fragment.append(section);
  });

  host.replaceChildren(navigation, fragment);
  // Keep the component grid outside #direct-primitives so the app's delegated
  // primitive click handler does not intercept the grid's own interactions.
  if (compositionGroup) host.parentNode.insertBefore(compositionGroup, host.nextSibling);
  host.dataset.groupsMounted = "true";
  host.setAttribute("aria-label", "Confirmed primitive library, organized into " + resolved.length + " groups");
  };
  // Mount after all deferred family scripts have had a chance to register their sections.
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountLibraryGroups, { once: true });
  else mountLibraryGroups();
})();
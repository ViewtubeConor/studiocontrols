(() => {
  "use strict";

  const GROUPS = [
    {
      id: "buttons",
      title: "Buttons",
      specimens: ['[data-primitive="StudioSplitButton"]']
    },
    {
      id: "text-fields",
      title: "Text fields",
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
      specimens: [
        '[data-primitive="StudioDropdown"]',
        '[data-primitive="StudioVideoCatalogDropdown"]'
      ]
    },
    {
      id: "tags-badges",
      title: "Tags and badges",
      specimens: [
        '[data-primitive="StudioSpectrumTag"]',
        '[data-primitive="StudioCloseableBadge"]',
        '[data-primitive="StudioTagEditor"]'
      ]
    },
    {
      id: "compositions",
      title: "Compositions",
      specimens: [
        '[data-primitive="StudioUploadFrame"]',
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

    const section = document.createElement("section");
    section.className = "sc-library-group";
    section.id = group.id;
    section.setAttribute("aria-labelledby", group.id + "-title");

    const heading = document.createElement("div");
    heading.className = "sc-library-group-heading";
    heading.innerHTML =
      '<span class="sc-library-group-number">' + String(groupIndex + 1).padStart(2, "0") + '</span>' +
      '<h2 id="' + group.id + '-title">' + group.title + '</h2>' +
      '<span class="sc-library-group-count">' + String(group.nodes.length).padStart(2, "0") + ' SPECIMENS</span>';
    section.append(heading);

    group.nodes.forEach((node, specimenIndex) => {
      node.dataset.libraryGroup = group.id;
      node.dataset.libraryIndex = String(specimenIndex + 1);
      const specimenHeading = node.querySelector(".sc-section-head h2");
      if (specimenHeading) {
        specimenHeading.textContent = specimenHeading.textContent.replace(/^\s*\d{2}\s*\/\s*/, "");
        specimenHeading.dataset.libraryNumber = String(specimenIndex + 1).padStart(2, "0");
      }
      section.append(node);
    });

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

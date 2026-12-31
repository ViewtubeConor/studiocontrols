(() => {
  "use strict";

  const GROUPS = [
    {
      id: "buttons",
      title: "Buttons",
      icon: "panel-top",
      specimens: [
        '[data-primitive="StudioSplitButton"]',
        '[data-primitive="StudioSquareIconButton"]',
        '[data-primitive="StudioSquareIconButtonEffects"]',
        '[data-primitive="StudioButton"]',
        '[data-primitive="StudioFillBar"]',
        '[data-primitive="StudioGlossyFillBar"]',
        '[data-primitive="StudioSegmentedControls"]',
        '[data-primitive="StudioDividedCellButtons"]',
        '[data-primitive="StudioPressedButtonGroup"]',
        '[data-primitive="StudioPressedIconButtonGroup"]',
        '[data-primitive="StudioPagination"]',
        '[data-primitive="StudioVaultAspectRatioButtons"]',
      ],
      specimenTitles: {
        StudioPagination: "Pagination",
        StudioGlossyFillBar: "Glossy Fill Bars",
        StudioDividedCellButtons: "Divided Cell Buttons",
        StudioPressedButtonGroup: "Pressed-in button group",
        StudioPressedIconButtonGroup: "Split-left pressed-in icon button group"
      }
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
        '[data-primitive="StudioFieldLabel"]',
        '[data-primitive="StudioOpenLabel"]',
        '[data-primitive="StudioReusableElements"]',
        '[data-primitive="StudioRailElements"]',
        '[data-primitive="StudioTooltips"]',
        '[data-primitive="StudioChecklistProgressBar"]',
        '[data-primitive="StudioThumbnailStrip"]',
        '[data-primitive="StudioScrollbar"]'
      ],
      specimenTitles: {
        StudioOpenLabel: "Open label",
        StudioThumbnailStrip: "Thumbnail strip",
        StudioScrollbar: "Scrollbar"
      },
    },
    {
      id: "unique-designs",
      title: "Unique Designs",
      icon: "shapes",
      specimens: [
        '[data-primitive="StudioVaultElements"]',
        '[data-primitive="StudioVaultColorComponents"]',
        '[data-primitive="StudioMarquee"]'
      ],
      specimenTitles: {
        StudioVaultElements: "Specialized Designs",
        StudioVaultColorComponents: "Color Components",
        StudioMarquee: "Marquee"
      }
    },
    {
      id: "overlays-feedback",
      title: "Overlays & Feedback",
      icon: "layers",
      specimens: [
        '[data-primitive="StudioOverlays"]'
      ]
    },
    {
      id: "modules",
      title: "Modules",
      icon: "layers",
      specimens: [
        '[data-primitive="StudioContainer"]',
        '[data-primitive="StudioThumbnailContainer"]',
        '[data-primitive="StudioVaultStoryboardThumbnail"]',
        '[data-primitive="StudioToolboxModule"]',
        '[data-primitive="StudioSubToolboxModule"]',
        '[data-primitive="StudioMultiSectionModule"]',
        '[data-primitive="StudioThumbnailSegmentedModule"]',
        '[data-primitive="StudioThumbnailTextInputHeaderModule"]',
        '[data-primitive="StudioPanelModule"]',
        '[data-primitive="StudioSplitRailIconGrid"]',
        '[data-primitive="StudioTopSplitModule"]',
        '[data-primitive="StudioTopSplitInputModule"]',
        '[data-primitive="StudioTopSplitTextAreaModule"]',
        '[data-primitive="StudioCollapsingTopSplitModule"]',
        '[data-primitive="StudioSplitAccordion"]',
        '[data-primitive="StudioSnapAccordionNavigation"]',
        '[data-primitive-family="ai-tanks"]',
        '[data-primitive-family="ai-settings"]',
        '[data-primitive-family="ai-admin"]'
      ],
      specimenTitles: {
        StudioSplitAccordion: "Split accordion",
        StudioSnapAccordionNavigation: "Snap accordion navigation"
      },
      secondaryReferences: [
        { href: "#compositions", label: "Thumbnail + Text Area + Segmented", note: "Composition" }
      ]
    },
    {
      id: "number-controls",
      title: "Number controls",
      icon: "hash",
      specimens: [
        '[data-primitive-family="number-controls"]',
        '[data-primitive-family="bar-toggle"]',
        '[data-primitive-family="sliders"]',
        '[data-primitive-family="slider-input"]'
      ],
    },
    {
      id: "controls",
      title: "Switches and toggles",
      icon: "sliders-horizontal",
      specimens: [
        '[data-primitive-family="binary-controls"]',
        '[data-primitive-family="rect-switch"]'
      ]
    },
    {
      id: "word-controls-toggles",
      title: "Word controls and toggles",
      icon: "sliders-horizontal",
      specimens: [
        '[data-primitive-family="word-toggles"]',
        '[data-primitive-family="word-toggle-controls"]'
      ]
    },
    {
      id: "dropdowns",
      title: "Dropdowns",
      icon: "list-filter",
      specimens: [
        '[data-primitive="StudioDropdown"]',
        '[data-primitive="StudioKanbanStageDropdown"]',
        '[data-primitive="StudioLocationInput"]',
        '[data-primitive-family="spectrum-tag-dropdowns"]',
        '[data-primitive-family="publish-bar"]',
        '[data-primitive-family="playlist-multi-dropdown"]',
        '[data-primitive-family="legend-multi-dropdown"]',
        '.sc-section:has(.sc-video-catalog)'
      ],
      specimenTitles: {
        StudioDropdown: "Split dropdown",
        StudioKanbanStageDropdown: "Kanban stage dropdown",
        "spectrum-tag-dropdowns": "Spectrum tags",
        "publish-bar": "Publisher bar",
        "playlist-multi-dropdown": "Playlist menu",
        "legend-multi-dropdown": "Legend multi",
        "video-catalog": "Video catalog"
      }
    },
    {
      id: "tags",
      title: "Tags",
      icon: "info",
      specimens: [
        '[data-primitive="StudioSpectrumTag"]',
        '[data-primitive="StudioCloseableBadge"]',
        '[data-primitive="StudioTagEditor"]'
      ]
    },
    {
      id: "badges",
      title: "Badges",
      icon: "info",
      specimens: [
        '[data-primitive-family="square-icon-badges"]',
        '[data-primitive-family="spectrum-icons"]',
        '[data-primitive-family="studio-split-badges"]',
        '[data-primitive-family="split-stat-badges"]',
        '[data-primitive-family="segmented-split-stat-badges"]',
        '[data-primitive-family="badge-switch-composition"]',
        '[data-primitive-family="video-catalog-icon-badges"]',
        '[data-primitive="StudioInitialsRail"]',
        '[data-primitive="StudioStatGrid"]'
      ],
      specimenTitles: { StudioInitialsRail: "Initials Rail", StudioStatGrid: "Stat Grid" }
    },
    {
      id: "compositions",
      title: "Compositions",
      icon: "layout-dashboard",
      specimens: [
        '[data-primitive="StudioUploadFrame"]',
        '[data-primitive="StudioVaultImportComposition"]',
        '[data-primitive-family="vault-asset-grid"]',
        '[data-primitive="StudioVaultSplitGrid"]',
        '[data-primitive="StudioVaultCardFieldToolboxSwitches"]',
        '[data-primitive="StudioInteractiveChecklist"]',
        '[data-primitive="StudioThumbnailTextAreaSegmentedComposition"]',
        '[data-primitive="StudioPK1TwinLedger"]',
        '[data-primitive="StudioKanbanComposition"]',
        '[data-primitive="StudioSupremeHeaderController"]',
        "#component-grid"
      ],
      specimenTitles: {
        StudioKanbanComposition: "Kanban",
        StudioVaultSplitGrid: "Vault Split Rail Grid",
        StudioVaultCardFieldToolboxSwitches: "Vault Card Fields & Toolboxes",
        StudioSupremeHeaderController: "Supreme Header Controller"
      }
    }
  ];

  const mount = () => {
  const host = document.querySelector("#direct-primitives");
  if (!host || host.dataset.groupsMounted === "true") return;

  // Ensure the rail gallery exists before taking the one-time specimen snapshot.
  // This makes registration deterministic even if script loading order changes.
  window.StudioRailElements?.mountGallery?.();
  window.StudioFillBar?.mount?.();

  // The searchable Location Input is authored beside the primitive host in
  // index.html; move its single specimen into the host before inventory capture
  // so it receives the same Dropdowns subgroup shell as every other specimen.
  const locationSpecimen = document.querySelector('[data-primitive="StudioLocationInput"]');
  if (locationSpecimen && locationSpecimen.parentElement !== host) host.append(locationSpecimen);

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

  // Classify newly added direct sections into the thirteen primary groups. A
  // partial selector inventory must never prevent the intermodules mounting.
  function groupIndex(id) {
    return GROUPS.findIndex((group) => group.id === id);
  }

  function classifyUnassignedSection(section) {
    const identity = [
      section.dataset.primitive,
      section.dataset.primitiveFamily,
      section.className
    ].filter(Boolean).join(" ").toLowerCase();

    // Factories may declare their canonical group directly. Accept stable IDs
    // and the current display titles so source modules remain self-describing.
    const declaredGroup = String(section.dataset.libraryGroup || "").trim().toLowerCase();
    const declaredIndex = GROUPS.findIndex((group) =>
      group.id === declaredGroup || group.title.toLowerCase() === declaredGroup
    );
    if (declaredIndex >= 0) return declaredIndex;

    if (/button|segmented/.test(identity)) return groupIndex("buttons");
    if (/text-input|textarea|text-area|text-box/.test(identity)) return groupIndex("text-fields");
    if (/field-label|helper-text|tooltip|indicator|element/.test(identity)) return groupIndex("elements");
    if (/word/.test(identity)) return groupIndex("word-controls-toggles");
    if (/number|slider/.test(identity)) return groupIndex("number-controls");
    if (/dropdown|catalog|publish|location-input/.test(identity)) return groupIndex("dropdowns");
    if (/split-stat-badges|square-icon-badges|spectrum-icons|studio-split-badges|badge-switch-composition|video-catalog-icon-badges|badge/.test(identity)) return groupIndex("badges");
    if (/tag/.test(identity)) return groupIndex("tags");
    if (/upload|composition|vault|supreme-header|pk1-twin-ledger/.test(identity)) return groupIndex("compositions");
    if (/binary|toggle|rect-switch|checkbox-card/.test(identity)) return groupIndex("controls");
    if (/control/.test(identity)) return groupIndex("controls");
    return groupIndex("overlays-feedback");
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
      const specimenTitle = group.specimenTitles?.[node.dataset.primitive]
        || group.specimenTitles?.[node.dataset.primitiveFamily]
        || (node.querySelector(".sc-video-catalog") ? group.specimenTitles?.["video-catalog"] : "")
        || specimenHeading?.querySelector("h2")?.textContent
        .replace(/^\s*\d{2}\s*\/\s*/, "")
        .trim() || node.dataset.primitive || node.dataset.primitiveFamily || "Specimen";
      const specimenDescription = specimenHeading?.querySelector("p")?.textContent.trim() || "";
      specimenHeading?.remove();
      if (!node.childElementCount && !node.textContent.trim()) {
        console.warn("[library-groups] Empty specimen has no mounted preview content:", specimenTitle, node);
      }

      const subgroup = document.createElement("details");
      subgroup.className = "sc-library-subgroup sc-inner-section";
      const specimenKey = (node.dataset.primitiveFamily || node.dataset.primitive || ("specimen-" + specimenIndex))
        .toLowerCase().replace(/[^a-z0-9-]+/g, "-");
      const specimenId = "sc-specimen-" + specimenKey;
      subgroup.id = specimenId;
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
      subgroupNumber.textContent = node.dataset.subgroup || String(specimenIndex + 1).padStart(2, "0");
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

    if (group.secondaryReferences?.length) {
      const references = document.createElement("div");
      references.className = "sc-library-secondary-references";
      references.setAttribute("aria-label", "Cross-listed composition references");
      const heading = document.createElement("p");
      heading.className = "sc-library-secondary-references__heading";
      heading.textContent = "CROSS-LISTED COMPOSITIONS";
      references.append(heading);
      group.secondaryReferences.forEach((reference) => {
        const link = document.createElement("a");
        link.className = "sc-library-secondary-reference";
        link.href = reference.href;
        link.textContent = reference.label + " · " + reference.note;
        link.addEventListener("click", (event) => {
          const target = document.getElementById(reference.href.slice(1));
          if (!target) return;
          event.preventDefault();
          const primaryGroup = target.closest(".sc-library-group");
          if (primaryGroup) primaryGroup.open = true;
          target.open = true;
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        references.append(link);
      });
      body.append(references);
    }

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

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

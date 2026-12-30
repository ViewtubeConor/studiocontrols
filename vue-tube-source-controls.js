(() => {
  "use strict";

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector("[data-primitive-family='vue-tube-source-controls']")) return;

  const TIERS = ["micro", "mini", "compact", "medium", "standard", "supreme", "macro", "titanic"];
  const lowerTier = (tier) => TIERS[Math.max(0, TIERS.indexOf(tier) - 2)] || "compact";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const section = (id, title, description, group) => {
    const node = document.createElement("section");
    node.className = "sc-section sc-tier-scope sc-vue-source-control";
    node.dataset.size = "standard";
    node.dataset.sizeTierScope = "specimen";
    node.dataset.sizeTierPolicy = "largest";
    node.dataset.primitiveFamily = "vue-tube-source-controls";
    node.dataset.sourceControl = id;
    node.dataset.libraryGroup = group;
    node.innerHTML = '<div class="sc-section-head"><h2>' + title + '</h2><p>' + description + '</p></div>';
    host.append(node);
    return node;
  };

  function icon(name) {
    if (window.StudioIcon?.markup) return window.StudioIcon.markup(name);
    const paths = {
      "panel-top": '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/>',
      layers: '<path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5"/>',
      "folder-tree": '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
      settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5v.2h-2.6v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H6.3v-2.6h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1 1.8-1.8.1.1a1.7 1.7 0 0 0 1.9.3 1.7 1.7 0 0 0 1-1.5v-.2H15v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1 1.8 1.8-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.2v2.6h-.2a1.7 1.7 0 0 0-1.5 1Z"/>',
      "file-text": '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>'
    };
    return '<svg class="sc-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[name] || paths["panel-top"]) + '</svg>';
  }

  function easeTrain(value) {
    const t = Math.max(0, Math.min(1, value));
    return 1 - Math.pow(1 - Math.pow(t, 1.8), 4);
  }

  function easeTrainInverse(value) {
    const target = Math.max(0, Math.min(1, value));
    let low = 0, high = 1;
    for (let i = 0; i < 24; i += 1) {
      const mid = (low + high) / 2;
      if (easeTrain(mid) < target) low = mid;
      else high = mid;
    }
    return (low + high) / 2;
  }

  function iconPositions(widths, stroke) {
    let cursor = 0;
    return widths.map((width) => {
      const position = cursor;
      cursor += width + stroke;
      return position;
    });
  }

  function planTrain(fromWidths, toWidths, face, stroke, duration) {
    const fromX = iconPositions(fromWidths, stroke);
    const toX = iconPositions(toWidths, stroke);
    const delays = fromX.map(() => 0);
    const moving = fromX.map((_, index) => index).filter((index) => Math.abs(toX[index] - fromX[index]) > .5);
    const leftward = moving.filter((index) => toX[index] < fromX[index]).sort((a, b) => a - b);
    const rightward = moving.filter((index) => toX[index] > fromX[index]).sort((a, b) => b - a);
    [leftward, rightward].forEach((group) => {
      if (!group.length) return;
      const leadDistance = Math.abs(toX[group[0]] - fromX[group[0]]);
      let cumulative = 0;
      group.forEach((index, order) => {
        if (order > 0) {
          const relativeStep = Math.min(.95, (2 * face * Math.pow(.5, order - 1)) / Math.max(1, leadDistance));
          cumulative += easeTrainInverse(relativeStep) * duration;
        }
        delays[index] = cumulative;
      });
    });
    return { fromX, toX, delays, totalDuration: Math.max(...delays, 0) + Math.max(1, duration) };
  }

  function trainWidthsAt(plan, elapsed, duration, face, stroke, trackWidth) {
    const trip = Math.max(1, duration);
    const positions = plan.fromX.map((from, index) => {
      const progress = Math.max(0, Math.min(1, (elapsed - plan.delays[index]) / trip));
      return from + (plan.toX[index] - from) * easeTrain(progress);
    });
    return positions.map((position, index) => {
      const edge = index < positions.length - 1 ? positions[index + 1] - stroke : trackWidth;
      return Math.max(face, edge - position);
    });
  }

  function makeAccordion(root, items, options = {}) {
    const duration = Math.max(1, Number(options.duration) || 1000);
    const hover = Boolean(options.hover);
    const id = root.id || ("sc-split-accordion-" + root.dataset.sourceControl);
    root.classList.add("sc-split-accordion");
    root.dataset.openOn = hover ? "hover" : "click";
    root.setAttribute("role", "tablist");
    root.setAttribute("aria-label", options.label || "Split rail accordion");
    root.innerHTML = '<div class="sc-split-accordion__viewport"><div class="sc-split-accordion__track">' +
      items.map((item, index) => {
        const panelId = id + "-panel-" + index;
        return '<div class="sc-split-accordion__item" data-index="' + index + '">' +
          '<button class="sc-split-accordion__trigger" type="button" role="tab" aria-label="' + escapeHtml(item.label) +
          '" aria-selected="false" aria-expanded="false" aria-controls="' + panelId + '" tabindex="-1"' +
          (item.disabled ? " disabled" : "") + '>' +
          '<span class="sc-split-accordion__icon">' + icon(item.icon) + '</span></button>' +
          '<div class="sc-split-accordion__content" id="' + panelId + '" role="tabpanel" aria-label="' + escapeHtml(item.label) + '">' +
          '<div class="sc-split-accordion__panel"><span class="sc-split-accordion__copy">' + escapeHtml(item.label) +
          '</span><span class="sc-split-accordion__detail">' + escapeHtml(item.detail) + '</span></div></div></div>';
      }).join("") + '</div></div>';

    const viewport = root.querySelector(".sc-split-accordion__viewport");
    const track = root.querySelector(".sc-split-accordion__track");
    const entries = [...root.querySelectorAll(".sc-split-accordion__item")];
    const enabled = entries.map((entry, index) => ({ entry, index })).filter(({ entry }) => !entry.querySelector("button").disabled);
    let active = enabled.length ? enabled[enabled.length - 1].index : -1;
    let hoverTimer = 0;
    let frameId = null;
    let currentWidths = [];
    let labelSet = new Set();
    let reducedMotion = Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

    function measure() {
      const styles = getComputedStyle(root);
      const face = parseFloat(styles.getPropertyValue("--sc-rail-size")) || 38;
      const stroke = parseFloat(styles.getPropertyValue("--sc-stroke")) || 3;
      return { face, stroke, inner: Math.max(0, root.clientWidth) };
    }

    function openPanelWidth(inner, count, face, stroke) {
      return count > 0 ? Math.max(face, inner - count * face - Math.max(0, count - 1) * stroke) : 0;
    }

    function layoutForOpen(index) {
      const { face, stroke, inner } = measure();
      if (!entries.length) return { widths: [], scrollLeft: 0, labels: [] };
      const panel = openPanelWidth(inner, entries.length, face, stroke);
      const widths = entries.map((_, itemIndex) => face + (itemIndex === index ? panel : 0));
      const total = widths.reduce((sum, width) => sum + width, 0) + Math.max(0, entries.length - 1) * stroke;
      const center = widths.slice(0, index).reduce((sum, width) => sum + width, 0) + index * stroke + (widths[index] || face) / 2;
      const scrollLeft = total <= inner ? 0 : Math.max(0, Math.min(total - inner, center - inner / 2));
      return { widths, scrollLeft, labels: entries.map((_, itemIndex) => itemIndex === index) };
    }

    function setSemantics(index) {
      entries.forEach((entry, itemIndex) => {
        const selected = itemIndex === index;
        const trigger = entry.querySelector("button");
        const content = entry.querySelector(".sc-split-accordion__content");
        entry.dataset.active = String(selected);
        trigger.setAttribute("aria-selected", String(selected));
        trigger.setAttribute("aria-expanded", String(selected));
        trigger.tabIndex = selected ? 0 : -1;
        content.setAttribute("aria-hidden", String(!selected));
        content.inert = !selected;
      });
    }

    function applyFrame(widths, scrollLeft, labels) {
      currentWidths = [...widths];
      entries.forEach((entry, index) => {
        entry.style.width = Math.max(0, widths[index] || 0) + "px";
        const content = entry.querySelector(".sc-split-accordion__content");
        content.dataset.labelVisible = labels[index] ? "true" : "false";
      });
      const { stroke } = measure();
      track.style.width = (widths.reduce((sum, width) => sum + width, 0) + Math.max(0, widths.length - 1) * stroke) + "px";
      viewport.scrollLeft = scrollLeft;
    }

    function cancelAnimation() {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
    }

    function snap(index) {
      cancelAnimation();
      active = index;
      setSemantics(index);
      const frame = layoutForOpen(index);
      labelSet = new Set(frame.labels.flatMap((visible, itemIndex) => visible ? [itemIndex] : []));
      applyFrame(frame.widths, frame.scrollLeft, frame.labels);
    }

    function open(index) {
      if (!entries[index] || entries[index].querySelector("button").disabled) return;
      const previous = active;
      if (index === previous && frameId === null) return;
      if (reducedMotion || duration <= 0 || previous < 0) {
        snap(index);
        return;
      }
      cancelAnimation();
      const { face, stroke, inner } = measure();
      const count = entries.length;
      const panel = openPanelWidth(inner, count, face, stroke);
      const canonicalFrom = entries.map((_, itemIndex) => face + (itemIndex === previous ? panel : 0));
      const fromWidths = currentWidths.length === count ? currentWidths.map((width) => Math.max(face, width)) : canonicalFrom;
      const toWidths = entries.map((_, itemIndex) => face + (itemIndex === index ? panel : 0));
      const targetTrackWidth = toWidths.reduce((sum, width) => sum + width, 0) + Math.max(0, count - 1) * stroke;
      const plan = planTrain(fromWidths, toWidths, face, stroke, duration);
      const fromScroll = viewport.scrollLeft;
      const targetScroll = layoutForOpen(index).scrollLeft;
      const shown = new Set(labelSet);
      shown.add(previous);
      shown.add(index);
      labelSet = shown;
      active = index;
      setSemantics(index);
      const startAt = performance.now();

      const tick = (now) => {
        const elapsed = now - startAt;
        const widths = trainWidthsAt(plan, elapsed, duration, face, stroke, targetTrackWidth);
        const progress = easeTrain(Math.min(1, elapsed / plan.totalDuration));
        const scrollLeft = fromScroll + (targetScroll - fromScroll) * progress;
        const labels = widths.map((width, itemIndex) => shown.has(itemIndex) || width > face + stroke + .5);
        applyFrame(widths, scrollLeft, labels);
        if (elapsed < plan.totalDuration) frameId = requestAnimationFrame(tick);
        else {
          frameId = null;
          snap(index);
        }
      };
      frameId = requestAnimationFrame(tick);
    }

    entries.forEach((entry, index) => {
      const trigger = entry.querySelector("button");
      trigger.addEventListener("click", () => open(index));
      trigger.addEventListener("pointerenter", (event) => {
        if (!hover || event.pointerType !== "mouse" || index === active) return;
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(() => open(index), 70);
      });
      trigger.addEventListener("pointerleave", () => window.clearTimeout(hoverTimer));
    });

    root.addEventListener("keydown", (event) => {
      const current = entries.findIndex((entry) => entry.querySelector("button") === document.activeElement);
      if (current < 0) return;
      const available = entries.map((entry, index) => ({ entry, index })).filter(({ entry }) => !entry.querySelector("button").disabled);
      if (!available.length) return;
      const position = available.findIndex((entry) => entry.index === current);
      let target = position;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") target = (position + 1) % available.length;
      else if (event.key === "ArrowLeft" || event.key === "ArrowUp") target = (position - 1 + available.length) % available.length;
      else if (event.key === "Home") target = 0;
      else if (event.key === "End") target = available.length - 1;
      else return;
      event.preventDefault();
      open(available[target].index);
      entries[available[target].index].querySelector("button").focus();
    });

    let observer = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => { if (frameId === null) snap(active); });
      observer.observe(root);
    }
    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    motionPreference?.addEventListener?.("change", (event) => {
      reducedMotion = event.matches;
      root.dataset.reducedMotion = String(reducedMotion);
      if (reducedMotion) snap(active);
    });
    root.addEventListener("DOMNodeRemoved", () => { cancelAnimation(); observer?.disconnect(); window.clearTimeout(hoverTimer); }, { once: true });
    if (reducedMotion) root.dataset.reducedMotion = "true";
    if (active >= 0) snap(active);
  }

  const accordionSection = section("split-rail-accordion", "Modules / Split Rail Accordion", "VUE TUBE SOURCE · SECONDARY ICON RAILS · PRIMARY CONTENT PANELS", "Modules");
  const accordionDemo = document.createElement("div");
  accordionDemo.className = "sc-source-control-demo";
  accordionDemo.innerHTML = '<div class="sc-source-control-demo__label">CLICK TO EXPAND · KEYBOARD: ARROWS / HOME / END</div>' +
    '<div id="sc-split-accordion-click" class="sc-split-accordion sc-split-accordion--source" data-split-accordion-click></div>' +
    '<div class="sc-source-control-demo__label">HOVER VARIANT · MOUSE HOVER OPENS A SECTION</div>' +
    '<div id="sc-split-accordion-hover" class="sc-split-accordion sc-split-accordion--source" data-split-accordion-hover></div>';
  accordionSection.append(accordionDemo);
  const accordionItems = [
    { label: "OVERVIEW", icon: "panel-top", detail: "A compact view of the current workspace and its active state." },
    { label: "LIBRARY", icon: "layers", detail: "Browse reusable resources, components and saved references." },
    { label: "PROJECTS", icon: "folder-tree", detail: "Move between projects and the material they contain." },
    { label: "SETTINGS", icon: "settings", detail: "Configure the controls and workspace preferences." }
  ];
  makeAccordion(accordionSection.querySelector("[data-split-accordion-click]"), accordionItems, { label: "Split rail accordion" });
  makeAccordion(accordionSection.querySelector("[data-split-accordion-hover]"), accordionItems, { label: "Split rail accordion hover variant", hover: true });

  const checkboxSection = section("checkbox-card", "Switches & Toggles / Checkbox Card", "VUE TUBE SOURCE · STANDARD CARD · COMPACT X CHECKBOX", "Switches and Toggles");
  const checkboxDemo = document.createElement("div");
  checkboxDemo.className = "sc-source-control-demo sc-checkbox-card-demo";
  checkboxDemo.innerHTML =
    '<label class="sc-checkbox-card" data-vt-library-component="StudioCheckboxCard">' +
      '<input class="sc-checkbox-card__input" type="checkbox" checked aria-label="Check traffic sources">' +
      '<span class="sc-checkbox-card__box" aria-hidden="true"></span><span class="sc-checkbox-card__label">CHECK TRAFFIC SOURCES</span>' +
    '</label>' +
    '<label class="sc-checkbox-card" data-vt-library-component="StudioCheckboxCard">' +
      '<input class="sc-checkbox-card__input" type="checkbox" aria-label="Compare CTR by source, not only channel-wide">' +
      '<span class="sc-checkbox-card__box" aria-hidden="true"></span><span class="sc-checkbox-card__label">COMPARE CTR BY SOURCE, NOT ONLY CHANNEL-WIDE</span>' +
    '</label>';
  checkboxSection.append(checkboxDemo);
  const syncCheckboxCards = () => checkboxSection.querySelectorAll(".sc-checkbox-card").forEach((card) => {
    const input = card.querySelector("input");
    const update = () => {
      card.dataset.checked = String(input.checked);
      const tier = checkboxSection.dataset.size || "standard";
      input.dataset.size = lowerTier(tier);
      card.style.setProperty("--sc-checkbox-child-height", "var(--sc-" + input.dataset.size + "-height)");
      card.style.setProperty("--sc-checkbox-child-stroke", "var(--sc-" + input.dataset.size + "-stroke)");
      card.style.setProperty("--sc-checkbox-child-radius", "var(--sc-" + input.dataset.size + "-radius)");
    };
    if (!input.dataset.tierSyncBound) {
      input.addEventListener("change", update);
      input.dataset.tierSyncBound = "true";
    }
    update();
  });
  if (typeof MutationObserver !== "undefined") {
    const checkboxTierObserver = new MutationObserver(syncCheckboxCards);
    checkboxTierObserver.observe(checkboxSection, { attributes: true, attributeFilter: ["data-size"] });
  }

  const resourceSection = section("resource-split-button", "Buttons / Resource Split Button", "VUE TUBE SOURCE · SPLIT-LEFT ICON RAIL · TWO-LINE COPY · RIGHT-EDGE METADATA", "Buttons");
  const resourceDemo = document.createElement("div");
  resourceDemo.className = "sc-source-control-demo sc-resource-button-demo";
  resourceDemo.innerHTML =
    '<button class="sc-control sc-split-shell sc-button sc-split-control sc-resource-split-button" type="button" ' +
      'data-vt-studio-control="true" data-vt-studio-button="true" data-vt-studio-split="left" data-split="left" ' +
      'data-vt-library-component="StudioResourceSplitButton" aria-pressed="false" data-selected="false">' +
      '<span class="sc-rail" data-rail="start"><span class="sc-rail-glyph">' + icon("file-text") + '</span></span>' +
      '<span class="sc-resource-split-button__label" data-vt-studio-split-label>' +
        '<span class="sc-resource-split-button__copy">' +
          '<span class="sc-resource-split-button__category">MILITARY HISTORY <span class="sc-resource-badge sc-resource-badge--complete">COMPLETED</span></span>' +
          '<span class="sc-resource-split-button__title">THE GRAND ARMÉE</span>' +
        '</span>' +
        '<span class="sc-resource-split-button__badges"><span class="sc-resource-badge">8–10 MIN</span><span class="sc-resource-badge">ADVANCED</span></span>' +
      '</span>' +
    '</button>';
  resourceSection.append(resourceDemo);
  const resourceButton = resourceDemo.querySelector("button");
  resourceButton.addEventListener("click", () => {
    const selected = resourceButton.getAttribute("aria-pressed") !== "true";
    resourceButton.setAttribute("aria-pressed", String(selected));
    resourceButton.dataset.selected = String(selected);
    resourceButton.classList.toggle("is-active", selected);
  });
})();

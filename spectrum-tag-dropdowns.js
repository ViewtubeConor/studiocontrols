/**
 * Spectrum tag "add tags" dropdowns: designs 1 (Spectrum Rail), 3 (Tag Swatch Matrix)
 * and 4 (Spectrum Checklist). Built on the Legend multi-dropdown structure
 * (floating label, white trigger, count badge, chevron, white menu panel, checkbox rows)
 * and the StudioSpectrumTag port in spectrum-tags.js. Requires spectrum-tags.js to load first.
 * Geometry follows the global size tier tokens; the tags keep their own 16 / 20px exception.
 */
(() => {
  const ST = globalThis.StudioSpectrumTag;
  if (!ST || typeof document === "undefined") return;

  const LABELS = [...ST.SPECTRUM_DEMO_LABELS].sort((a, b) => a.localeCompare(b));
  const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
  const CHECK_X = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>';

  const MAX_FULL_TAGS = 3;
  const colorOf = (label) => ST.getAlphabeticalSpectrumColor(label);
  const colorStyle = (label) => `--vt-spectrum-tag-color: ${colorOf(label)}`;
  const staticTag = (label, size = "20px") => ST.createStudioSpectrumTag({ label, size });
  const squareMarkup = (label) => `<i class="sc-tagdd-sq" data-tagdd-sq="${label}" style="${colorStyle(label)}"></i>`;
  const clearButton = () => '<button type="button" class="sc-tagdd-clear" data-tagdd-clear>CLEAR ALL</button>';

  const DESIGNS = [
    {
      id: "spectrum-rail",
      title: "Spectrum Rail",
      className: "sc-tagdd--rail",
      menu: () => LABELS.map((label) => `
        <button type="button" class="sc-tagdd-row" role="checkbox" aria-checked="false" data-tag-option="${label}" style="${colorStyle(label)}">
          <span class="sc-tagdd-check">${CHECK_X}</span>
          ${staticTag(label)}
        </button>`).join("") + clearButton(),
    },
    {
      id: "tag-swatch-matrix",
      title: "Tag Swatch Matrix",
      className: "sc-tagdd--matrix",
      menu: () => `
        <div class="sc-tagdd-matrix">${LABELS.map((label) =>
          ST.createStudioSpectrumTag({ label, size: "20px", interactive: true, ariaLabel: `Toggle ${label} tag` })
            .replace(/^<button /, `<button data-tag-option="${label}" `)).join("")}</div>
        <div class="sc-tagdd-strip"><span class="sc-tagdd-strip-text" data-tagdd-summary>NONE SELECTED</span><span class="sc-tagdd-strip-bar" data-tagdd-bar></span></div>` + clearButton(),
      after: (root, selected) => {
        root.querySelector("[data-tagdd-summary]").textContent = selected.size ? `${selected.size} OF ${LABELS.length}` : "NONE SELECTED";
        root.querySelector("[data-tagdd-bar]").innerHTML = LABELS.filter((l) => selected.has(l))
          .map((l) => `<i style="${colorStyle(l)}"></i>`).join("");
      },
    },
    {
      id: "spectrum-checklist",
      title: "Spectrum Checklist",
      className: "sc-tagdd--checklist",
      menu: () => LABELS.map((label) => `
        <button type="button" class="sc-tagdd-row" role="checkbox" aria-checked="false" data-tag-option="${label}" style="${colorStyle(label)}">
          <span class="sc-tagdd-check">${CHECK_X}</span>
          <span class="sc-tagdd-name">${label}</span>
        </button>`).join("") + clearButton(),
    },
  ];

  function createDropdown(design, { collapsed = false, onSelectionChange = null } = {}) {
    const selected = new Set();
    const root = document.createElement("div");
    root.className = `sc-tagdd ${design.className}`;
    root.dataset.tagdd = design.id;
    root.innerHTML = `
      <span class="sc-tagdd-label">TAGS</span>
      <button type="button" class="sc-tagdd-trigger" aria-expanded="${String(!collapsed)}" aria-label="${design.title}">
        <span class="sc-tagdd-value" data-tagdd-value></span>
        <span class="sc-tagdd-chevron">${CHEVRON}</span>
      </button>
      <div class="sc-tagdd-menu" data-tagdd-menu ${collapsed ? "hidden" : ""}>${design.menu()}</div>`;

    const menu = root.querySelector("[data-tagdd-menu]");
    const trigger = root.querySelector(".sc-tagdd-trigger");

    const value = root.querySelector("[data-tagdd-value]");

    /* Trigger summary, always in alphabetical (spectrum) order and centered: up to MAX_FULL_TAGS full tags, then one tint
       square per remaining tag; fewer full tags are tried until it fits; then squares only; then the black count badge. */
    const renderValue = () => {
      if (!root.isConnected) return;
      const labels = LABELS.filter((label) => selected.has(label));
      const inner = trigger.clientHeight;
      const tagPx = inner >= 20 ? 20 : inner >= 16 ? 16 : 0;
      const squarePx = tagPx || Math.max(4, Math.floor(inner * 0.8));
      value.style.setProperty("--tagdd-sq", `${squarePx}px`);
      trigger.title = labels.join(", ");
      trigger.setAttribute("aria-label", labels.length ? `${design.title}: ${labels.length} selected, ${labels.join(", ")}` : design.title);
      if (!labels.length) { value.innerHTML = '<span class="sc-tagdd-placeholder">ADD TAGS</span>'; return; }
      const fits = () => value.scrollWidth <= value.clientWidth + 0.5;
      const squares = (list) => list.map(squareMarkup).join("");
      for (let full = tagPx ? Math.min(MAX_FULL_TAGS, labels.length) : 0; full >= 1; full -= 1) {
        value.innerHTML = labels.slice(0, full).map((label) => ST.createStudioSpectrumTag({ label, size: `${tagPx}px` })).join("") + squares(labels.slice(full));
        if (fits()) return;
      }
      value.innerHTML = squares(labels);
      if (fits()) return;
      value.innerHTML = `<span class="sc-tagdd-count">${labels.length}</span>`;
    };

    const sync = () => {
      root.querySelectorAll("[data-tag-option]").forEach((el) => {
        const on = selected.has(el.dataset.tagOption);
        el.setAttribute(el.hasAttribute("aria-pressed") ? "aria-pressed" : "aria-checked", String(on));
        if (el.hasAttribute("aria-pressed")) el.classList.toggle("is-selected", on);
        else el.querySelectorAll(".vt-studio-spectrum-tag").forEach((tag) => tag.classList.toggle("is-selected", on));
        el.classList.toggle("is-on", on);
      });
      renderValue();
      if (design.after) design.after(root, selected);
      if (onSelectionChange) onSelectionChange(selected);
    };

    trigger.addEventListener("click", () => {
      const open = trigger.getAttribute("aria-expanded") !== "true";
      trigger.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
    });
    root.addEventListener("click", (event) => {
      if (event.target.closest("[data-tagdd-clear]")) { selected.clear(); sync(); return; }
      const option = event.target.closest("[data-tag-option]");
      if (!option || !menu.contains(option)) return;
      const label = option.dataset.tagOption;
      if (selected.has(label)) selected.delete(label); else selected.add(label);
      sync();
    });
    root._selected = selected;
    root._refresh = renderValue;
    root._sync = sync;
    if (typeof ResizeObserver !== "undefined") new ResizeObserver(renderValue).observe(trigger);
    globalThis.document?.fonts?.ready?.then(renderValue);
    sync();
    return root;
  }

  const mountSpectrumTagDropdowns = (host = document.querySelector("#direct-primitives")) => {
    if (!host || host.querySelector('[data-primitive="StudioSpectrumTagDropdowns"]')) return null;
    const section = document.createElement("section");
    section.className = "sc-section sc-tagdd-family";
    section.dataset.primitive = "StudioSpectrumTagDropdowns";
    section.innerHTML = `
      <div class="sc-section-head">
        <h2>Spectrum tag dropdowns</h2>
        <p>StudioSpectrumTagRailDropdown · StudioSpectrumTagMatrixDropdown · StudioSpectrumTagChecklistDropdown</p>
      </div>
      <div class="sc-family-versions">MULTI-SELECT · TAP A SELECTED TAG AGAIN TO DESELECT · ALPHABETICAL = SPECTRUM ORDER</div>
      <div class="sc-tagdd-examples"></div>`;
    const list = section.querySelector(".sc-tagdd-examples");
    const dropdowns = [];
    DESIGNS.forEach((design) => {
      const specimen = document.createElement("div");
      specimen.className = "sc-tagdd-specimen";
      specimen.innerHTML = `<div class="sc-tagdd-specimen-label">${design.title}</div>`;
      const dropdown = createDropdown(design);
      specimen.append(dropdown);
      list.append(specimen);
      dropdowns.push(dropdown);
    });
    host.append(section);
    dropdowns.forEach((dropdown) => dropdown._refresh());
    return section;
  };


  function mountThumbnailTagMatrix() {
    const hosts = [...document.querySelectorAll("[data-thumbnail-tag-actions]")];
    hosts.forEach((host) => {
      if (host.dataset.thumbnailTagMatrixMounted === "true") return;
      const mountPoint = host.querySelector("[data-thumbnail-tag-matrix]");
      const applyButton = host.querySelector("[data-thumbnail-apply-tags]");
      const tagList = host.closest("[data-thumbnail-panel='tags']")?.querySelector("[data-thumbnail-asset-tags]");
      if (!mountPoint || !applyButton || !tagList) return;

      const matrixDesign = DESIGNS.find((design) => design.id === "tag-swatch-matrix");
      if (!matrixDesign) return;
      let dropdown = null;
      const attachedSelected = () => [...tagList.querySelectorAll("[data-thumbnail-tag][aria-pressed='true']")];
      const updateActionState = () => {
        const hasMatrixSelection = Boolean(dropdown?._selected?.size);
        const selectedAttached = attachedSelected();
        const removeMode = !hasMatrixSelection && selectedAttached.length > 0;
        const actionFace = applyButton.querySelector("[data-thumbnail-action-face]");
        const title = actionFace?.querySelector(".sc-text-title");
        const subtitle = actionFace?.querySelector(".sc-text-subtitle");
        if (title) title.textContent = removeMode ? "REMOVE" : "APPLY";
        if (subtitle) subtitle.textContent = "TAGS";
        if (actionFace) actionFace.dataset.textFormat = "two-line";
        applyButton.setAttribute("data-thumbnail-tag-remove", String(removeMode));
        applyButton.disabled = !hasMatrixSelection && !removeMode;
      };

      dropdown = createDropdown(matrixDesign, {
        collapsed: true,
        onSelectionChange: () => updateActionState(),
      });
      dropdown.classList.add("sc-tagdd--thumbnail");
      dropdown.setAttribute("data-thumbnail-tag-matrix-dropdown", "");
      mountPoint.append(dropdown);

      // Refresh after the app's delegated tag toggle on document has updated aria-pressed.
      tagList.addEventListener("click", (event) => {
        if (!event.target.closest("[data-thumbnail-tag]")) return;
        queueMicrotask(updateActionState);
      });

      applyButton.addEventListener("click", () => {
        const selected = dropdown._selected;
        if (selected?.size) {
          selected.forEach((label) => {
            let tag = [...tagList.querySelectorAll("[data-thumbnail-tag]")].find((item) => item.dataset.thumbnailTag === label);
            if (!tag) {
              const markup = ST.createStudioSpectrumTag({
                label,
                interactive: true,
                selected: false,
                className: "sc-thumbnail-spectrum-tag",
                ariaLabel: `Toggle ${label} tag`,
              }).replace("<button ", `<button data-thumbnail-tag="${label}" `);
              const template = document.createElement("template");
              template.innerHTML = markup.trim();
              tag = template.content.firstElementChild;
              tagList.append(tag);
            }
            tag.setAttribute("aria-pressed", "false");
            tag.classList.remove("is-selected");
          });
          const ordered = [...tagList.querySelectorAll("[data-thumbnail-tag]")]
            .sort((a, b) => a.dataset.thumbnailTag.localeCompare(b.dataset.thumbnailTag));
          ordered.forEach((tag) => tagList.append(tag));
          selected.clear();
          dropdown._sync();
        } else {
          attachedSelected().forEach((tag) => tag.remove());
          updateActionState();
        }
      });

      host.dataset.thumbnailTagMatrixMounted = "true";
      updateActionState();
    });
  }

  globalThis.StudioSpectrumTagDropdowns = Object.freeze({ DESIGNS, LABELS, mountSpectrumTagDropdowns });

  const mount = () => { mountSpectrumTagDropdowns(); mountThumbnailTagMatrix(); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount, { once: true });
  else mount();
})();

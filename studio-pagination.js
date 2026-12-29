(() => {
  "use strict";

  const ELLIPSIS = "…";
  const VALID_TIERS = Object.freeze(["micro","mini","compact","medium","standard","supreme","macro","titanic"]);

  function normalizePage(value, total) {
    const count = Number.isFinite(Number(total)) ? Math.max(0, Math.floor(Number(total))) : 0;
    if (!count) return 0;
    const requested = Number(value);
    const page = Number.isFinite(requested) ? Math.floor(requested) : 1;
    return Math.min(count, Math.max(1, page));
  }

  function pageItems(currentPage, totalPages) {
    const total = Number.isFinite(Number(totalPages)) ? Math.max(0, Math.floor(Number(totalPages))) : 0;
    if (!total) return [];
    const current = normalizePage(currentPage, total);
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    if (current <= 4) return [1, 2, 3, 4, ELLIPSIS, total];
    if (current >= total - 3) return [1, ELLIPSIS, total - 3, total - 2, total - 1, total];
    return [1, ELLIPSIS, current - 1, current, current + 1, ELLIPSIS, total];
  }

  function svg(direction, doubled = false) {
    if (doubled && globalThis.StudioRailElements?.doubleChevronSvg) {
      return globalThis.StudioRailElements.doubleChevronSvg(direction);
    }
    if (!doubled && globalThis.StudioRailElements?.chevronSvg) {
      return globalThis.StudioRailElements.chevronSvg(direction, "sc-pagination-glyph");
    }
    const paths = doubled
      ? (direction === "left" ? ["m18 18-6-6 6-6","M10 18 4 12l6-6"] : ["m6 18 6-6-6-6","M14 18l6-6-6-6"])
      : [direction === "left" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"];
    return '<svg class="sc-pagination-glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="var(--sc-rail-chevron-stroke)" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths.map(d => '<path d="' + d + '"/>').join("") + "</svg>";
  }

  function makeButton({ action, label, direction, doubled = false, disabled = false, page, onClick }) {
    let button;
    if (doubled && globalThis.StudioRailElements?.createDoubleChevronButton) {
      button = globalThis.StudioRailElements.createDoubleChevronButton({ direction, label, disabled, className: "sc-rail-element sc-rail-element--double-chevron sc-pagination__button sc-pagination__nav-button" });
    } else if (!doubled && globalThis.StudioRailElements?.createChevronRail) {
      const rail = globalThis.StudioRailElements.createChevronRail({
        side: "start", directions: [direction], railClass: "sc-pagination__rail",
        railLabel: label, labels: { [direction]: label }, disabled
      });
      button = rail.querySelector("button");
      button.className = "sc-pagination__button sc-pagination__nav-button";
      button.innerHTML = svg(direction, false);
    } else {
      button = document.createElement("button");
      button.type = "button";
      button.className = "sc-pagination__button sc-pagination__nav-button";
      button.innerHTML = svg(direction, doubled);
      button.disabled = disabled;
      button.setAttribute("aria-label", label);
    }
    button.type = "button";
    button.dataset.paginationAction = action;
    if (page !== undefined) button.dataset.page = String(page);
    button.disabled = Boolean(disabled);
    button.addEventListener("click", event => { if (!button.disabled) onClick(event); });
    bindHeldState(button);
    return button;
  }

  function bindHeldState(button) {
    button.addEventListener("pointerdown", event => {
      if (button.disabled || event.button !== 0) return;
      button.dataset.held = "true";
      try { button.setPointerCapture?.(event.pointerId); } catch {}
    });
    const clear = () => { delete button.dataset.held; };
    button.addEventListener("pointerup", clear);
    button.addEventListener("pointercancel", clear);
    button.addEventListener("lostpointercapture", clear);
    button.addEventListener("blur", clear);
  }

  function create({ totalPages = 1, currentPage = 1, onChange = () => {}, label = "Pagination", size } = {}) {
    let total = Number.isFinite(Number(totalPages)) ? Math.max(0, Math.floor(Number(totalPages))) : 0;
    let current = normalizePage(currentPage, total);
    const nav = document.createElement("nav");
    nav.className = "sc-pagination";
    nav.setAttribute("aria-label", label);
    nav.dataset.primitive = "StudioPagination";
    nav.dataset.pagination = "true";
    if (size && VALID_TIERS.includes(size)) nav.dataset.size = size;

    const group = document.createElement("div");
    group.className = "sc-pagination__group";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", "Page navigation");
    nav.append(group);

    function change(next, sourceButton) {
      const normalized = normalizePage(next, total);
      if (!normalized || normalized === current) return false;
      current = normalized;
      render();
      const currentButton = group.querySelector('[data-page="' + current + '"]');
      currentButton?.focus?.();
      const detail = { page: current, totalPages: total };
      nav.dispatchEvent(new CustomEvent("pagechange", { bubbles: true, detail }));
      onChange(detail, sourceButton || null);
      return true;
    }

    function render() {
      group.replaceChildren();
      const controls = [
        makeButton({ action: "first", label: "First page", direction: "left", doubled: true, disabled: !total || current <= 1, onClick: event => change(1, event.currentTarget) }),
        makeButton({ action: "previous", label: "Previous page", direction: "left", disabled: !total || current <= 1, onClick: event => change(current - 1, event.currentTarget) })
      ];
      controls.forEach(button => group.append(button));

      pageItems(current, total).forEach(item => {
        if (item === ELLIPSIS) {
          const separator = document.createElement("span");
          separator.className = "sc-pagination__ellipsis";
          separator.textContent = ELLIPSIS;
          separator.setAttribute("aria-hidden", "true");
          separator.dataset.paginationEllipsis = "true";
          group.append(separator);
          return;
        }
        const button = document.createElement("button");
        button.type = "button";
        button.className = "sc-pagination__button sc-pagination__page";
        button.dataset.paginationAction = "page";
        button.dataset.page = String(item);
        button.textContent = String(item);
        button.setAttribute("aria-label", "Page " + item);
        if (item === current) {
          button.setAttribute("aria-current", "page");
          button.disabled = false;
        }
        button.addEventListener("click", () => change(item, button));
        group.append(button);
      });

      group.append(
        makeButton({ action: "next", label: "Next page", direction: "right", disabled: !total || current >= total, onClick: event => change(current + 1, event.currentTarget) }),
        makeButton({ action: "last", label: "Last page", direction: "right", doubled: true, disabled: !total || current >= total, onClick: event => change(total, event.currentTarget) })
      );
      nav.dataset.currentPage = String(current);
      nav.dataset.totalPages = String(total);
      nav.dataset.empty = String(total === 0);
    }

    nav.setPage = next => change(next, null);
    nav.setTotalPages = next => {
      total = Number.isFinite(Number(next)) ? Math.max(0, Math.floor(Number(next))) : 0;
      const prior = current;
      current = normalizePage(current, total);
      render();
      if (current !== prior && current > 0) {
        const detail = { page: current, totalPages: total };
        nav.dispatchEvent(new CustomEvent("pagechange", { bubbles: true, detail }));
        onChange(detail, null);
      }
      return current;
    };
    nav.getPage = () => current;
    nav.getTotalPages = () => total;
    nav.render = render;
    render();
    return nav;
  }

  function mountGallery() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive="StudioPagination"]')) return;
    const section = document.createElement("section");
    section.className = "sc-section sc-pagination-specimen";
    section.dataset.primitive = "StudioPagination";
    section.dataset.primitiveFamily = "pagination";
    section.innerHTML = '<div class="sc-section-head"><h2>Pagination Button Group</h2><p>SEGMENTED NAVIGATION COMPOSITION · GLOBAL TIERS</p></div><div class="sc-pagination-gallery"></div>';
    const gallery = section.querySelector(".sc-pagination-gallery");
    const examples = [
      { title: "Beginning · 1 of 99", page: 1, total: 99 },
      { title: "Middle · 50 of 99", page: 50, total: 99 },
      { title: "End · 99 of 99", page: 99, total: 99 },
      { title: "Compact · 3 of 5", page: 3, total: 5 }
    ];
    examples.forEach(example => {
      const specimen = document.createElement("div");
      specimen.className = "sc-pagination-specimen__row";
      const title = document.createElement("p");
      title.className = "sc-pagination-specimen__label";
      title.textContent = example.title;
      const stage = document.createElement("div");
      stage.className = "sc-pagination-specimen__stage";
      stage.append(create({ currentPage: example.page, totalPages: example.total }));
      specimen.append(title, stage);
      gallery.append(specimen);
    });
    host.append(section);
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountGallery, { once: true });
    else mountGallery();
  }

  globalThis.StudioPagination = Object.freeze({ create, pageItems, normalizePage });
})();
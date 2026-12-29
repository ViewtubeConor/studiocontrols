(() => {
  "use strict";

  const normalize = (currentPage, totalPages) => {
    const total = Math.max(0, Math.floor(Number(totalPages) || 0));
    const current = total ? Math.min(total, Math.max(1, Math.floor(Number(currentPage) || 1))) : 0;
    return { current, total };
  };

  function getPageItems(currentPage, totalPages) {
    const { current, total } = normalize(currentPage, totalPages);
    if (!total) return [];
    if (total <= 7) return Array.from({ length: total }, (_, index) => index + 1);
    if (current <= 3) return [1, 2, 3, 4, "ellipsis", total];
    if (current >= total - 2) return [1, "ellipsis", total - 3, total - 2, total - 1, total];
    return [1, "ellipsis", current - 1, current, current + 1, "ellipsis", total];
  }

  const ICONS = {
    first: '<path d="M18 6 12 12l6 6M11 6 5 12l6 6"/>',
    previous: '<path d="m15 18-6-6 6-6"/>',
    next: '<path d="m9 18 6-6-6-6"/>',
    last: '<path d="m6 6 6 6-6 6m7-12 6 6-6 6"/>'
  };
  const icon = action => `<svg class="sc-pagination-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[action]}</svg>`;

  function createPaginationMarkup({ currentPage = 1, totalPages = 1, id = "studio-pagination", disabled = false } = {}) {
    const { current, total } = normalize(currentPage, totalPages);
    if (!total) return `<div class="sc-pagination-empty" role="status">NO PAGES</div>`;
    const isDisabled = actionDisabled => disabled || actionDisabled;
    const nav = (action, label, glyph) => `<button class="sc-pagination-button sc-pagination-nav" type="button" data-page-action="${action}" aria-label="${label}" title="${label}"${isDisabled(action === "first" || action === "previous" ? current === 1 : current === total) ? " disabled" : ""}>${glyph}</button>`;
    const pages = getPageItems(current, total).map(item => {
      if (item === "ellipsis") return '<span class="sc-pagination-ellipsis" data-pagination-ellipsis aria-hidden="true">…</span>';
      const selected = item === current;
      return `<button class="sc-pagination-button sc-pagination-number" type="button" data-page-number="${item}" data-current="${selected}" aria-label="Page ${item}"${selected ? ' aria-current="page" aria-pressed="true"' : ' aria-pressed="false"'}${disabled ? " disabled" : ""}>${item}</button>`;
    }).join("");
    return `<div class="sc-pagination-scroll"><nav id="${id}" class="sc-pagination-group sc-control sc-split-shell" data-primitive="StudioPagination" data-vt-studio-control="true" data-vt-studio-control-family="pagination" data-size="standard" data-current-page="${current}" data-total-pages="${total}" role="group" aria-label="Pagination">${nav("first", "First page", icon("first"))}${nav("previous", "Previous page", icon("previous"))}${pages}${nav("next", "Next page", icon("next"))}${nav("last", "Last page", icon("last"))}</nav></div>`;
  }

  function setPage(group, requestedPage) {
    if (!group || group.dataset.disabled === "true") return;
    const { current, total } = normalize(requestedPage, group.dataset.totalPages);
    if (!total || current === Number(group.dataset.currentPage)) return;
    group.outerHTML = createPaginationMarkup({
      currentPage: current,
      totalPages: total,
      id: group.id,
      disabled: group.dataset.disabled === "true"
    });
    const replacement = document.getElementById(group.id);
    replacement?.dispatchEvent(new CustomEvent("studio-page-change", {
      bubbles: true,
      detail: { page: current, totalPages: total }
    }));
  }

  const api = Object.freeze({ getPageItems, createPaginationMarkup, setPage });
  globalThis.StudioPagination = api;

  const host = document.querySelector("#direct-primitives");
  if (!host || host.querySelector('[data-primitive="StudioPagination"]')) return;
  const section = document.createElement("section");
  section.className = "sc-section";
  section.dataset.primitive = "StudioPagination";
  section.innerHTML = `
    <div class="sc-section-head">
      <h2>07 / Pagination button group</h2>
      <p>StudioPagination · first / previous / numbered pages / next / last</p>
    </div>
    <div class="sc-family-versions">SQUARE NAVIGATION · DYNAMIC PAGE WINDOW · NON-SELECTABLE ELLIPSES · KEYBOARD ACCESSIBLE</div>
    <div class="sc-pagination-demo" data-pagination-demo>
      ${createPaginationMarkup({ currentPage: 50, totalPages: 99, id: "studio-pagination-demo" })}
      <div class="sc-pagination-status" aria-live="polite">PAGE 50 OF 99</div>
    </div>`;
  host.append(section);

  section.addEventListener("click", event => {
    const button = event.target.closest("button[data-page-action], button[data-page-number]");
    if (!button || button.disabled) return;
    const group = button.closest(".sc-pagination-group");
    if (!group) return;
    const current = Number(group.dataset.currentPage);
    const total = Number(group.dataset.totalPages);
    const action = button.dataset.pageAction;
    const target = button.dataset.pageNumber ? Number(button.dataset.pageNumber)
      : action === "first" ? 1
      : action === "previous" ? current - 1
      : action === "next" ? current + 1
      : total;
    const { current: next } = normalize(target, total);
    const markup = createPaginationMarkup({ currentPage: next, totalPages: total, id: group.id });
    group.outerHTML = markup;
    section.querySelector(".sc-pagination-status").textContent = `PAGE ${next} OF ${total}`;
    section.querySelector(".sc-pagination-group [aria-current='page']")?.focus();
    section.dispatchEvent(new CustomEvent("studio-page-change", {
      bubbles: true,
      detail: { page: next, totalPages: total }
    }));
  });
})();

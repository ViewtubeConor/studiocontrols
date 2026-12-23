/**
 * StudioPlaylistDropdown — Legend Multi Dropdown foundation with inline playlist creation.
 * Standalone, data-driven primitive. No YouTube API connection is implied.
 */
(() => {
  "use strict";

  const CHEVRON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="m6 9 6 6 6-6"/></svg>';
  const CHECK = '<svg viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="m2 6 2.5 2.5L10 3"/></svg>';
  let nextId = 1;

  const normalise = (value) => String(value ?? "").trim();
  const escapeHTML = (value) => String(value ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/\x27/g, "&#39;");
  const makeId = () => `playlist-${nextId++}`;

  function createPlaylistDropdown({
    label = "PLAYLISTS",
    playlists = [],
    selectedValues = [],
    placeholder = "SELECT PLAYLISTS",
    createPlaceholder = "NEW PLAYLIST NAME",
    searchPlaceholder = "SEARCH PLAYLISTS",
    onSelectionChange = null,
    onCreate = null,
    allowSelectAll = true,
    collapsed = true,
  } = {}) {
    const root = document.createElement("div");
    root.className = "sc-dropdown sc-legend-multi sc-playlist";
    root.dataset.open = String(!collapsed);
    root.dataset.playlistDropdown = "";
    let items = playlists.map((item) => ({ id: String(item.id ?? makeId()), title: normalise(item.title ?? item.name) })).filter((item) => item.title);
    const selected = new Set((Array.isArray(selectedValues) ? selectedValues : []).map(String));
    let activeIndex = -1;
    let creating = false;

    root.innerHTML = `
      <span class="sc-playlist-label">${escapeHTML(label)}</span>
      <button class="sc-playlist-trigger" type="button" aria-haspopup="listbox" aria-expanded="${String(!collapsed)}">
        <span class="sc-playlist-summary" data-playlist-summary>${placeholder}</span>
        <span class="sc-legend-count-badge sc-playlist-count" data-playlist-count hidden></span>
        <span class="sc-playlist-chevron">${CHEVRON}</span>
      </button>
      <div class="sc-playlist-menu" data-playlist-menu ${collapsed ? "hidden" : ""}>
        <form class="sc-playlist-create" data-playlist-create-row novalidate>
          <input class="sc-playlist-input" data-playlist-name type="text" maxlength="150" autocomplete="off" aria-label="New playlist name" placeholder="${escapeHTML(createPlaceholder)}">
          <button class="sc-playlist-create-button" data-playlist-create type="submit">CREATE</button>
        </form>
        <div class="sc-playlist-search-row">
          <input class="sc-playlist-search" data-playlist-search type="search" autocomplete="off" aria-label="Search playlists" placeholder="${escapeHTML(searchPlaceholder)}">
        </div>
        <div class="sc-legend-options sc-playlist-options" data-playlist-options role="listbox" aria-multiselectable="true" aria-label="Available playlists" tabindex="0"></div>
        <div class="sc-playlist-empty" data-playlist-empty hidden></div>
        <div class="sc-playlist-actions">
          ${allowSelectAll ? '<button type="button" data-playlist-select-visible>SELECT VISIBLE</button>' : ""}
          <button type="button" data-playlist-clear>CLEAR SELECTION</button>
        </div>
        <div class="sc-playlist-status" data-playlist-status aria-live="polite"></div>
      </div>`;

    const trigger = root.querySelector(".sc-playlist-trigger");
    const menu = root.querySelector("[data-playlist-menu]");
    const input = root.querySelector("[data-playlist-name]");
    const search = root.querySelector("[data-playlist-search]");
    const optionsHost = root.querySelector("[data-playlist-options]");
    const empty = root.querySelector("[data-playlist-empty]");
    const status = root.querySelector("[data-playlist-status]");
    const createButton = root.querySelector("[data-playlist-create]");
    const summary = root.querySelector("[data-playlist-summary]");
    const count = root.querySelector("[data-playlist-count]");

    const filteredItems = () => {
      const query = search.value.trim().toLocaleLowerCase();
      return items.filter((item) => item.title.toLocaleLowerCase().includes(query));
    };
    const selectedItems = () => items.filter((item) => selected.has(item.id));

    function renderSummary() {
      const chosen = selectedItems();
      summary.textContent = chosen.length ? chosen.slice(0, 2).map((item) => item.title).join(" · ") : placeholder;
      summary.title = chosen.map((item) => item.title).join(", ");
      count.hidden = chosen.length < 2;
      count.textContent = chosen.length > 2 ? `+${chosen.length - 2}` : String(chosen.length);
      trigger.setAttribute("aria-label", chosen.length ? `${label}: ${chosen.length} selected` : label);
    }

    function renderOptions() {
      const visible = filteredItems();
      optionsHost.replaceChildren();
      visible.forEach((item, index) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "sc-option sc-legend-option sc-playlist-option";
        row.dataset.playlistId = item.id;
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(selected.has(item.id)));
        row.dataset.active = String(index === activeIndex);
        const check = document.createElement("span");
        check.className = "sc-legend-checkbox sc-playlist-check";
        check.innerHTML = CHECK;
        const title = document.createElement("span");
        title.className = "sc-playlist-option-title";
        title.textContent = item.title;
        row.append(check, title);
        optionsHost.append(row);
      });
      empty.hidden = visible.length > 0;
      empty.textContent = items.length ? "No matching playlists" : "No playlists found";
      if (activeIndex >= visible.length) activeIndex = visible.length - 1;
      status.textContent = `${selected.size} SELECTED · ${visible.length} SHOWN`;
    }

    function sync() {
      renderOptions();
      renderSummary();
      if (typeof onSelectionChange === "function") onSelectionChange([...selected]);
    }

    function openMenu() {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    }
    function closeMenu(restoreFocus = false) {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      activeIndex = -1;
      if (restoreFocus) trigger.focus();
    }
    function setSelected(values, notify = true) {
      selected.clear();
      values.map(String).forEach((id) => { if (items.some((item) => item.id === id)) selected.add(id); });
      if (notify) sync();
      else { renderOptions(); renderSummary(); }
    }
    function getSelected() { return [...selected]; }
    function setPlaylists(next) {
      items = next.map((item) => ({ id: String(item.id ?? makeId()), title: normalise(item.title ?? item.name) })).filter((item) => item.title);
      for (const id of selected) if (!items.some((item) => item.id === id)) selected.delete(id);
      sync();
    }

    async function createPlaylist() {
      if (creating) return;
      const title = normalise(input.value);
      if (!title) { status.textContent = "ENTER A PLAYLIST NAME"; input.focus(); return; }
      if (items.some((item) => item.title.toLocaleLowerCase() === title.toLocaleLowerCase())) {
        status.textContent = "A PLAYLIST WITH THAT NAME ALREADY EXISTS";
        input.focus();
        return;
      }
      creating = true;
      createButton.disabled = true;
      createButton.textContent = "ADDING…";
      status.textContent = "CREATING PLAYLIST";
      try {
        const proposed = { id: makeId(), title };
        const result = typeof onCreate === "function" ? await onCreate(proposed) : proposed;
        if (result === false || result == null) {
          status.textContent = "PLAYLIST WAS NOT CREATED";
          return;
        }
        const created = { id: String(result.id ?? proposed.id), title: normalise(result.title ?? result.name ?? title) };
        const duplicate = items.find((item) => item.title.toLocaleLowerCase() === created.title.toLocaleLowerCase());
        if (duplicate) {
          selected.add(duplicate.id);
        } else {
          items.push(created);
          selected.add(created.id);
        }
        input.value = "";
        search.value = "";
        activeIndex = -1;
        sync();
        status.textContent = `CREATED AND SELECTED: ${created.title.toLocaleUpperCase()}`;
        input.focus();
      } catch (error) {
        status.textContent = error?.message ? String(error.message) : "COULD NOT CREATE PLAYLIST";
      } finally {
        creating = false;
        createButton.disabled = false;
        createButton.textContent = "CREATE";
      }
    }

    trigger.addEventListener("click", () => {
      if (menu.hidden) { openMenu(); search.focus(); }
      else closeMenu();
    });
    root.querySelector("[data-playlist-create-row]").addEventListener("submit", (event) => {
      event.preventDefault();
      void createPlaylist();
    });
    search.addEventListener("input", () => { activeIndex = -1; renderOptions(); });\n    search.addEventListener("keydown", (event) => {\n      if (event.key === "ArrowDown" && filteredItems().length) { event.preventDefault(); activeIndex = 0; renderOptions(); optionsHost.querySelector("[data-playlist-id]")?.focus(); }\n      else if (event.key === "Escape") { event.preventDefault(); closeMenu(true); }\n    });
    optionsHost.addEventListener("click", (event) => {
      const row = event.target.closest("[data-playlist-id]");
      if (!row) return;
      const id = row.dataset.playlistId;
      if (selected.has(id)) selected.delete(id); else selected.add(id);
      activeIndex = filteredItems().findIndex((item) => item.id === id);
      sync();
    });
    root.querySelector("[data-playlist-clear]").addEventListener("click", () => {
      selected.clear(); sync(); status.textContent = "SELECTION CLEARED";
    });
    root.querySelector("[data-playlist-select-visible]")?.addEventListener("click", () => {
      filteredItems().forEach((item) => selected.add(item.id));
      sync(); status.textContent = "ALL VISIBLE PLAYLISTS SELECTED";
    });

    optionsHost.addEventListener("keydown", (event) => {
      const visible = filteredItems();
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        if (!visible.length) return;
        if (event.key === "Home") activeIndex = 0;
        else if (event.key === "End") activeIndex = visible.length - 1;
        else activeIndex = Math.max(0, Math.min(visible.length - 1, activeIndex + (event.key === "ArrowDown" ? 1 : -1)));
        renderOptions();
        optionsHost.querySelectorAll("[data-playlist-id]")[activeIndex]?.focus();
      } else if (event.key === "Escape") {
        event.preventDefault(); closeMenu(true);
      } else if (event.key === "Enter" || event.key === " ") {
        const row = event.target.closest("[data-playlist-id]");
        if (row) { event.preventDefault(); row.click(); }
      }
    });
    root.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) { event.preventDefault(); closeMenu(true); }
    });
    const onDocumentPointerDown = (event) => {
      if (!root.contains(event.target) && !menu.hidden) closeMenu();
    };
    document.addEventListener("pointerdown", onDocumentPointerDown);

    root.setSelected = setSelected;
    root.getSelected = getSelected;
    root.setPlaylists = setPlaylists;
    root.destroy = () => {
      closeMenu();
      document.removeEventListener("pointerdown", onDocumentPointerDown);
      root.replaceChildren();
    };
    sync();
    return root;
  }

  globalThis.StudioPlaylistDropdown = Object.freeze({ create: createPlaylistDropdown });

  function mountPlaylistDropdown() {
    const host = document.querySelector('[data-primitive="StudioDropdown"] .sc-family-container');
    if (!host || host.querySelector("[data-playlist-dropdown-stage]")) return;
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-playlist-stage";
    stage.dataset.playlistDropdownStage = "";
    const specimen = createPlaylistDropdown({
      label: "PLAYLISTS",
      playlists: [
        { id: "history", title: "History" },
        { id: "napoleonic", title: "Napoleonic History" },
        { id: "spline", title: "Spline Tutorials" },
        { id: "motion-design", title: "Motion Design" },
      ],
    });
    stage.append(specimen);
    host.append(stage);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPlaylistDropdown, { once: true });
  else mountPlaylistDropdown();
})()    root.innerHTML = \`
      <div class="sc-legend-anchor">
        <span class="sc-legend-label sc-playlist-label">\${escapeHTML(label)}</span>
        <button class="sc-control sc-split-shell sc-split-control sc-dropdown-trigger sc-legend-trigger sc-playlist-trigger" type="button" aria-haspopup="listbox" aria-expanded="\${String(!collapsed)}">
          <span class="sc-playlist-summary" data-playlist-summary>\${escapeHTML(placeholder)}</span>
          <span class="sc-legend-count-badge sc-playlist-count" data-playlist-count hidden></span>
          <span class="sc-playlist-chevron">\${CHEVRON}</span>
        </button>
      </div>
      <div class="sc-menu sc-legend-menu sc-playlist-menu" data-playlist-menu \${collapsed ? "hidden" : ""}>
        <form class="sc-playlist-create" data-playlist-create-row novalidate>
          <input class="sc-playlist-input" data-playlist-name type="text" maxlength="150" autocomplete="off" aria-label="New playlist name" placeholder="\${escapeHTML(createPlaceholder)}">
          <button class="sc-playlist-create-button" data-playlist-create type="submit">CREATE</button>
        </form>
        <div class="sc-playlist-search-row">
          <input class="sc-playlist-search" data-playlist-search type="search" autocomplete="off" aria-label="Search playlists" placeholder="\${escapeHTML(searchPlaceholder)}">
        </div>
        <div class="sc-legend-options sc-playlist-options" data-playlist-options role="listbox" aria-multiselectable="true" aria-label="\${escapeHTML(label)}" tabindex="0"></div>
        <div class="sc-playlist-empty" data-playlist-empty hidden></div>
        <div class="sc-playlist-actions">
          \${allowSelectAll ? '<button type="button" data-playlist-select-visible>SELECT VISIBLE</button>' : ""}
          <button type="button" data-playlist-clear>CLEAR SELECTION</button>
        </div>
        <div class="sc-playlist-status" data-playlist-status aria-live="polite"></div>
      </div>\`;

    const trigger = root.querySelector(".sc-playlist-trigger");
    const menu = root.querySelector("[data-playlist-menu]");
    const input = root.querySelector("[data-playlist-name]");
    const search = root.querySelector("[data-playlist-search]");
    const optionsHost = root.querySelector("[data-playlist-options]");
    const empty = root.querySelector("[data-playlist-empty]");
    const status = root.querySelector("[data-playlist-status]");
    const createButton = root.querySelector("[data-playlist-create]");
    const summary = root.querySelector("[data-playlist-summary]");
    const count = root.querySelector("[data-playlist-count]");

    const filteredItems = () => {
      const query = search.value.trim().toLocaleLowerCase();
      return items.filter((item) => item.title.toLocaleLowerCase().includes(query));
    };
    const selectedItems = () => items.filter((item) => selected.has(item.id));

    function renderSummary() {
      const chosen = selectedItems();
      summary.textContent = chosen.length ? chosen.slice(0, 2).map((item) => item.title).join(" · ") : placeholder;
      summary.title = chosen.map((item) => item.title).join(", ");
      count.hidden = chosen.length < 2;
      count.textContent = chosen.length > 2 ? `+${chosen.length - 2}` : String(chosen.length);
      trigger.setAttribute("aria-label", chosen.length ? `${label}: ${chosen.length} selected` : label);
    }

    function renderOptions() {
      const visible = filteredItems();
      optionsHost.replaceChildren();
      visible.forEach((item, index) => {
        const row = document.createElement("button");
        row.type = "button";
        row.className = "sc-option sc-legend-option sc-playlist-option";
        row.dataset.playlistId = item.id;
        row.setAttribute("role", "option");
        row.setAttribute("aria-selected", String(selected.has(item.id)));
        row.dataset.active = String(index === activeIndex);
        const check = document.createElement("span");
        check.className = "sc-legend-checkbox sc-playlist-check";
        check.innerHTML = CHECK;
        const title = document.createElement("span");
        title.className = "sc-playlist-option-title";
        title.textContent = item.title;
        row.append(check, title);
        optionsHost.append(row);
      });
      empty.hidden = visible.length > 0;
      empty.textContent = items.length ? "No matching playlists" : "No playlists found";
      if (activeIndex >= visible.length) activeIndex = visible.length - 1;
      status.textContent = `${selected.size} SELECTED · ${visible.length} SHOWN`;
    }

    function sync() {
      renderOptions();
      renderSummary();
      if (typeof onSelectionChange === "function") onSelectionChange([...selected]);
    }

    function openMenu() {
      menu.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
    }
    function closeMenu(restoreFocus = false) {
      menu.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      activeIndex = -1;
      if (restoreFocus) trigger.focus();
    }
    function setSelected(values, notify = true) {
      selected.clear();
      values.map(String).forEach((id) => { if (items.some((item) => item.id === id)) selected.add(id); });
      if (notify) sync();
      else { renderOptions(); renderSummary(); }
    }
    function getSelected() { return [...selected]; }
    function setPlaylists(next) {
      items = next.map((item) => ({ id: String(item.id ?? makeId()), title: normalise(item.title ?? item.name) })).filter((item) => item.title);
      for (const id of selected) if (!items.some((item) => item.id === id)) selected.delete(id);
      sync();
    }

    async function createPlaylist() {
      if (creating) return;
      const title = normalise(input.value);
      if (!title) { status.textContent = "ENTER A PLAYLIST NAME"; input.focus(); return; }
      if (items.some((item) => item.title.toLocaleLowerCase() === title.toLocaleLowerCase())) {
        status.textContent = "A PLAYLIST WITH THAT NAME ALREADY EXISTS";
        input.focus();
        return;
      }
      creating = true;
      createButton.disabled = true;
      createButton.textContent = "ADDING…";
      status.textContent = "CREATING PLAYLIST";
      try {
        const proposed = { id: makeId(), title };
        const result = typeof onCreate === "function" ? await onCreate(proposed) : proposed;
        if (result === false || result == null) {
          status.textContent = "PLAYLIST WAS NOT CREATED";
          return;
        }
        const created = { id: String(result.id ?? proposed.id), title: normalise(result.title ?? result.name ?? title) };
        const duplicate = items.find((item) => item.title.toLocaleLowerCase() === created.title.toLocaleLowerCase());
        if (duplicate) {
          selected.add(duplicate.id);
        } else {
          items.push(created);
          selected.add(created.id);
        }
        input.value = "";
        search.value = "";
        activeIndex = -1;
        sync();
        status.textContent = `CREATED AND SELECTED: ${created.title.toLocaleUpperCase()}`;
        input.focus();
      } catch (error) {
        status.textContent = error?.message ? String(error.message) : "COULD NOT CREATE PLAYLIST";
      } finally {
        creating = false;
        createButton.disabled = false;
        createButton.textContent = "CREATE";
      }
    }

    trigger.addEventListener("click", () => {
      if (menu.hidden) { openMenu(); search.focus(); }
      else closeMenu();
    });
    root.querySelector("[data-playlist-create-row]").addEventListener("submit", (event) => {
      event.preventDefault();
      void createPlaylist();
    });
    search.addEventListener("input", () => { activeIndex = -1; renderOptions(); });\n    search.addEventListener("keydown", (event) => {\n      if (event.key === "ArrowDown" && filteredItems().length) { event.preventDefault(); activeIndex = 0; renderOptions(); optionsHost.querySelector("[data-playlist-id]")?.focus(); }\n      else if (event.key === "Escape") { event.preventDefault(); closeMenu(true); }\n    });
    optionsHost.addEventListener("click", (event) => {
      const row = event.target.closest("[data-playlist-id]");
      if (!row) return;
      const id = row.dataset.playlistId;
      if (selected.has(id)) selected.delete(id); else selected.add(id);
      activeIndex = filteredItems().findIndex((item) => item.id === id);
      sync();
    });
    root.querySelector("[data-playlist-clear]").addEventListener("click", () => {
      selected.clear(); sync(); status.textContent = "SELECTION CLEARED";
    });
    root.querySelector("[data-playlist-select-visible]")?.addEventListener("click", () => {
      filteredItems().forEach((item) => selected.add(item.id));
      sync(); status.textContent = "ALL VISIBLE PLAYLISTS SELECTED";
    });

    optionsHost.addEventListener("keydown", (event) => {
      const visible = filteredItems();
      if (["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        if (!visible.length) return;
        if (event.key === "Home") activeIndex = 0;
        else if (event.key === "End") activeIndex = visible.length - 1;
        else activeIndex = Math.max(0, Math.min(visible.length - 1, activeIndex + (event.key === "ArrowDown" ? 1 : -1)));
        renderOptions();
        optionsHost.querySelectorAll("[data-playlist-id]")[activeIndex]?.focus();
      } else if (event.key === "Escape") {
        event.preventDefault(); closeMenu(true);
      } else if (event.key === "Enter" || event.key === " ") {
        const row = event.target.closest("[data-playlist-id]");
        if (row) { event.preventDefault(); row.click(); }
      }
    });
    root.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) { event.preventDefault(); closeMenu(true); }
    });
    const onDocumentPointerDown = (event) => {
      if (!root.contains(event.target) && !menu.hidden) closeMenu();
    };
    document.addEventListener("pointerdown", onDocumentPointerDown);

    root.setSelected = setSelected;
    root.getSelected = getSelected;
    root.setPlaylists = setPlaylists;
    root.destroy = () => {
      closeMenu();
      document.removeEventListener("pointerdown", onDocumentPointerDown);
      root.replaceChildren();
    };
    sync();
    return root;
  }

  globalThis.StudioPlaylistDropdown = Object.freeze({ create: createPlaylistDropdown });

  function mountPlaylistDropdown() {
    const host = document.querySelector('[data-primitive="StudioDropdown"] .sc-family-container');
    if (!host || host.querySelector("[data-playlist-dropdown-stage]")) return;
    const stage = document.createElement("div");
    stage.className = "sc-stage sc-playlist-stage";
    stage.dataset.playlistDropdownStage = "";
    const specimen = createPlaylistDropdown({
      label: "PLAYLISTS",
      playlists: [
        { id: "history", title: "History" },
        { id: "napoleonic", title: "Napoleonic History" },
        { id: "spline", title: "Spline Tutorials" },
        { id: "motion-design", title: "Motion Design" },
      ],
    });
    stage.append(specimen);
    host.append(stage);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPlaylistDropdown, { once: true });
  else mountPlaylistDropdown();
})();
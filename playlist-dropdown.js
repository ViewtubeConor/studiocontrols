/**
 * StudioPlaylistDropdown — playlist data and creation on the shared Legend Multi runtime.
 *
 * The shared StudioLegendMulti module owns the trigger, menu, selection, badge,
 * keyboard and ARIA contract. This file only supplies playlist data, the create
 * form, the search field and the playlist-specific actions and status line.
 * Standalone, data-driven primitive. No YouTube API connection is implied.
 */
(() => {
  "use strict";

  let nextId = 1;
  let nextFieldId = 1;

  const normalise = (value) => String(value ?? "").trim();
  const escapeHTML = (value) => String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
  const makeId = () => `playlist-${nextId++}`;
  const toPlaylist = (item) => ({
    value: String(item?.value ?? item?.id ?? makeId()),
    label: normalise(item?.label ?? item?.title ?? item?.name)
  });

  function createPlaylistDropdown({
    label = "PLAYLISTS",
    playlists = [],
    selectedValues = [],
    placeholder = "SELECT PLAYLISTS",
    createPlaceholder = "NEW PLAYLIST",
    searchPlaceholder = "SEARCH",
    onSelectionChange = null,
    onCreate = null,
    allowSelectAll = true,
    collapsed = true,
  } = {}) {
    const items = (Array.isArray(playlists) ? playlists : []).map(toPlaylist).filter((item) => item.label);
    let creating = false;

    // Shared Studio Controls field primitives, composed exactly as the video catalog does:
    // the name field is one Studio text input, the search field is the fixed double-split
    // search shell with the clear rail on the left and the magnifier rail on the right.
    const nameField = inputField(`playlist-name-${nextFieldId++}`, "simple", "none")
      .replace('value="STUDIO UI"', 'value=""')
      .replace('placeholder=" "', `placeholder="${escapeHTML(createPlaceholder)}" autocomplete="off" maxlength="150" data-playlist-name`)
      .replace('aria-label="STUDIO UI"', 'aria-label="New playlist name"');
    const searchField = inputField(`playlist-search-${nextFieldId++}`, "simple", "double")
      .replace(rail("search", "start"), `<button class="sc-rail sc-split-rail" type="button" data-rail="start" data-playlist-search-clear aria-label="Clear search">${icon("x")}</button>`)
      .replace(rail("scan-search", "end"), `<button class="sc-rail sc-split-rail" type="button" data-rail="end" data-playlist-search-go aria-label="Search playlists">${icon("search")}</button>`)
      .replace('value="STUDIO UI"', 'value=""')
      .replace('placeholder=" "', `placeholder="${escapeHTML(searchPlaceholder)}" autocomplete="off" data-playlist-search`)
      .replace('aria-label="STUDIO UI"', 'aria-label="Search playlists"');

    // The create action is the shared single-face button primitive, not a playlist one-off.
    const createButtonMarkup = StudioButton.markup({
      label: "CREATE",
      type: "submit",
      attributes: { "data-playlist-create": "" },
    });

    // Extension slots: the create row is the first row in the open menu, followed by search.
    const menuTop = document.createElement("div");
    menuTop.className = "sc-playlist-menu-top";
    menuTop.innerHTML = `
      <form class="sc-playlist-create" data-playlist-create-row novalidate>
        ${nameField}
        ${createButtonMarkup}
      </form>
      <div class="sc-playlist-search">${searchField}</div>`;

    const menuBottom = document.createElement("div");
    menuBottom.className = "sc-playlist-menu-bottom";
    menuBottom.innerHTML = `
      <div class="sc-playlist-actions">
        ${allowSelectAll ? '<button type="button" data-playlist-select-visible>SELECT VISIBLE</button>' : ""}
        <button type="button" data-playlist-clear>CLEAR SELECTION</button>
      </div>
      <div class="sc-playlist-status" data-playlist-status aria-live="polite"></div>`;

    const root = StudioLegendMulti.create({
      label,
      items,
      selectedValues,
      placeholder,
      mark: "check",
      allowClear: false,
      menuTop,
      menuBottom,
      emptyLabel: ({ total }) => (total ? "No matching playlists" : "No playlists found"),
      formatSummary: (chosen) => {
        const titles = chosen.map((item) => item.label);
        return {
          text: titles.length ? titles.slice(0, 2).join(" · ") : placeholder,
          title: titles.join(", "),
          badge: titles.length < 2 ? null : titles.length > 2 ? `+${titles.length - 2}` : String(titles.length),
          badgeAria: `${titles.length} selected`
        };
      },
      triggerAriaLabel: (chosen) => (chosen.length ? `${label}: ${chosen.length} selected` : label),
      onSelectionChange: (values) => {
        updateStatus();
        if (typeof onSelectionChange === "function") onSelectionChange(values);
      }
    });

    root.classList.add("sc-playlist");
    root.dataset.playlistDropdown = "";

    const trigger = root.querySelector("[data-legend-trigger]");
    const nameInput = root.querySelector("[data-playlist-name]");
    const searchInput = root.querySelector("[data-playlist-search]");
    const createButton = root.querySelector("[data-playlist-create]");
    const status = root.querySelector("[data-playlist-status]");

    // The button face owns a stable label hook so pending states never rebuild the primitive.
    const createFace = createButton.querySelector("[data-studio-button-label]");
    const setCreateLabel = (text) => {
      if (createFace) createFace.textContent = text;
      createButton.setAttribute("aria-label", text);
    };

    function setStatus(message) {
      status.textContent = message;
    }

    function updateStatus() {
      setStatus(`${root.getSelected().length} SELECTED · ${root.getVisibleValues().length} SHOWN`);
    }

    function applySearch() {
      const query = searchInput.value.trim().toLocaleLowerCase();
      root.setFilter(query ? (entry) => entry.label.toLocaleLowerCase().includes(query) : null);
      updateStatus();
    }

    function selectVisible() {
      root.setSelected([...new Set([...root.getSelected(), ...root.getVisibleValues()])]);
      setStatus("ALL VISIBLE PLAYLISTS SELECTED");
    }

    function clearSelection() {
      root.setSelected([]);
      setStatus("SELECTION CLEARED");
    }

    async function createPlaylist() {
      if (creating) return;
      const title = normalise(nameInput.value);
      if (!title) {
        setStatus("ENTER A PLAYLIST NAME");
        nameInput.focus();
        return;
      }
      if (root.getItems().some((item) => item.label.toLocaleLowerCase() === title.toLocaleLowerCase())) {
        setStatus("A PLAYLIST WITH THAT NAME ALREADY EXISTS");
        nameInput.focus();
        return;
      }
      creating = true;
      createButton.disabled = true;
      setCreateLabel("ADDING…");
      setStatus("CREATING PLAYLIST");
      try {
        const proposed = { id: makeId(), title };
        const result = typeof onCreate === "function" ? await onCreate(proposed) : proposed;
        if (result === false || result == null) {
          setStatus("PLAYLIST WAS NOT CREATED");
          return;
        }
        const created = { id: String(result.id ?? proposed.id), title: normalise(result.title ?? result.name ?? title) };
        const duplicate = root.getItems().find((item) => item.label.toLocaleLowerCase() === created.title.toLocaleLowerCase());
        if (duplicate) {
          root.setSelected([...root.getSelected(), duplicate.value]);
        } else {
          // A successful create adds and selects exactly one playlist; the menu stays open.
          root.addItem({ value: created.id, label: created.title }, { select: true });
        }
        nameInput.value = "";
        searchInput.value = "";
        root.setFilter(null);
        setStatus(`CREATED AND SELECTED: ${created.title.toLocaleUpperCase()}`);
        nameInput.focus();
      } catch (error) {
        setStatus(error?.message ? String(error.message) : "COULD NOT CREATE PLAYLIST");
      } finally {
        creating = false;
        createButton.disabled = false;
        setCreateLabel("CREATE");
      }
    }

    // Focus the search field only when the shared runtime opens the menu.
    trigger.addEventListener("click", () => {
      if (root.dataset.open === "true") searchInput.focus();
    });
    root.querySelector("[data-playlist-create-row]").addEventListener("submit", (event) => {
      event.preventDefault();
      void createPlaylist();
    });
    searchInput.addEventListener("input", applySearch);
    // The clear and magnifier rails behave exactly like the video catalog search rails.
    root.querySelector("[data-playlist-search-clear]").addEventListener("click", () => {
      searchInput.value = "";
      applySearch();
      searchInput.focus();
    });
    root.querySelector("[data-playlist-search-go]").addEventListener("click", () => searchInput.focus());
    root.querySelector("[data-playlist-clear]").addEventListener("click", clearSelection);
    root.querySelector("[data-playlist-select-visible]")?.addEventListener("click", selectVisible);

    root.setPlaylists = (next) => root.setItems((Array.isArray(next) ? next : []).map(toPlaylist).filter((item) => item.label));

    if (!collapsed) root.open();
    updateStatus();
    return root;
  }

  globalThis.StudioPlaylistDropdown = Object.freeze({ create: createPlaylistDropdown });

  function mountPlaylistDropdown() {
    const host = document.querySelector("#direct-primitives");
    if (!host || host.querySelector('[data-primitive-family="playlist-multi-dropdown"]')) return;
    const section = document.createElement("section");
    section.className = "sc-section sc-playlist-specimen";
    section.dataset.primitiveFamily = "playlist-multi-dropdown";
    section.innerHTML = '<div class="sc-section-head"><h2>PLAYLIST MULTI-DROPDOWN</h2><p>PLAYLIST DATA · SEARCH · CREATE · MULTI-SELECT</p></div><div class="sc-family-versions">STANDARD · SEARCH · CREATE PLAYLIST · SELECT ALL</div><div class="sc-stage sc-playlist-stage" data-playlist-dropdown-stage></div>';
    const stage = section.querySelector("[data-playlist-dropdown-stage]");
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
    host.append(section);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountPlaylistDropdown, { once: true });
  else mountPlaylistDropdown();
})();

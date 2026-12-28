# StudioPlaylistDropdown

Status: **prototype primitive in the Studio Controls library**  
Branch: `feat/playlist-multi-dropdown`  
Foundation: the shared `StudioLegendMulti` runtime (`legend-multi.js`). This dropdown is a data and adapter layer on top of it, adding playlist creation, search and playlist actions through the menu slots.

## Purpose

A reusable multi-select dropdown for assigning one or more playlists. The open menu begins with a playlist-creation row: a Studio text input followed by a CREATE action, each full-row as the global Studio Controls width rule requires. Creating a playlist adds it to the available list and selects it immediately; the menu remains open so the user can continue selecting.

The standalone library specimen is mounted as the Playlist menu subgroup in Dropdowns. It uses local demonstration data only and is not connected to YouTube or any backend.

## Shared foundation

`StudioLegendMulti` owns the trigger, menu, selection state, count badge, keyboard model, ARIA contract and all shared styling. `StudioPlaylistDropdown` supplies only:

- playlist data as `{ value, label }` items,
- a `menuTop` slot holding the create row then the search field,
- a `menuBottom` slot holding SELECT VISIBLE / CLEAR SELECTION and the live status line,
- the summary formatter, the empty-state copy and the selection callback.

The create row and the search field are compositions of the shared Studio Controls primitives, not playlist copies of them:

- the name field is one Studio text input (`inputField(id, "simple", "none")`),
- the search field is the same fixed double-split search shell the video catalog uses: clear rail with the X glyph on the left, magnifier rail on the right, `inputField(id, "simple", "double")` with the rails replaced,
- the CREATE action is `StudioButton` (`studio-button.js`), the single-face Studio button primitive.

`playlist-dropdown.css` keeps only playlist-specific rows: the create form layout, the primary search band, the action buttons, the status line and empty state. Trigger, menu, option, checkbox, badge, chevron, field and button styling come from `studio-controls.css` and `studio-button.js`, so the playlist specimen and the Legend specimen cannot drift apart.

## Menu order

1. **Create row** — the Studio text input for the new playlist name above the StudioButton CREATE action. This is the first row in the open menu.
2. Search field — filters playlist names without changing selection.
3. Multi-select options — checkbox state and selected row state remain synchronized.
4. Actions — SELECT VISIBLE and CLEAR SELECTION.
5. Live status — selected count, visible count, validation and creation feedback.

## Behaviors

- Multi-select; selecting an item again deselects it.
- Create a playlist without leaving or closing the menu.
- Newly created playlist is selected immediately.
- Trim leading/trailing whitespace; reject empty names.
- Reject duplicate names case-insensitively.
- Search/filter the available playlists.
- Select all currently visible/filtered playlists.
- Clear the current selection.
- Empty-list and no-search-results states.
- Selected names in the trigger, with a compact count for overflow.
- Outside-pointer dismissal and Escape-to-close.
- Keyboard navigation for options: Arrow Up/Down, Home, End, Enter/Space, Escape.
- Synchronized `aria-expanded`, `aria-multiselectable`, `role=listbox`, `role=option`, and `aria-selected`.
- Global Studio Controls tier geometry, primary/secondary color pair, border, radius, typography and reduced-motion support.

## JavaScript API

```js
const dropdown = StudioPlaylistDropdown.create({
  label: "PLAYLISTS",
  playlists: [
    { id: "history", title: "History" },
    { id: "spline", title: "Spline Tutorials" }
  ],
  selectedValues: ["history"],
  onSelectionChange(ids) {
    // Persist the selected playlist IDs in the parent form state.
  },
  async onCreate(proposedPlaylist) {
    // Persist through the owning application/API.
    // Return the created object: { id, title }.
    // Return false to reject creation.
    return await savePlaylist(proposedPlaylist);
  }
});

dropdown.getSelected();
dropdown.setSelected(["history", "spline"]);
dropdown.setPlaylists([{ id: "history", title: "History" }]);
dropdown.destroy();
```

The factory composes `StudioLegendMulti`, so the returned element also exposes the shared runtime API (`setSelected`, `getSelected`, `getItems`, `setItems`, `addItem`, `setFilter`, `getVisibleValues`, `open`, `close`, `destroy`).

If `onCreate` is omitted, the standalone primitive creates an in-memory item for prototype use. When an application supplies `onCreate`, it should return the persisted playlist object. The primitive does not assume API permissions, create remote playlists, or perform YouTube writes.

## Parent application integration requirements

- Keep the selected playlist IDs in the parent publishing form's canonical state.
- Load the user's playlists from the authenticated account and pass stable IDs, not display names, as values.
- Implement `onCreate` through the application's playlist-creation service; return the authoritative ID and title.
- Refresh the playlist source after remote creation and reconcile server-normalized titles.
- Handle quota, authorization, network, duplicate, and policy errors in the parent service; return a useful error for the menu's live status.
- Do not publish or update video metadata until the parent form's normal save/publish confirmation.
- Preserve selected IDs if the list is refreshed; remove only IDs confirmed to be unavailable.

## Follow-up enhancements before production

1. Add loading/disabled states while playlists are fetched or created.
2. Add pagination or virtualized scrolling for large playlist collections.
3. Add an optional single-select mode only if a real consumer needs it; keep multi-select as the default.
4. Add a retry affordance and structured error state for failed remote creation.
5. Add an explicit maximum-selection rule only when the consuming API/product requirement establishes one.
6. Add browser-level visual and accessibility verification at all supported size tiers, especially Standard 44 and Compact 28.
7. Add integration tests against the actual parent form state and playlist service.

## Acceptance criteria

- The create input is the first row every time the menu opens.
- Enter and CREATE produce the same validation and creation path.
- A successful create adds and selects exactly one playlist without closing the menu.
- Empty, whitespace-only and case-insensitive duplicate names cannot be created.
- Search does not clear existing selections.
- SELECT VISIBLE affects only filtered results; CLEAR SELECTION clears all.
- Keyboard, pointer and screen-reader states remain synchronized.
- No fixed pixel control height; all geometry follows the Studio Controls tokens.
- The library demo remains disconnected from YouTube and uses no credentials or network calls.

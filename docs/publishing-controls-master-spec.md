# Publishing Controls — Master Specification

Status: **proposal for review — not implementation approval**  
Repository: `ViewtubeConor/studiocontrols`  
Prepared: 2026-12-23  
Basis: the user-supplied Publishing Controls brief and YouTube Studio Publisher reference plan (2026-12-23), reconciled against the current library source on this branch.

## 1. Purpose and boundary

The Video Publishing System needs reusable publishing controls. This specification decides, for each publishing need, whether the library already covers it, needs a targeted adjustment, or needs a new primitive — and defines the contracts and design rules for the new work.

**Studio Controls owns** the visual primitives, interactions, states, accessibility and geometry. Everything specified here is API-neutral: local values, no network calls, no account or channel state, no platform-specific field names.

**The consuming application owns** platform field definitions, API mappings, eligibility, persistence, workflows and confirmation before publication. A control in this library must never imply that a setting was saved, uploaded or published.

Rules that apply to every item below:

- No new palette, geometry or type scale. Publishing controls consume `tokens.css` and the shared classes in `studio-controls.css`.
- No parallel control family. Reuse, configure and compose before creating.
- No false success. Every pending, failed, unavailable and manually-completed state must be expressible.
- No implementation of a control before its contract is approved, and no addition to the Confirmed Primitive Library merely because a specimen exists.

## 2. Decision framework

Each publishing need is classified with the reuse ladder from `docs/skills/studio-controls-intelligence/references/primitive-engineering.md`:

| Decision | Meaning |
|---|---|
| **Reuse** | An existing primitive already satisfies the need unchanged. |
| **Configure** | An existing supported option expresses the difference. |
| **Compose** | Existing primitives combine with clear ownership and no nested tab stops. |
| **Extend** | The difference belongs to an existing primitive's responsibility and stays backward compatible. |
| **New primitive** | A distinct, reusable contract cannot be expressed by the above. |
| **Reject / defer** | Duplicative, unowned, or a platform-only capability this library must not imitate. |

A new primitive must pass the admission test: a distinct user task, a stable explainable API, independent testability, clear state/keyboard/accessibility/responsive behavior, reuse of canonical sources, and more than one plausible consumer.

## 3. Current inventory relevant to publishing

Verified against the current source files on this branch.

| Component | Owner | What it already owns | Publishing role |
|---|---|---|---|
| `StudioTextInput` | `app.js` (`inputField`), `studio-controls.css` | One native input, simple / floating-label / fixed-label, split rail arrangements | Title, name and short metadata fields |
| `StudioTextArea` | `app.js`, `studio-controls.css` | Multiline writing surface, simple variant | Description, notes |
| `StudioTextBox` | `app.js`, `text-box-controls.css` | Read-only multiline display | Read-only value display, review rows |
| `StudioFieldLabel` | `field-labels.js`, `field-labels.css` | Label placement around library controls | Field labelling for publishing forms |
| `StudioSplitButton` | `app.js` | Single perimeter button with none/left/right/double faces | Actions with icon rails |
| `StudioButton` | `studio-button.js` | Single-face action button with stable label hook | Save, review, schedule, publish, retry |
| `StudioSquareIconButton` | `app.js` | Icon-only square actions with pair select/unselect | Utility actions |
| `StudioDropdown` | `app.js` | Single-select listbox, four rail arrangements | Category, language, license, visibility, timezone |
| `StudioSegmentedButton` / `StudioSegmentedMultiSelect` | `segmented-controls.js` | Exclusive and independent option sets with measured fitting | Compact mode switches, filters |
| `StudioRectSwitch`, Binary Controls | `rect-switch.js`, `binary-controls.js` | Native `role="switch"` boolean with skins | Boolean settings (two-state only) |
| Word toggles | `word-toggles.js`, `word-toggle-controls.js` | Word-labelled toggles and side actions | Option choice, numeric side actions |
| Number controls | `number-controls.js` | Bounded numeric steppers with press-and-hold | Counts and numeric settings |
| `StudioSpectrumTag`, tag dropdowns | `spectrum-tags.js`, `spectrum-tag-dropdowns.js` | Metadata tags with spectrum colour identity | Tags |
| `StudioCloseableBadge` | `closeable-badges.js`, `closeable-badges.css` | Removable badge with integrated split close | Tag tokens, removable selections |
| `StudioTagEditor` | `tag-editor.js`, `tag-editor.css` | Tag entry with per-tag `MAX_LENGTH` 14, duplicate rejection | Tags, with budget gaps |
| `StudioUploadFrame` | `app.js`, `upload-frame.css` | 16:9 drag/drop media canvas with image preview | Video and thumbnail upload |
| `StudioThumbnailSegmentedModule` | `app.js`, `module-controls.css` | 16:9 preview with INFO / TAGS / NOTES panels | Thumbnail with metadata |
| `StudioContainer`, `StudioTextBox`, module families | `app.js`, `studio-controls.css`, `module-controls.css` | Empty surfaces, multi-section, top-split, collapsing modules | Publisher section structure |
| `StudioPanelModule` | `app.js` | Square icon rail, single active panel | Section switching |
| `StudioVideoCatalogDropdown` | `video-catalog.js` | Searchable thumbnail dropdown with format filter, sort, pins | Related-video and thumbnail-source selection |
| `StudioLegendMulti` | `legend-multi.js` | Multi-select dropdown runtime with menu slots | Base for multi-select publishing controls |
| `StudioPlaylistDropdown` | `playlist-dropdown.js` | Multi-select with create, search, validation and status line | Playlists |
| `StudioPublishBar` | `publish-bar.js` | Date/time scheduling bar with calendar, clock, minute steppers | Scheduling |
| `StudioSlider` / `StudioSliderInput` | `slider-controls.js`, `slider-input-controls.js`, `slider-geometry.css` | Continuous and numeric-editable sliders | Not required by the publishing brief; available |

Notably absent from the library: any progress or transfer-status primitive, any exclusive choice group with an explicit unset value, and any field-level counter/validation line.

## 4. Publishing control inventory and decisions

| # | Publishing control | Decision | Built from | Work required |
|---|---|---|---|---|
| A1 | Playlist multi-select | Reuse (implemented) | `StudioPlaylistDropdown` on `StudioLegendMulti` | Document and test the loading/error/success creation states already present |
| A2 | Character-limit text input | Compose | `StudioTextInput` + new `StudioFieldStatus` | Create `StudioFieldStatus`; define the limit contract in the consumer |
| A3 | Description editor | Compose | `StudioTextArea` + `StudioFieldStatus` | Counter, URL detection and templates are consumer behaviour; no new primitive |
| A4 | Tag editor | Compose + small extension | `StudioTagEditor`, `StudioSpectrumTag`, `StudioCloseableBadge`, `StudioFieldStatus` | Expose tag count/change API on the editor; add budget line and paste handling |
| A5 | Thumbnail upload and preview | Compose | `StudioUploadFrame`, `StudioButton`, `StudioFieldStatus` | Replace/remove actions and validation states; crop editing deferred |
| A6 | Visibility and scheduling | Compose | `StudioChoiceGroup`, `StudioPublishBar`, `StudioDropdown` | New choice group; timezone via dropdown |
| A7 | Policy choice group | New primitive + compose | `StudioChoiceGroup` | Explicit unset, disqualification and unavailable states |
| A8 | Video elements editor | Compose where supported; defer the rest | `StudioDropdown` for caption tracks | End screens and cards are platform-only; documented handoff |
| A9 | Upload progress and processing status | New primitive + compose | `StudioProgressStatus`, `StudioButton` | Determinate progress, state label, pause/retry |
| A10 | Publishing review summary | Compose | Module families, `StudioTextBox`, `StudioFieldStatus` | Row pattern and missing/invalid emphasis; no new primitive |

### A1 Playlist multi-select

Implemented on the shared Legend Multi runtime with create, search, duplicate rejection, empty states and a live status line. Remaining work is specification and verification, not new UI:

- creation states: idle, validating, submitting (create label swap plus disabled), created-and-selected, rejected, failed;
- the menu must stay open and the new playlist must be selected exactly once;
- status copy stays consumer-supplied so the control remains platform-neutral.

### A2 Character-limit text input

A composition, not a new field: one Studio text input plus a field status line.

- The input keeps ownership of the value and stays unchanged.
- `StudioFieldStatus` renders the count, remaining budget and state, and owns no value.
- Limit states: `ok`, `warning`, `limit`, `over-limit`, `error`. Only `ok` is silent.
- The consumer enforces the limit; the control never silently truncates pasted text without a state change the user can see.

### A3 Description editor

`StudioTextArea` already preserves line breaks and pasted text. URL detection, link preview and description templates are consumer behaviour and must not become primitives in this library. The description uses the same `StudioFieldStatus` counter as A2.

### A4 Tag editor

Reuse the existing editor, spectrum tags and closeable badges. Two additions:

- expose the current tag set and a change event so a consumer can compute a character budget and maximum count without reading the DOM;
- pair the editor with `StudioFieldStatus` for budget, remaining count and duplicate feedback. Multi-tag paste is handled by the consumer through the exposed API.

### A5 Thumbnail upload and preview

Compose `StudioUploadFrame` with `StudioButton` actions and `StudioFieldStatus`:

- states: empty, dragging, selected-not-uploaded, uploading, uploaded, invalid file, failed;
- "selected" and "uploaded" must be visually distinct and never implied by the other;
- replace and remove are button actions, not new frame modes;
- crop and focal-point editing is deferred: it is a media editor, not a control primitive.

### A6 Visibility and scheduling

- Visibility is an exclusive choice with an explicit unset option, so it uses `StudioChoiceGroup` — not a dropdown, because the consequence of each choice needs to stay visible.
- Date and time reuse `StudioPublishBar` unchanged.
- Timezone reuses `StudioDropdown`.
- Premiere options compose the choice group with the publish bar; the platform-specific eligibility copy is consumer-owned.
- Draft, scheduled and published states are consumer state, surfaced through the action bar and status line.

### A7 Policy choice group

The brief's constraint governs the design: a visual toggle is not enough. Every policy setting must distinguish unset from false and serialize correctly.

- Boolean switches in the library (`StudioRectSwitch`, Binary Controls) are two-state by contract. Extending them to tri-state would break native `switch` semantics and the existing binary family, so the library does not do it.
- Instead, one new exclusive `StudioChoiceGroup` expresses declarations as explicit options, including an explicit "not set / no declaration" option where the platform allows it.
- Settings that require it get `unavailable` and `disqualified` option states with the consumer's reason text, so eligibility gaps are honest rather than hidden.
- Audience, age restriction, paid promotion, altered content, license, embedding, comments and remix all map to this pattern. Which option sets apply is consumer data.

### A8 Video elements editor

Caption-track selection composes `StudioDropdown`. End screens, cards and timeline placement have no supported external write contract in the publishing brief and are recorded as platform-only: the library provides no imitation of an editor it cannot honour. If a consumer can support them later, they return as a separate proposal.

### A9 Upload progress and processing status

One new primitive, `StudioProgressStatus`, because no existing control owns determinate progress with an operation state:

- determinate and indeterminate modes, percentage, transfer detail, optional speed text;
- operation states: queued, transferring, paused, processing, succeeded, failed, unknown;
- optional primary and secondary actions (pause, resume, retry) rendered through `StudioButton`;
- failure detail text and a recovery action slot;
- never renders success from a transport response alone; success is consumer-confirmed.

### A10 Publishing review summary

A composition, no new primitive: module families and `StudioTextBox` rows with `StudioFieldStatus` marking missing and invalid fields. Differences from the saved state are consumer data. Confirmation before consequential changes stays in the consumer workflow.

## 5. Adjustments to existing primitives

| Component | Adjustment | Compatibility | Gate |
|---|---|---|---|
| `StudioTagEditor` | Expose current tags and a change event; document per-tag limit and paste expectations | Additive API only; no visual change | Contract test plus browser check |
| `StudioPlaylistDropdown` | Document and test creation-state transitions and status copy contract | No markup change expected | State tests |
| `StudioTextInput` / `StudioTextArea` | None | — | A counter line is a separate primitive, not a field change |
| `StudioRectSwitch`, Binary Controls | None | — | Tri-state declarations use `StudioChoiceGroup` instead |
| `StudioUploadFrame` | None | — | Actions and validation compose around it |
| `StudioPublishBar` | None | — | Timezone and premiere compose around it |
| `StudioDropdown` | Confirm disabled and unavailable option presentation for eligibility cases | Additive if missing | Browser check before use |

No adjustment in this table changes existing geometry, typography, motion or keyboard behaviour. Any that would is rejected in favour of composition.

## 6. New primitives

### 6.1 `StudioFieldStatus`

- **User task:** show the remaining budget and validity of one field without changing the field itself.
- **Admission:** distinct display contract, multiple consumers (title, description, tags, thumbnail), independently testable, no duplicated source.
- **Anatomy:** one non-interactive status line, optional leading status mark, text, optional trailing count; full-row; tier typography from tokens.
- **States:** `ok`, `warning`, `limit`, `over-limit`, `error`, `pending`; `ok` renders nothing.
- **Accessibility:** `role="status"` with polite announcements only when crossing a state boundary; the text is never the sole carrier of meaning.
- **Owner:** new `field-status.js` + `field-status.css`; no value ownership, no form submission.

### 6.2 `StudioChoiceGroup`

- **User task:** make one explicit choice from a visible set, including an explicit unset declaration.
- **Admission:** no existing exclusive choice control with an unset option; multiple consumers (visibility, audience, license, paid promotion, altered content, embedding); not expressible as a boolean switch without losing semantics.
- **Anatomy:** one fieldset-like group with a legend, native radio inputs, one perimeter per option row on the shared split shell, optional per-option description and reason text.
- **States:** `selected`, `unselected`, `unset`, `disabled`, `unavailable`, `disqualified`, `error`.
- **Accessibility:** native radios and arrow-key semantics; group label and description wired with `aria-describedby`; unset is announced as a value, not as "false".
- **Owner:** new `choice-group.js` + `choice-group.css`; the consumer serializes the chosen value.

### 6.3 `StudioProgressStatus`

- **User task:** follow one long-running operation and act on it.
- **Admission:** no progress or transfer-status control exists; multiple consumers (upload, processing, thumbnail, metadata write); a progress bar alone cannot express pause or recovery.
- **Anatomy:** status label, determinate or indeterminate track using pair tokens, detail text, optional action row built from `StudioButton`.
- **States:** `queued`, `transferring`, `paused`, `processing`, `succeeded`, `failed`, `unknown`.
- **Accessibility:** `role="progressbar"` with `aria-valuenow` only in determinate mode; state changes announced through a polite live region; actions remain keyboard reachable at every state.
- **Owner:** new `progress-status.js` + `progress-status.css`; receives values, performs no transfer.

## 7. Component contracts

API-neutral TypeScript contracts for the consuming application. These are documentation of the intended public API, not runtime files in this standalone repository, which stays build-free.

```ts
/** Shared display contract for a field's budget and validity. */
export type FieldStatusState =
  | "ok" | "warning" | "limit" | "over-limit" | "error" | "pending";

export interface FieldStatusOptions {
  /** Current character count or numeric value. */
  value: number;
  /** Maximum allowed value; omit for an unconstrained field. */
  limit?: number;
  state?: FieldStatusState;
  /** Consumer copy for the current state; already localised. */
  message?: string;
  /** Show remaining budget instead of total used. */
  showRemaining?: boolean;
}

/** One explicit choice, including an explicit unset declaration. */
export type ChoiceState =
  | "unset" | "selected" | "available" | "disabled" | "unavailable" | "disqualified";

export interface ChoiceOption {
  value: string;
  label: string;
  description?: string;
  state?: ChoiceState;
  /** Consumer-owned reason shown for unavailable or disqualified options. */
  reason?: string;
}

export interface ChoiceGroupOptions {
  id: string;
  legend: string;
  name: string;
  options: ChoiceOption[];
  /** null means no declaration has been made. */
  value: string | null;
  required?: boolean;
  disabled?: boolean;
  onChange?: (value: string | null) => void;
}

/** One long-running operation. */
export type ProgressState =
  | "queued" | "transferring" | "paused" | "processing" | "succeeded" | "failed" | "unknown";

export interface ProgressStatusOptions {
  label: string;
  state: ProgressState;
  /** 0-100 for determinate progress; omit for indeterminate. */
  percent?: number;
  detail?: string;
  /** Consumer copy for a failed operation. */
  failureReason?: string;
  actions?: Array<{ id: string; label: string; disabled?: boolean; onActivate: () => void }>;
}

/** Playlist creation states the shipped control already distinguishes. */
export type PlaylistCreateState =
  | "idle" | "validating" | "submitting" | "created" | "rejected" | "failed";
```

The boundary the library must not cross:

```ts
/** Owned by the consuming application, never by this library. */
export interface PublishingFieldDefinition {
  id: string;
  label: string;
  inputType: "text" | "textarea" | "choice" | "bool" | "media" | "schedule";
  constraints?: { maxLength?: number; min?: number; max?: number };
  requirement: "required" | "optional" | "conditional";
  /** Consumer-owned platform mapping and capability classification. */
  capability: "writable" | "readable" | "manual" | "conditional" | "unknown";
  preservesOnOmit?: boolean;
}
```

## 8. Design rules for publishing controls

- Standard 44px controls by default; every control must hold at every supported tier without a fixed pixel height.
- Full-row width, no narrow sidebar, no permanent two-column layout.
- One perimeter per control, split rails only where the control has a rail contract, square secondary rail faces.
- Uppercase weight-1000 labels at the tier type scale; no publishing-specific font, tracking or case overrides.
- States must differ by more than hue alone: `unset`, `disabled`, `unavailable`, `error` and `pending` each need a shape, stroke, label or icon difference.
- Focus stays visible on every interactive element; the shared focus ring is never removed.
- Reduced motion is respected for progress and any state animation.
- Consumers supply all copy; no platform names, policy language or field vocabulary in library code.
- A pending or failed operation must never render as success, and a saved draft must never read as published.

## 9. Implementation phases and gates

| Phase | Work | Exit gate |
|---|---|---|
| 0 | Review and approve this specification | Decision on the three new primitives and the tag-editor API addition |
| 1 | `StudioFieldStatus` with specimen and tests; wire the character-limit input and description compositions | Contract tests, browser review at standard and compact, keyboard and screen-reader check |
| 2 | `StudioChoiceGroup` standalone exploration, then specimen and tests | Unset/disabled/unavailable states verified visually and by keyboard |
| 3 | `StudioProgressStatus` with paused, failed and retry states | Determinate and indeterminate behaviour verified; no false success |
| 4 | Tag editor API addition and budget composition | Additive API test, no visual regression |
| 5 | Review summary and action bar compositions | Composition review; no duplicated control styling |
| 6 | Consumer integration in the publishing application | Outside this repository; separate approval |

Each phase lands on its own branch and pull request with tests and browser evidence. No phase begins before the previous gate is accepted.

## 10. Verification requirements

- `npm test` with no new failures against the branch baseline.
- Contract tests for markup, variants, state transitions, keyboard, ARIA and token inheritance.
- Rendered review of every new control at supreme, standard and compact tiers, in default and focus states.
- Keyboard pass: tab order, arrow keys within radio groups, escape and focus return, and action reachability in every progress state.
- Reduced-motion and no-network checks; the library stays dependency-free.
- Static tests are not visual verification, and a rendered specimen is not production confirmation.

## 11. Open decisions

1. Approve the three proposed primitives, or fold `StudioFieldStatus` into the field family instead.
2. Confirm that policy declarations use an explicit "not set" choice rather than a tri-state switch.
3. Confirm the tag-editor API addition shape (read tags plus change event).
4. Confirm that progress is one primitive rather than a bar plus a separate status line.
5. Confirm the boundary that publishing-specific copy, field definitions and capability classification stay in the consuming application.

## 12. Non-goals

- No OAuth, account connection, API calls, uploads or publication from this library.
- No platform field definitions, eligibility rules or policy copy.
- No thumbnail crop editor, end-screen editor, card editor or timeline editor.
- No new palette, tier, radius, stroke or type contract.
- No promotion into the Confirmed Primitive Library without the review gates above.

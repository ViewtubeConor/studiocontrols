# Implementation Plan: Studio Overlays & Feedback

**Repository:** `ViewtubeConor/studiocontrols`  
**Target branch:** `feat/studio-overlays-feedback-current-main-2026-12-28`  
**Upstream source:** `ViewtubeConor/Viewtube`, branch `fix/studio-controls-regression-recovery-2026-10-31`, inspected at commit `96216ebe3b189e0bc8adad49503d4247ac09689f`  
**Status:** In progress — core overlays, dedicated catalog group, source contract and standalone reference are committed; full verification remains open.

## Overview

Reconstruct the six source-backed ViewTube overlay and feedback designs in the standalone Studio Controls library: `StudioTooltip`, `StudioPopover`, `StudioModal`, `StudioDrawer`, `StudioAlert`, and `StudioToastStack` with the `useStudioToasts`-equivalent state helper. Preserve the source interaction contracts and neo-brutalist Studio appearance while translating React/DOM behavior into this repository's dependency-free HTML, CSS, and JavaScript architecture. Add a complete interactive specimen family matching the supplied examples and document the source contract.

This is a standalone reconstruction, not a runtime code copy: do not add a React dependency, import ViewTube runtime files, or create an upstream runtime dependency.

## Source audit and current target constraints

### Upstream implementation

- `src/studio-ui/primitives/StudioOverlays.tsx` — source component and behavior definitions. Inspected blob SHA: `668ecc32d37be962e7bea8106ef3346eb1242320`.
- `src/styles/studio-extended-primitives.css` — `.vt-x-*` overlay styling and shared token consumption.
- `src/studio-ui/tokens.ts` — canonical five-tier Studio token definitions.
- `src/studio-ui/index.ts` — public export and stylesheet-entry context.
- Upstream catalog specimen: `src/components/studio-hub/StudioHubConfirmedPrimitiveCatalog.tsx`, family provenance label `STUDIO OVERLAYS & FEEDBACK`.

### Target implementation constraints

- The standalone project is plain HTML/CSS/JavaScript with no build step or runtime dependency; implement native browser behavior rather than copying React components/hooks.
- `tokens.css` currently contains the canonical `--sc-*` tier variables. Overlay CSS must consume those existing variables and active pair colors; do not introduce a second token authority or hardcode ViewTube's `--vt-studio-control-*` variables as the target contract.
- The five supported overlay tiers are Supreme (60), Standard (44), Compact (28), Mini (20), and Micro (12). The target repository also contains legacy/extended selector entries (Titanic, Macro, Medium); do not silently turn those into new overlay tiers. Resolve how the current global selector exposes the five supported values during implementation, keeping the overlay's supported API strictly five-tier.
- Target README and current `index.html` disagree about whether the library exposes five or eight tiers. Reconcile this as part of the source/host integration audit; do not rewrite unrelated control families or globally remove existing tier options as part of this feature.
- Existing global CSS has strong control defaults and some component-specific sizing rules. Overlay selectors must be scoped to the overlay namespace and must not use broad selectors or override unrelated controls.
- `AGENTS.md` requires a self-contained, directly openable reference HTML artifact under `reference-html/<domain>/`, plus updates to `reference-html/README.md` and the relevant domain index. Keep the specimen artifact separate from production implementation.

## Architecture decisions

1. **Native standalone implementation:** use semantic HTML, scoped CSS, and a small overlay-specific JavaScript module. No React, external UI framework, CDN, or runtime dependency.
2. **Single token authority:** map overlay custom properties to the existing `--sc-height`, `--sc-stroke`, `--sc-radius`, `--sc-font-size`, `--sc-primary`, `--sc-secondary`, `--sc-focus`, and related five-tier variables. Avoid duplicating tier values in overlay CSS.
3. **Five-tier API:** every overlay specimen and runtime instance supports exactly `supreme | standard | compact | mini | micro`, corresponding to the source's `sizeVariant` contract.
4. **Source-led behavior with accessibility verification:** preserve tooltip hover/focus, click popover with outside/Escape dismissal, modal/drawer focus management and dismissal, inline alert tones/actions/dismissal, and stacked auto-dismiss toasts. Verify edge cases rather than blindly reproducing source implementation weaknesses.
5. **Explicit family ownership:** add one primary `Overlays & Feedback` family in the library inventory/catalog; do not duplicate the same specimen under multiple families. Cross-link secondary classifications only where the existing inventory convention supports them.
6. **No hidden global redesign:** do not change the shared split-rail, button, typography, width, focus, or palette contracts for unrelated controls. Overlay close/action rails should reuse the existing canonical rail geometry where possible.

## Feature contract

| Design | Required appearance | Required behavior |
|---|---|---|
| Tooltip | Secondary-pair bubble, black border, tier-scaled type/stroke/radius; top/bottom placement | Appears on pointer hover and keyboard focus; remains associated with trigger via accessible description |
| Popover | Anchored white panel, Studio border/radius/padding, start/end alignment | Opens from click/keyboard activation; closes on outside pointer and Escape; supports controlled state in the standalone API only if it can be implemented without unnecessary complexity |
| Modal | Centered dialog with scrim, tier-sized split header/close rail, body and optional action footer | Focus moves inside; Tab/Shift+Tab stay inside; Escape, scrim click, and close rail dismiss; focus returns to opener; danger tone uses alertdialog semantics |
| Drawer | Edge-anchored full-height sheet with right/left placement, same dialog chrome | Same focus and dismissal contract as modal; responsive width without horizontal overflow |
| Alert | Full-row inline banner with tone icon rail, title, optional message, action and dismiss rail | Supports info/success/warning/danger; action and dismiss callbacks work; role defaults to alert for warning/danger and status for info/success |
| Toast stack | Fixed, responsive stack of alert-style items; optional inline mode | Push/dismiss actions work; default 5-second timeout; duration 0 persists; newest five are retained; action invokes callback then dismisses |

## Task List

### Phase 1 — Source and host contract

- [x] Task 1: Reconcile five-tier overlay contract with target token and selector architecture. (Completed: overlay instances use exactly five supported `data-size` values while preserving the eight global tiers for unrelated families.)
- [x] Task 2: Define overlay markup, CSS namespace, API, and accessibility contracts before implementation. (Completed: `docs/overlays-feedback-source-contract.md`.)

### Checkpoint: Contract approved

- [ ] Five supported tiers and their exact token sources are recorded.
- [ ] No unrelated global tier or primitive behavior is changed.
- [ ] All six designs and their interactions have explicit acceptance criteria.

### Phase 2 — Core interactive designs

- [x] Task 3: Implement tooltip and popover specimens and behavior. (Initial implementation committed; automated and browser verification pending.)
- [x] Task 4: Implement modal and drawer dialog behavior and shared presentation. (Initial implementation committed; automated and browser verification pending.)
- [x] Task 5: Implement alert tones and toast stack/state behavior. (Initial implementation committed; automated and browser verification pending.)

### Checkpoint: Interaction complete

- [ ] Tooltip, popover, modal, drawer, alert, and toast interactions pass focused tests.
- [ ] Keyboard, focus restoration, dismissal, and timeout edge cases pass.
- [ ] Overlay controls do not regress existing library controls.

### Phase 3 — Catalog, reference artifact, and verification

- [x] Task 6: Add the Overlays & Feedback family to the library catalog and navigation. (Added as a single family to the Direct Primitives library entry point.)
- [x] Task 7: Add the standalone overlay reference HTML and update its indexes. (Added self-contained specimen and both reference indexes.)
- [ ] Task 8: Complete five-tier responsive, accessibility, regression, and visual verification; update documentation. (In progress: source/implementation reports updated; current-head Actions and browser verification still required.)

### Checkpoint: Ready for review

- [ ] All contract tests pass.
- [ ] Reference HTML opens directly without a server or external runtime.
- [ ] Five tiers and active palette pairs are visually verified.
- [ ] Existing control families remain unchanged outside explicitly approved shared-token integration.
- [ ] Documentation records source revision, any intentional behavior fixes, and verification evidence.

## Detailed task breakdown

### Task 1: Reconcile five-tier overlay contract

**Description:** Inspect the live target token selectors, global settings UI, README, and current family tier behavior. Establish the exact mapping from the five source-supported overlay tiers to existing `--sc-*` variables. Preserve legacy global options for unrelated families unless an explicit shared policy decision is required.

**Acceptance criteria:**
- [ ] Supreme, Standard, Compact, Mini, and Micro each resolve from the existing target token authority without duplicate numeric definitions in overlay CSS.
- [ ] Overlay instances cannot select Titanic, Macro, or Medium as additional supported variants.
- [ ] README/index selector discrepancy is documented and resolved narrowly, with unrelated controls unchanged.

**Verification:** Add source-contract assertions for the five allowed overlay variants and inspect computed custom properties at all five sizes.

**Dependencies:** None.  
**Files likely touched:** `tokens.css`, `README.md`, possibly the global settings renderer only if required for a clean five-tier overlay selector.  
**Estimated scope:** Medium.

### Task 2: Define overlay API and accessibility contracts

**Description:** Translate the upstream component props into a small standalone API/DOM contract, choose stable class/data-attribute names, and map shared colors, type, focus, rails, width behavior, and stacking order to existing target conventions.

**Acceptance criteria:**
- [ ] A documented source-to-target map covers all six exports plus toast state helper behavior.
- [ ] Overlay-specific CSS is namespaced and does not add broad global overrides or duplicate canonical split-rail geometry.
- [ ] Tooltip/popover anchoring and modal/drawer full-screen layering work within the library's full-row default without inventing content-width exceptions.

**Verification:** Review selector specificity and token references; add contract tests before visual implementation.

**Dependencies:** Task 1.  
**Files likely touched:** `docs/overlays-feedback-source-contract.md`, `tokens.css` only if a missing shared alias is justified.  
**Estimated scope:** Small.

### Task 3: Implement tooltip and popover

**Description:** Build hover/focus tooltip and click-triggered anchored popover, including accessible relationships, alignment, dismissal, and five-tier styling.

**Acceptance criteria:**
- [ ] Tooltip appears on hover and focus-visible/focus-within and is exposed as a tooltip description.
- [ ] Popover opens by click/keyboard activation, reports expanded state, and closes on outside pointer or Escape.
- [ ] Start/end alignment, viewport bounds, and all five tiers render without clipping or changing unrelated trigger geometry.

**Verification:** Add DOM/behavior tests for pointer, keyboard, outside click, Escape, ARIA state, and all five size attributes.

**Dependencies:** Tasks 1–2.  
**Files likely touched:** `overlays-feedback.js`, `overlays-feedback.css`, `tests/overlays-feedback.test.mjs`.  
**Estimated scope:** Medium.

### Task 4: Implement modal and drawer

**Description:** Build one shared dialog controller/presentation with modal centering and left/right drawer placement. Use native dialog semantics or a tested custom dialog pattern consistent with the standalone architecture.

**Acceptance criteria:**
- [ ] Modal and drawer trap focus, close on Escape, scrim click, and close rail, and restore focus to the opener.
- [ ] Danger modal exposes alertdialog semantics; other dialogs expose dialog semantics and an accessible title.
- [ ] Scrollable body, optional footer actions, mobile viewport fit, and five-tier chrome work without focus escaping or background interaction.

**Verification:** Test first/last focus wrapping, no-focusable-content edge case, disabled controls, nested Escape handling, scrim targeting, focus restoration, and left/right drawer geometry.

**Dependencies:** Tasks 1–2.  
**Files likely touched:** `overlays-feedback.js`, `overlays-feedback.css`, `tests/overlays-feedback.test.mjs`.  
**Estimated scope:** Medium.

### Task 5: Implement alerts and toast stack

**Description:** Build tone-rail inline alerts and a small toast queue/controller that renders the newest five alerts and supports timed or persistent items.

**Acceptance criteria:**
- [ ] Alert supports all four tones, optional action, optional dismiss, correct accessible role, and five tiers.
- [ ] Toast push/dismiss/action callbacks work; default timeout is 5000ms; duration 0 persists; only the newest five remain.
- [ ] Timers are cleared on dismissal/unmount and do not restart unexpectedly when unrelated rendering occurs.

**Verification:** Test all tones, action-before-dismiss ordering, persistent toasts, timeout behavior with fake timers, max-stack behavior, and cleanup.

**Dependencies:** Tasks 1–2.  
**Files likely touched:** `overlays-feedback.js`, `overlays-feedback.css`, `tests/overlays-feedback.test.mjs`.  
**Estimated scope:** Medium.

### Task 6: Add catalog family

**Description:** Add one Overlays & Feedback family and a production-equivalent standalone specimen entry to the current library catalog, including all six designs and the source settings/provenance text.

**Acceptance criteria:**
- [ ] All six designs appear once in the catalog under the new family.
- [ ] The catalog identifies the upstream source paths, five-tier contract, shared token authority, and behavior notes.
- [ ] Family navigation and responsive layout remain consistent with current library conventions.

**Verification:** Add catalog/source-contract tests and verify no duplicate specimen IDs or family entries.

**Dependencies:** Tasks 3–5.  
**Files likely touched:** `app.js`, `component-grid.js` or current family renderer, `index.html`, `tests/overlays-feedback.test.mjs`.  
**Estimated scope:** Medium.

### Task 7: Add standalone reference HTML

**Description:** Create a self-contained, directly openable visual/interaction reference for the overlay family and link it from the required reference index files.

**Acceptance criteria:**
- [ ] A new stable file exists under `reference-html/overlays-feedback/` with inline CSS/JS where practical and no external runtime.
- [ ] `reference-html/README.md` and the relevant domain index link the artifact and identify its status/source.
- [ ] The reference is clearly marked as a reference artifact, not proof of production completion.

**Verification:** Open the HTML directly from disk and exercise each interaction without a dev server.

**Dependencies:** Tasks 3–5.  
**Files likely touched:** `reference-html/overlays-feedback/studio-overlays-feedback.html`, `reference-html/README.md`, relevant domain index.  
**Estimated scope:** Medium.

### Task 8: Complete verification and documentation

**Description:** Verify all five tiers, active A/B color pairs, responsive layouts, keyboard accessibility, and non-regression; record evidence and source differences.

**Acceptance criteria:**
- [ ] Automated tests and existing repository test suite pass.
- [ ] Visual checks cover all six designs at Supreme, Standard, Compact, Mini, and Micro.
- [ ] Existing primitive families pass regression checks; no unrelated CSS overrides or token duplication are introduced.
- [ ] Documentation records exact upstream revision, implementation paths, tests, screenshots, and any intentional accessibility fixes.

**Verification:** Run `npm test`; perform browser checks at desktop and 390px viewport widths; inspect computed styles and keyboard flows; compare with the upstream source specimen.

**Dependencies:** Tasks 3–7.  
**Files likely touched:** `docs/overlays-feedback-source-contract.md`, `docs/overlays-feedback-implementation-report.md`, tests and reference index updates as needed.  
**Estimated scope:** Medium.

## Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Target tier selector has eight legacy values while source contract has five | High | Keep overlay API strictly five-tier; audit selector integration before implementation and avoid changing unrelated families. |
| Upstream CSS uses `--vt-studio-control-*` while target uses `--sc-*` | High | Add a scoped mapping to existing canonical variables; never introduce parallel token values. |
| Existing global button sizing rules affect overlay close/action rails | High | Use scoped overlay selectors and shared rail elements; test computed geometry at all tiers. |
| Dialog focus trap has edge cases | High | Test no focusable elements, disabled controls, focus restoration, Escape, and background interaction. |
| Toast effects can accidentally restart timers | Medium | Track timer lifecycle per toast ID and clear timers deterministically. |
| Reference HTML and production catalog drift | Medium | Treat reference artifact/index and catalog specimen as separate acceptance items and verify both. |
| Overlay stacking conflicts with dropdowns/tooltips/other floating surfaces | Medium | Define and test a documented z-index ladder against existing library layers. |

## Open questions

- Confirm whether the global settings bar should expose a dedicated five-option overlay tier selector or whether the family should simply honor the currently selected tier when it is one of the five supported values. Default implementation assumption: family-specific selector/adapter, with no global tier redesign.
- Confirm whether popover should support only internal click state (matching the visible standalone use case) or expose a controlled-state adapter for embedding. Default: internal state plus documented events, keeping the standalone API small.

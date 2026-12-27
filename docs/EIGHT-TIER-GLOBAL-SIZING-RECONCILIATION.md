# Eight-Tier Global Sizing — Mainline Reconciliation

**Target:** `main`  
**Working branch:** `reconcile/eight-tier-global-sizing-mainline-2026-12-26`  
**Status:** Eight-tier picker, runtime metrics, full root/element/nested token maps, composition ratios, and first-pass family consumers have been ported to the integration branch. Browser verification and full test certification remain outstanding; nothing has been merged to main.

## Decision

The library has **eight selectable global size tiers**. The five-tier-only contract introduced by the December 24 reconciliation is incomplete and must not be treated as authoritative. Preserve the current-main component and grouping work while selectively restoring the three omitted tiers and the best complete ratio-system behavior.

## Canonical tier ladder

The tier values below are present in the historical eight-tier implementation and its current-main-derived tier branch. They are the migration baseline to verify against every consumer before promotion.

| Tier | Height | Ratio to Standard (44px) |
|---|---:|---:|
| Micro | 12px | 0.272727 |
| Mini | 20px | 0.454545 |
| Compact | 28px | 0.636364 |
| Medium | 36px | 0.818182 |
| Standard | 44px | 1.000000 |
| Supreme | 60px | 1.363636 |
| Macro | 76px | 1.727273 |
| Titanic | 92px | 2.090909 |

Each tier must have a complete, internally consistent token set: height, stroke, radius, typography, text stroke, icon size/stroke, focus outline, chevron size/stroke, split-rail geometry, and any family-specific dimensions. A tier is not complete merely because its height appears in the picker.

## Evidence found on December 26, 2026

1. Current `main` is `79bb61d4a233ea3ba806af7b3da1a1b3366be6dc`.
2. Current `main/tokens.css` defines five tiers and omits Medium, Macro and Titanic token definitions.
3. Current `main/index.html` exposes only Supreme, Standard, Compact, Mini and Micro. Its subtitle also says five tiers.
4. The historical `feature/size-tiers-medium-macro-titanic` branch exposes the missing token definitions, but is 711 commits behind main and has no unique commits ahead. It is a reference, not a merge candidate.
5. `fix/global-size-tier-scaling-current-main-2026-12-24` contains the eight-tier token map, the eight-option global picker, tier propagation in `app.js`, and a size-tier contract test. It is 59 commits ahead and 341 behind main, so it must be selectively ported, not wholesale merged.
6. `fix/global-size-tier-scaling-intermodule-current-2026-12-24` contains a broader 102-commit tier/Toolbox implementation but is 333 commits behind main. It is also a donor/reference branch, not a safe merge base.
7. PRs #251, #253 and #255 encode or propagate the five-tier restriction. PR #251 is merged; #253 and #255 were found open during this audit. Their five-tier restrictions must not be reintroduced as the target contract.
8. PR #258/#259 contain responsive Toolbox/SubToolbox hierarchy work and describe Macro/Titanic as structural baselines rather than selectable global tiers. Reconcile the useful responsive hierarchy without retaining that five-tier limitation.
9. PR #271 is a current-main reconciliation for icon, textarea and mobile focus geometry; preserve these post-five-tier corrections when restoring the full ladder.
10. PR #200 documents the earlier discovery that tokens and index markup had eight tiers while README prose still claimed five; it explicitly called out the documentation drift.

## Ratio-system contract to reconcile

Keep these concepts separate:

- **Tier scale ratio:** each tier's height relative to the Standard 44px reference.
- **Composition scale ratio:** selected composition tier divided by that composition's declared base tier.
- **Element tier:** an intentional per-element tier override within a composition.
- **Fixed-size exception:** an element or shell explicitly excluded from inherited scaling.

A global tier selection must update every eligible design in every library group, including dynamically inserted specimens. It must not overwrite explicit per-element tier choices or fixed-size exceptions.

For composition scopes, preserve the selected/base height ratio for ratio-governed internal spacing, padding, gaps, and other declared proportional dimensions. Do not scale dimensions documented as invariant (for example, the shared 4px external spacing unit) unless their owning contract explicitly says otherwise. Split-rail geometry must continue to derive from outer height and stroke, rather than an unrelated hard-coded ratio.

## Reconciliation method

- Start from current `main`; do not merge a stale donor branch wholesale.
- Port the eight-tier token definitions and root, element, and nested-scope mappings as one complete unit.
- Port the global selector options and application tier metrics/propagation as one complete unit.
- Inventory all CSS/JS consumers of tier names and tier-index arithmetic; remove five-tier assumptions and hard-coded five-item arrays.
- Reconcile component-specific sizing and responsive Toolbox/SubToolbox structural baselines without conflating structural defaults with the global selectable ladder.
- Preserve post-main fixes, especially PR #271 geometry corrections and current group/library integrations.
- Add tests first for all eight tiers, complete token coverage, ratio calculations, composition inheritance, local overrides, fixed-size exceptions, dynamic specimens and every library group.
- Run the repository's documented test command and browser/computed-style checks at all eight tiers before opening a merge-ready PR.

## Files and surfaces requiring audit

- `tokens.css`
- `index.html`
- `app.js`
- `studio-controls.css`
- `module-controls.css`
- `module-body-typography.css`
- `text-box-controls.css`
- `word-toggle-controls.css` and its runtime
- `publish-bar.css` / `publish-bar.js`
- `component-grid.js` / `studio-component-grid.css`
- `toolbox-modules.css` / `toolbox-modules.js`
- Other tier-aware component styles, generators and test contracts

## Explicit non-goals

- Do not restore the entire 711-commit-old historical branch.
- Do not replace current main's library group architecture.
- Do not downgrade post-merge component fixes to match an older tier branch.
- Do not treat a green source-contract test as proof of browser visual correctness.
- Do not claim the work is complete until all eight settings visibly affect all eligible library designs.

## Current outcome — implementation branch

The integration branch now restores the eight selectable options in the top control, the eight runtime metrics, and complete token maps for root controls, ordinary elements, and nested composition scopes. It retains current-main responsive composition base handling, offset tiers, fixed-size behavior, and selected/base ratio calculations.

The Publisher Bar responsive stacking rules now include Titanic, Macro and Medium as well as the five existing tiers. The textarea uses the current-main ratio-derived typography contract rather than a separate hard-coded per-tier typography table. Horizontal and vertical word toggles now inherit the shared tier tokens instead of maintaining incomplete five-tier override tables. Field labels already expose all eight tier-specific heights. Toolbox/SubToolbox scopes already declare eight-tier composition bases, responsive bases and relative offsets. Upload-frame and AI state chips remain explicit Compact exceptions; the library outer/inner navigation shells retain their documented Supreme/Standard structural sizing.

The regression suite now asserts all eight picker options, all tier token maps, Standard-relative ratios, selected/base composition scaling, mixed-tier element offsets, split-rail geometry, Publisher Bar responsive selectors, ratio-derived textarea sizing, inherited word-toggle sizing, and explicit fixed-size exceptions. Initial targeted source checks confirm the eight-tier selector, token maps, composition ratio registry, field-label heights, Publisher breakpoints and fixed-size subcontrols; these checks are not a substitute for running the repository Node test suite or browser verification.

**Mainline status:** PR #281 merged the eight-tier global selector, tokens, ratio system, composition sizing and family-consumer updates into `main`. PR #282 separately restored the Publisher Bar specimen in the Compositions library group. The remaining follow-up branch adds a MutationObserver so the global tier setting is reapplied to eligible specimens mounted after initial render, with a regression test.

**Not yet certified:** the full repository test command `node --test tests/*.test.mjs` and browser/computed-style checks at all eight tiers have not been run. The follow-up branch is `reconcile/eight-tier-dynamic-specimen-propagation-2026-12-26` and its draft PR is #284. A 48/48 targeted static source audit passed on this branch, including all eight token/selector maps, composition ratios, family consumers, relative element offsets and dynamic specimen observer. This is not a full Node test run or browser verification; do not merge until those checks pass.

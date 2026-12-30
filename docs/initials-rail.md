# C4 — Initials Rail

## Status
Merged via PR #443. The C4-specific contract assertions pass with the whitespace correction in PR #448. Browser visual verification across all eight tiers remains open.

## Purpose and classification
A reusable **Badge** for showing a person's initials as a compact owner marker, optionally paired with a circular profile image. It is presentational, not an action or selection control.

## Visual contract
- Classification: Badge, not Element. The specimen is presentational and non-interactive.
- Height equals the active global Studio tier height. Width is content-based, expanding to fit one to three initials with a minimum square rail footprint.
- Black perimeter using the canonical global stroke and border tokens.
- Rectangular variant inherits the canonical global radius; pill variant uses a 1000px corner radius. Both support an optional profile-image circle on the left.
- The global badge face and primary/secondary pair roles, inherited from the shared badge/button foundation.
- Global typography, text formatting, height, stroke, radius, alignment and color settings apply without local overrides. The badge uses the exact selected tier text size; it does not scale the text independently.
- One to three uppercase initials. Profile imagery is clipped to the circular avatar; no per-person hue, gradients, shadows, or third accent.
- No local tier table or duplicated geometry values.

## Semantic and API contract
`StudioInitialsRail.create({ initials = "CB", ownerLabel = "Owner", shape = "rectangular", avatarSrc = "", avatarAlt = "" })` returns a non-interactive `span[role="img"]` with a descriptive accessible name (for example, “Owner CB”). Initials are trimmed, whitespace is removed, and text is uppercased. Empty values and values longer than three characters are rejected.

The `shape` option accepts `rectangular`, `pill`, and the backwards-compatible `rounded` alias. Supplying `avatarSrc` adds a circular profile image at the left edge; `avatarAlt` supplies its accessible description. The circle diameter equals the active tier height and its border uses the same active tier stroke token. Its center is aligned to the badge’s left vertical border, so the top and bottom rails begin at the circle's top and bottom tips and extend right. The avatar's half-height overhang is reserved with a tier-relative inline-start margin, making the circle part of the component's outer layout footprint and preserving the configured gap to neighboring components. The library specimen demonstrates text-only rectangular/pill variants and two identical AMY profile badges: one rectangular and one with a pill-shaped right end. The text face participates in intrinsic sizing, so longer initials are not clipped by a fixed square width. The badge can be placed inline with other controls and inherits the global selected size tier through its `data-size` token.

## Ownership
- Markup/API: `initials-rail.js`
- Geometry and appearance: `initials-rail.css`
- Canonical metrics, pair colors and typography: `tokens.css`
- Library placement: Badges → Initials Rail in `library-groups.js`
- Tests: `tests/initials-rail.test.mjs`

## Verification
- [x] Source contract and library registration tests authored.
- [x] Focused C4 source-contract tests pass in CI.
- [ ] Full repository suite: 48 unrelated baseline failures remain.
- [ ] Browser review across all eight global tiers.
- [ ] Narrow-screen layout and visual comparison against pinned C4 source.

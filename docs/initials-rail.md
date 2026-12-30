# C4 — Initials Rail

## Status
Implemented in the Studio Controls library. Automated source-contract coverage is included; browser visual verification remains pending until the branch preview is reviewed.

## Purpose and classification
A reusable **Element** for showing a person's initials as a compact owner marker. It replaces a circular avatar with a square Studio rail cell. It is presentational, not an action or selection control.

## Visual contract
- Square width and height equal the active global Studio tier height.
- Black perimeter using the canonical global stroke and border tokens.
- Canonical global radius.
- Secondary pair color as the face; black foreground.
- Global Inter typography, weight, casing, and text-stroke; initials are set at 62% of the tier font size.
- One to three uppercase initials. No per-person hue, circular treatment, gradients, shadows, or third accent.
- No local tier table or duplicated geometry values.

## Semantic and API contract
`StudioInitialsRail.create({ initials = "CB", ownerLabel = "Owner" })` returns a non-interactive `span[role="img"]` with a descriptive accessible name (for example, “Owner CB”). Initials are trimmed, whitespace is removed, and text is uppercased. Empty values and values longer than three characters are rejected.

The library specimen demonstrates CB, JM, AMY and Q. The element can be placed inline with other controls and inherits the global selected size tier through its `data-size` token.

## Ownership
- Markup/API: `initials-rail.js`
- Geometry and appearance: `initials-rail.css`
- Canonical metrics, pair colors and typography: `tokens.css`
- Library placement: Elements → Initials Rail in `library-groups.js`
- Tests: `tests/initials-rail.test.mjs`

## Verification
- [x] Source contract and library registration tests authored.
- [ ] Focused and full Node test suite run.
- [ ] Browser review across all eight global tiers.
- [ ] Narrow-screen layout and visual comparison against pinned C4 source.

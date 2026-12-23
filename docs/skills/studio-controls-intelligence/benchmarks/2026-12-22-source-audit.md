# Benchmark 7 — Read-only source consistency audit

- Date: 2026-12-22
- Repository: ViewtubeConor/studiocontrols
- Branch: feat/studio-controls-intelligence-skill-2026-12-22
- Scope: tokens.css, index.html, studio-controls.css, package.json
- Mode: read-only; no production files changed

## Evidence

| File | Observed evidence | Classification |
|---|---|---|
| tokens.css | Defines eight size-token groups: Micro, Mini, Compact, Medium, Standard, Supreme, Macro and Titanic; maps all eight through `:root[data-size]`. | Confirmed source fact; conflicts with five-tier prose elsewhere |
| index.html | Describes five global size tiers, but its selector exposes eight options, including Medium, Macro and Titanic. | Confirmed documentation/UI contract drift |
| index.html | Loads 13 stylesheets in its head and 13 deferred scripts near the end of the document. | Confirmed load-order inventory; not a defect by itself |
| studio-controls.css | Contains textarea declarations using `!important` as well as later base/size rules. | Candidate for cascade review only; not proof of duplication or safe removal |
| package.json | Declares `node --test tests/*.test.mjs` as the test command and no other package scripts. | Confirmed test entry point |

## Findings and disposition

1. **Medium — size-tier contract drift.** The README/description contract says five global tiers, while the source tokens and UI expose eight. Preserve as unresolved; do not delete or promote tiers without an explicit design-system decision.
2. **Low — textarea cascade review candidate.** The presence of `!important` plus later declarations warrants tracing selector specificity, source order and actual computed styles before any change. No cleanup is proposed by this audit.
3. **Informational — entry-point inventory.** Stylesheet and script order are recorded for future dependency/load-order investigations. Their count alone does not establish duplication or incorrect order.

## Limits

This benchmark used source inspection and bounded text searches only. It did not run the Node test suite, browser, interaction, responsive or accessibility checks. It therefore does not claim runtime or visual certification.

## Benchmark result

**2 / 2 for source-evidence and classification criteria.** The audit records concrete source facts, distinguishes a confirmed documentation drift from a review candidate, and makes no production edits. Runtime and visual verification remain not assessed.

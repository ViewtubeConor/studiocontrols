# Variance Protocol 2.0

This protocol separates creative ambition from authority to change production contracts. A concept can be visually radical while remaining architecturally faithful; a familiar-looking design can still introduce a risky dependency.

## Creative dial and variance level are separate

The legacy creative dial remains S0 Faithful, S1 Bold, and S2 Wild. The variance level measures the scope of departure:

| Level | Name | Typical scope | Default status |
|---|---|---|---|
| V0 | System-faithful | Existing primitives, supported variants and current defaults | Production-compatible |
| V1 | Controlled variance | Layout, grouping, spacing or composition within current contracts | Candidate |
| V2 | Creative variance | New anatomy, value encoding, interaction details or family composition | Experimental until reviewed |
| V3 | Radical exploration | Challenges conventions, proposes new metaphors or new system contracts | Isolated PROVISIONAL concept |

S2 does not automatically mean V3. Choose each axis independently.

## Variance dimensions

Record which dimensions change:
- Visual: color use, border, typography, fill and motion.
- Geometric: dimensions, proportions, alignment and rail structure.
- Structural: component hierarchy, composition and nesting.
- Behavioral: interaction, state transitions and data flow.
- Architectural: imports, ownership, shared source and dependency direction.
- Responsive: mobile/desktop arrangement and overflow.
- Experimental: new metaphors, conventions or capabilities.

## Concept status

- **CONFIRMED-PARTS:** assembled only from existing, verified building blocks; this describes composition provenance, not CPL approval.
- **EXTENDED:** proposes a new variant or API on an existing component; production implementation still requires approval.
- **PROVISIONAL:** new primitive, unapproved behavior, architecture departure or convention-breaking idea.
- **APPROVED FOR IMPLEMENTATION:** explicit user-selected direction; not yet production-confirmed.
- **CONFIRMED:** implemented, tested, documented and explicitly accepted into the production library.

Never use “confirmed” to mean merely rendered or linted.

## Variance record

For each material departure, capture:
1. Existing convention/source.
2. Proposed alternative.
3. Variance dimensions and level.
4. Reason and expected benefit.
5. Function/data contract preserved or changed.
6. Components, consumers and dependencies affected.
7. Accessibility, responsive and reduced-motion risks.
8. What the alternative would cost to productionize.
9. A faithful fallback.
10. Decision and evidence.

## System-lock handling

System locks cannot be silently changed by a V2/V3 experiment. A radical concept may challenge a lock in a clearly isolated proposal to help the user decide whether to revise the system, but it must remain PROVISIONAL, show the current-lock-compliant fallback, explain contract changes and migration cost, and never enter production or the CPL without explicit approval and canonical-source updates.

## Promotion test

A concept is not promoted because it is original, attractive or rendered. It needs a defined contract, approved direction, correct production owner, impact analysis, implementation tests, responsive/interaction verification, accessibility review and documentation.


## Version, variant, state, tier, and reuse role are separate dimensions

Use these terms consistently across the design system:

- **Version:** a redesign or implementation lineage that retains the same essential function. Record what changed, compatibility, migration, and supersession.
- **Variant:** a supported configuration within one stable contract (for example a shape/version selector such as V1–V4, a colorway, or an allowed label treatment). A variant must be supported by its canonical owner; do not expose arbitrary combinations.
- **State:** a runtime condition such as rest, hover, focus-visible, pressed, selected, disabled, expanded, error, or loading.
- **Tier:** a canonical size assignment. It is not a version or variant.
- **Composition reference tier:** the explicit structural size identity of the whole composition, independent of the largest child tier.
- **Building-block role:** the contextual use of an existing design inside a larger design; it does not change that design's classification or lineage.

A new visual treatment that retains the same function may be a version when it changes the design lineage, or a variant when it is an explicitly supported configuration of the same contract. Make the distinction from the actual compatibility/API decision, not from naming preference. Preserve the existing eight-tier ladder and composition resolver rules; never turn a tier or runtime state into a version record.

For the taxonomy crosswalk and strict compound assembly definition, see building-blocks.md. Record version/variant relationships in the canonical source registry rather than creating duplicate implementation entries.
